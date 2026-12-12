const { Sequelize, DataTypes } = require("sequelize");
const config = require("../config/db.config");

const sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
  host: config.HOST,
  port: config.PORT,
  dialect: config.dialect,
  logging: false,
  pool: config.pool,
  define: { underscored: true }
});

const db = {
  Sequelize,
  sequelize,
  Category: require("./category.model")(sequelize, DataTypes),
  Manufacturer: require("./manufacturer.model")(sequelize, DataTypes),
  Product: require("./product.model")(sequelize, DataTypes),
  Parameter: require("./parameter.model")(sequelize, DataTypes),
  ProductFeature: require("./product-feature.model")(sequelize, DataTypes),
  Warehouse: require("./warehouse.model")(sequelize, DataTypes),
  Stock: require("./stock.model")(sequelize, DataTypes),
  Price: require("./price.model")(sequelize, DataTypes),
  Client: require("./client.model")(sequelize, DataTypes),
  Employee: require("./employee.model")(sequelize, DataTypes),
  OrderStatus: require("./order-status.model")(sequelize, DataTypes),
  Order: require("./order.model")(sequelize, DataTypes),
  OrderItem: require("./order-item.model")(sequelize, DataTypes),
  Payment: require("./payment.model")(sequelize, DataTypes),
  Delivery: require("./delivery.model")(sequelize, DataTypes)
};

require("./references.model")(db);

module.exports = db;
