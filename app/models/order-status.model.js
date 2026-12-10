module.exports = (sequelize, DataTypes) => sequelize.define("orderStatus", {
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  description: { type: DataTypes.STRING(256) }
});
