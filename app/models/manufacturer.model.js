module.exports = (sequelize, DataTypes) => sequelize.define("manufacturer", {
  name: {
    type: DataTypes.STRING(120),
    allowNull: false,
    unique: true
  },
  country: {
    type: DataTypes.STRING(80)
  },
  website: {
    type: DataTypes.STRING(255)
  }
});
