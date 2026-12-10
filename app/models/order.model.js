module.exports = (sequelize, DataTypes) => sequelize.define("order", {
  clientId: { type: DataTypes.INTEGER, allowNull: false },
  employeeId: { type: DataTypes.INTEGER },
  statusId: { type: DataTypes.INTEGER, allowNull: false },
  createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: sequelize.literal("CURRENT_TIMESTAMP") },
  payUntil: { type: DataTypes.DATE, allowNull: false, defaultValue: sequelize.literal("(CURRENT_TIMESTAMP + INTERVAL '1 hour')") },
  comment: { type: DataTypes.STRING(256) }
});
