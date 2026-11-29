module.exports = (sequelize, DataTypes) => sequelize.define("product", {
  sku: {
    type: DataTypes.STRING(64),
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING(180),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  price: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    validate: { min: 0 }
  },
  warrantyMonths: {
    type: DataTypes.SMALLINT,
    allowNull: false,
    defaultValue: 12,
    validate: { min: 0 }
  },
  specifications: {
    type: DataTypes.JSONB,
    allowNull: false,
    defaultValue: {}
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
});
