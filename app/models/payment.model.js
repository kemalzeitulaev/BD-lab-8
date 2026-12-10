module.exports = (sequelize, DataTypes) => sequelize.define("payment", {
  orderId: { type: DataTypes.INTEGER, allowNull: false },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  paidAt: { type: DataTypes.DATE, allowNull: false, defaultValue: sequelize.literal("CURRENT_TIMESTAMP") },
  method: { type: DataTypes.STRING(50), allowNull: false },
  transactionNo: { type: DataTypes.STRING(40), allowNull: false, unique: true },
  status: { type: DataTypes.STRING(20), allowNull: false }
});
