module.exports = (sequelize, DataTypes) => sequelize.define("price", {
  productId: { type: DataTypes.INTEGER, allowNull: false },
  dateFrom: { type: DataTypes.DATEONLY, allowNull: false },
  price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  discount: { type: DataTypes.DECIMAL(5, 2), allowNull: false, defaultValue: 0 },
  dateTo: { type: DataTypes.DATEONLY }
}, {
  indexes: [{ name: "prices_product_date_key", unique: true, fields: ["product_id", "date_from"] }]
});
