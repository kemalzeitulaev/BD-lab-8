module.exports = (sequelize, DataTypes) => sequelize.define("parameter", {
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  unit: { type: DataTypes.STRING(20) }
});
