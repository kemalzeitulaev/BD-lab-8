module.exports = (sequelize, DataTypes) => sequelize.define("category", {
  name: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  parentId: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
});
