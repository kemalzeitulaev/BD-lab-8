const { Category } = require("../models");
const { createController } = require("./crud.controller");

// Товарные группы из методички — категории существующей модели магазина.
module.exports = createController(Category);
