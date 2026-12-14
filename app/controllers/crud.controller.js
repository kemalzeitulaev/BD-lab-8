const {
  DatabaseError,
  ForeignKeyConstraintError,
  UniqueConstraintError,
  ValidationError
} = require("sequelize");

function respondError(error, _req, res, next) {
  if (error instanceof UniqueConstraintError) {
    return res.status(409).json({ message: "Запись с таким ключом уже существует." });
  }
  if (error instanceof ForeignKeyConstraintError) {
    return res.status(409).json({ message: "Операция нарушает внешний ключ." });
  }
  if (error instanceof ValidationError) {
    return res.status(400).json({
      message: "Проверьте значения полей.",
      fields: error.errors.map(({ path }) => path)
    });
  }
  if (error instanceof DatabaseError) {
    const code = error.parent?.code;
    if (code === "23514" || code === "P0001") {
      return res.status(422).json({ message: "Операция нарушает правило базы данных." });
    }
    if (code === "23502" || code?.startsWith("22")) {
      return res.status(400).json({ message: "Проверьте значения полей." });
    }
  }
  return next(error);
}

function badRequest(message) {
  return Object.assign(new Error(message), { status: 400 });
}

function positiveInteger(value, key) {
  if (typeof value !== "string" || !/^[1-9][0-9]*$/.test(value) || Number(value) > 2147483647) {
    throw badRequest(`Параметр ${key} должен быть положительным целым числом.`);
  }
  return Number(value);
}

function notFound(res) {
  return res.status(404).json({ message: "Запись не найдена." });
}

function wrap(operation) {
  return (req, res, next) => Promise.resolve(operation(req, res)).catch(next);
}

function createController(model) {
  const keys = model.primaryKeyAttributes;
  const integerFields = new Set(
    Object.entries(model.getAttributes())
      .filter(([, attribute]) => attribute.type.key === "INTEGER")
      .map(([name]) => name)
  );
  const fields = Object.keys(model.getAttributes()).filter(
    (field) => !["id", "createdAt", "updatedAt"].includes(field)
  );
  const editableFields = fields.filter((field) => !keys.includes(field));
  const order = keys.map((key) => [key, "ASC"]);

  function whereFrom(params) {
    return Object.fromEntries(keys.map((key) => [key, positiveInteger(params[key], key)]));
  }

  function valuesFrom(body, allowed) {
    if (!body || typeof body !== "object" || Array.isArray(body) || !Object.keys(body).length) {
      throw badRequest("Передайте поля записи в теле запроса.");
    }
    for (const [field, value] of Object.entries(body)) {
      if (!allowed.includes(field)) {
        throw badRequest(`Поле ${field} недоступно для записи.`);
      }
      if (value !== null && integerFields.has(field)
        && (!Number.isInteger(value) || value < -2147483648 || value > 2147483647)) {
        throw badRequest(`Поле ${field} должно быть целым числом.`);
      }
      if (typeof value === "string" && !value.trim() && field === "name") {
        throw badRequest("Название не может быть пустым.");
      }
    }
    return body;
  }

  return {
    create: wrap(async (req, res) => {
      const record = await model.create(valuesFrom(req.body, fields), { fields });
      return res.status(201).json(record);
    }),

    findAll: wrap(async (_req, res) => res.json(await model.findAll({ order }))),

    findOne: wrap(async (req, res) => {
      const record = await model.findOne({ where: whereFrom(req.params) });
      return record ? res.json(record) : notFound(res);
    }),

    update: wrap(async (req, res) => {
      const where = whereFrom(req.params);
      const values = valuesFrom(req.body, editableFields);
      const [count, records] = await model.update(values, { where, returning: true });
      return count ? res.json(records[0]) : notFound(res);
    }),

    delete: wrap(async (req, res) => {
      const count = await model.destroy({ where: whereFrom(req.params) });
      return count ? res.status(204).end() : notFound(res);
    }),

    deleteAll: wrap(async (_req, res) => {
      const deleted = await model.destroy({ where: {} });
      return res.json({ deleted });
    })
  };
}

module.exports = { badRequest, createController, notFound, positiveInteger, respondError, wrap };
