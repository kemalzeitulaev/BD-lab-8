module.exports = (sequelize, DataTypes) => sequelize.define("orderItem", {
  orderId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
  productId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
  priceId: { type: DataTypes.INTEGER, allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false }
});
