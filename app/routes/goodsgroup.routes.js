const { Category } = require("../models");
const controller = require("../controllers/goodsgroup.controller");
const createRouter = require("./crud.routes");

module.exports = createRouter(controller, Category.primaryKeyAttributes);
