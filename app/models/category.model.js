module.exports = (sequelize, DataTypes) => sequelize.define("category", {
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.STRING(256)
  },
  parentId: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
});
