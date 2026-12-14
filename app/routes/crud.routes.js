const { Router } = require("express");

module.exports = (controller, keys) => {
  const router = Router();
  const recordPath = keys.map((key) => `/:${key}`).join("");

  router.route("/")
    .get(controller.findAll)
    .post(controller.create)
    .delete(controller.deleteAll);

  router.route(recordPath)
    .get(controller.findOne)
    .put(controller.update)
    .delete(controller.delete);

  return router;
};
