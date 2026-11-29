const { Sequelize, DataTypes } = require("sequelize");
const config = require("../config/db.config");

const sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
  host: config.HOST,
  port: config.PORT,
  dialect: config.dialect,
  logging: false,
  pool: config.pool
});

const db = {
  Sequelize,
  sequelize
};

db.Category = require("./category.model")(sequelize, DataTypes);
db.Manufacturer = require("./manufacturer.model")(sequelize, DataTypes);
db.Product = require("./product.model")(sequelize, DataTypes);

db.Category.hasMany(db.Category, { as: "children", foreignKey: "parentId" });
db.Category.belongsTo(db.Category, { as: "parent", foreignKey: "parentId" });
db.Category.hasMany(db.Product, { foreignKey: "categoryId" });
db.Product.belongsTo(db.Category, { foreignKey: "categoryId" });
db.Manufacturer.hasMany(db.Product, { foreignKey: "manufacturerId" });
db.Product.belongsTo(db.Manufacturer, { foreignKey: "manufacturerId" });

module.exports = db;
