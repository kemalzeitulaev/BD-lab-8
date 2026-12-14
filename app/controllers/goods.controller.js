const { QueryTypes } = require("sequelize");
const db = require("../models");
const { badRequest, notFound, positiveInteger, wrap } = require("./crud.controller");

function selectModel(sql, replacements, model) {
  return db.sequelize.query(sql, {
    type: QueryTypes.SELECT,
    replacements,
    model,
    mapToModel: true
  });
}

function sendOne(res, [record]) {
  return record ? res.json(record) : notFound(res);
}

function calendarDate(value) {
  if (typeof value === "string" && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value)
    && !value.startsWith("0000")) {
    const date = new Date(`${value}T00:00:00Z`);
    if (!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value) {
      return value;
    }
  }
  throw badRequest("Параметр date должен быть календарной датой в формате YYYY-MM-DD.");
}

exports.getGoodsGroupName = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  return sendOne(res, await db.sequelize.query(`
    SELECT c.name
    FROM products AS p
    JOIN categories AS c ON c.id = p.category_id
    WHERE p.id = :id
  `, { type: QueryTypes.SELECT, replacements: { id } }));
});

exports.getGoodsGroup = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  return sendOne(res, await selectModel(`
    SELECT c.*
    FROM products AS p
    JOIN categories AS c ON c.id = p.category_id
    WHERE p.id = :id
  `, { id }, db.Category));
});

exports.getManufacturer = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  return sendOne(res, await selectModel(`
    SELECT m.*
    FROM products AS p
    JOIN manufacturers AS m ON m.id = p.manufacturer_id
    WHERE p.id = :id
  `, { id }, db.Manufacturer));
});

exports.getStocks = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  const minAvailable = positiveInteger(req.query.minAvailable ?? "1", "minAvailable");
  const stocks = await selectModel(`
    SELECT s.*
    FROM stocks AS s
    WHERE s.product_id = :id AND s.quantity - s.reserved >= :minAvailable
    ORDER BY s.warehouse_id
  `, { id, minAvailable }, db.Stock);
  return res.json(stocks);
});

exports.getPrice = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  const date = calendarDate(req.query.date);
  return sendOne(res, await selectModel(`
    SELECT pr.*
    FROM prices AS pr
    WHERE pr.product_id = :id AND pr.date_from <= :date
      AND (pr.date_to IS NULL OR pr.date_to >= :date)
    ORDER BY pr.date_from DESC
    LIMIT 1
  `, { id, date }, db.Price));
});

exports.getActiveGoodsByGroup = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  const products = await selectModel(`
    SELECT p.*
    FROM products AS p
    WHERE p.category_id = :id AND p.is_active
    ORDER BY p.id
  `, { id }, db.Product);
  return res.json(products);
});

exports.getOrderItems = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  const items = await selectModel(`
    SELECT oi.*
    FROM order_items AS oi
    WHERE oi.order_id = :id
    ORDER BY oi.product_id
  `, { id }, db.OrderItem);
  return res.json(items);
});

exports.getClientOrders = wrap(async (req, res) => {
  const id = positiveInteger(req.params.id, "id");
  const statusId = positiveInteger(req.query.statusId, "statusId");
  const orders = await selectModel(`
    SELECT o.*
    FROM orders AS o
    WHERE o.client_id = :id AND o.status_id = :statusId
    ORDER BY o.created_at DESC, o.id DESC
  `, { id, statusId }, db.Order);
  return res.json(orders);
});
