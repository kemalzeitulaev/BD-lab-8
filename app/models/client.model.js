module.exports = (sequelize, DataTypes) => sequelize.define("client", {
  lastName: { type: DataTypes.STRING(50), allowNull: false },
  firstName: { type: DataTypes.STRING(50), allowNull: false },
  middleName: { type: DataTypes.STRING(50) },
  email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  phone: { type: DataTypes.STRING(20), allowNull: false },
  address: { type: DataTypes.STRING(256) },
  regDate: { type: DataTypes.DATE, allowNull: false, defaultValue: sequelize.literal("CURRENT_TIMESTAMP") }
});
