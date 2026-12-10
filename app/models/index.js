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

db.Category.hasMany(db.Category, {
  as: "children", foreignKey: "parentId", onDelete: "CASCADE"
});
db.Category.belongsTo(db.Category, {
  as: "parent", foreignKey: "parentId", onDelete: "CASCADE"
});

// Declare both directions with the same foreign key and deletion rule.
function link(parent, child, foreignKey, onDelete = "RESTRICT") {
  parent.hasMany(child, { foreignKey, onDelete });
  child.belongsTo(parent, { foreignKey, onDelete });
}

link(db.Category, db.Product, "categoryId");
link(db.Manufacturer, db.Product, "manufacturerId");
link(db.Product, db.ProductFeature, "productId", "CASCADE");
link(db.Parameter, db.ProductFeature, "parameterId");
link(db.Product, db.Stock, "productId");
link(db.Warehouse, db.Stock, "warehouseId");
link(db.Product, db.Price, "productId");
link(db.Client, db.Order, "clientId");
link(db.Employee, db.Order, "employeeId", "SET NULL");
link(db.OrderStatus, db.Order, "statusId");
link(db.Order, db.OrderItem, "orderId", "CASCADE");
link(db.Product, db.OrderItem, "productId");
link(db.Price, db.OrderItem, "priceId");
link(db.Order, db.Payment, "orderId");
db.Order.hasOne(db.Delivery, { foreignKey: "orderId", onDelete: "RESTRICT" });
db.Delivery.belongsTo(db.Order, { foreignKey: "orderId", onDelete: "RESTRICT" });

module.exports = db;
