const { readFile } = require("node:fs/promises");
const path = require("node:path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const cors = require("cors");
const express = require("express");
const db = require("./models");

const app = express();
const port = Number(process.env.NODE_DOCKER_PORT || 8080);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.json({ message: "Добро пожаловать в API интернет-магазина электроники." });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "electronics-store-api" });
});

app.use("/api", require("./routes"));
app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.status >= 400 && error.status < 500) {
    const message = error.type === "entity.parse.failed" ? "Некорректный JSON." : error.message;
    return res.status(error.status).json({ message });
  }
  console.error(error);
  return res.status(500).json({ message: "Внутренняя ошибка сервера." });
});

async function start() {
  try {
    await db.sequelize.authenticate();
    const schemaRules = await readFile(path.join(__dirname, "models/schema-rules.sql"), "utf8");
    await db.sequelize.transaction(async (transaction) => {
      await db.sequelize.query("SELECT pg_advisory_xact_lock(9009)", { transaction });
      await db.sequelize.sync({ transaction });
      await db.sequelize.query(schemaRules, { transaction });
    });
    console.log("Подключение к PostgreSQL установлено, модели синхронизированы.");

    app.listen(port, "0.0.0.0", () => {
      console.log(`Сервер запущен на порту ${port}.`);
    });
  } catch (error) {
    console.error("Не удалось запустить приложение:", error.message);
    process.exit(1);
  }
}

start();
