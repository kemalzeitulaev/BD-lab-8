module.exports = (sequelize, DataTypes) => sequelize.define("productFeature", {
  productId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
  parameterId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
  value: { type: DataTypes.STRING(50), allowNull: false }
});
