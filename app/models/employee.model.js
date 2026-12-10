module.exports = (sequelize, DataTypes) => sequelize.define("employee", {
  lastName: { type: DataTypes.STRING(50), allowNull: false },
  firstName: { type: DataTypes.STRING(50), allowNull: false },
  position: { type: DataTypes.STRING(50), allowNull: false },
  phone: { type: DataTypes.STRING(20) },
  email: { type: DataTypes.STRING(100) }
});
