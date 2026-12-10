module.exports = (sequelize, DataTypes) => sequelize.define("manufacturer", {
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  country: { type: DataTypes.STRING(50) },
  website: { type: DataTypes.STRING(100) },
  supportPhone: { type: DataTypes.STRING(20) }
});
