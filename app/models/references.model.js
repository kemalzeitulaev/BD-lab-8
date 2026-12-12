// Declare both directions with the same foreign key and deletion rule.
function link(parent, child, foreignKey, onDelete = "RESTRICT") {
  parent.hasMany(child, { foreignKey, onDelete });
  child.belongsTo(parent, { foreignKey, onDelete });
}

module.exports = (db) => {
  db.Category.hasMany(db.Category, {
    as: "children", foreignKey: "parentId", onDelete: "CASCADE"
  });
  db.Category.belongsTo(db.Category, {
    as: "parent", foreignKey: "parentId", onDelete: "CASCADE"
  });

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
};
