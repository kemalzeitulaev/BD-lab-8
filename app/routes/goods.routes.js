const { Router } = require("express");
const goods = require("../controllers/goods.controller");

const router = Router();
router.get("/:id/goodsgroupname", goods.getGoodsGroupName);
router.get("/:id/goodsgroup", goods.getGoodsGroup);
router.get("/:id/manufacturer", goods.getManufacturer);
router.get("/:id/stocks", goods.getStocks);
router.get("/:id/price", goods.getPrice);

module.exports = router;
