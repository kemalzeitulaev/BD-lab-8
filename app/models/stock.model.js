module.exports = (sequelize, DataTypes) => sequelize.define("stock", {
  productId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
  warehouseId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  reserved: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  updatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: sequelize.literal("CURRENT_TIMESTAMP") }
}, {
  createdAt: false,
  tableName: "stocks"
});
