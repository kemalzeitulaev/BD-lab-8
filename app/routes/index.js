const { Router } = require("express");
const db = require("../models");
const { createController, respondError } = require("../controllers/crud.controller");
const goods = require("../controllers/goods.controller");
const createRouter = require("./crud.routes");
const goodsGroupRoutes = require("./goodsgroup.routes");
const goodsRoutes = require("./goods.routes");

const resources = [
  ["manufacturers", db.Manufacturer],
  ["products", db.Product],
  ["parameters", db.Parameter],
  ["product-features", db.ProductFeature],
  ["warehouses", db.Warehouse],
  ["stocks", db.Stock],
  ["prices", db.Price],
  ["clients", db.Client],
  ["employees", db.Employee],
  ["order-statuses", db.OrderStatus],
  ["orders", db.Order],
  ["order-items", db.OrderItem],
  ["payments", db.Payment],
  ["deliveries", db.Delivery]
];

const router = Router();
router.use("/goods", goodsRoutes);
router.get(["/goodsgroups/:id/goods", "/categories/:id/goods"], goods.getActiveGoodsByGroup);
router.get("/orders/:id/items", goods.getOrderItems);
router.get("/clients/:id/orders", goods.getClientOrders);
router.use(["/goodsgroups", "/categories"], goodsGroupRoutes);

for (const [path, model] of resources) {
  router.use(`/${path}`, createRouter(createController(model), model.primaryKeyAttributes));
}

router.use(respondError);
router.use((_req, res) => res.status(404).json({ message: "Маршрут не найден." }));

module.exports = router;
