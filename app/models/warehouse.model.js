module.exports = (sequelize, DataTypes) => sequelize.define("warehouse", {
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  address: { type: DataTypes.STRING(256), allowNull: false },
  phone: { type: DataTypes.STRING(20) }
});
