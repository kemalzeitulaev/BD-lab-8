module.exports = {
  HOST: process.env.DB_HOST || "localhost",
  PORT: Number(process.env.DB_PORT || process.env.POSTGRES_LOCAL_PORT || 5433),
  USER: process.env.DB_USER || process.env.POSTGRES_USER || "postgres",
  PASSWORD: process.env.DB_PASSWORD || process.env.POSTGRES_PASSWORD || "change-me-local",
  DB: process.env.DB_NAME || process.env.POSTGRES_DB || "electronics_store",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
