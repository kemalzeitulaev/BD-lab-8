module.exports = (sequelize, DataTypes) => sequelize.define("delivery", {
  orderId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  method: { type: DataTypes.STRING(50), allowNull: false },
  address: { type: DataTypes.STRING(256) },
  service: { type: DataTypes.STRING(50) },
  trackNo: { type: DataTypes.STRING(40) },
  sentAt: { type: DataTypes.DATE },
  deliveredAt: { type: DataTypes.DATE },
  cost: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 }
});
