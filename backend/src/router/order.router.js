const express = require("express");
const router = express.Router();
const orderController = require("../controller/order.controller");
const asyncHandelere = require("../middleware/asyncHandeler.middleware");
const authMiddleware = require("../middleware/auth.middleware");

router.post(
  "/orders",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  asyncHandelere(orderController.createOrder),
);


router.get(
  "/orders",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  asyncHandelere(orderController.getAllOrder),
);
module.exports = router;
