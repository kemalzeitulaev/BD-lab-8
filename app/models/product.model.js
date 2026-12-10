module.exports = (sequelize, DataTypes) => sequelize.define("product", {
  name: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  sku: { type: DataTypes.STRING(40), allowNull: false, unique: true },
  categoryId: { type: DataTypes.INTEGER, allowNull: false },
  manufacturerId: { type: DataTypes.INTEGER, allowNull: false },
  model: { type: DataTypes.STRING(50) },
  description: { type: DataTypes.STRING(256) },
  warrantyMonths: { type: DataTypes.INTEGER, allowNull: false },
  weight: { type: DataTypes.DECIMAL(6, 2) },
  isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
});
