const express = require("express");
const router = express.Router();
const validation = require("../validation/index");
const cartValidation = require("../validation/cart.validation");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const cartController = require("../controller/cart.controller");

router.post(
  "/carts",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  validation.validate(cartValidation.createCart),
  asyncHandeler(cartController.createCart),
);

router.get(
  "/carts",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  asyncHandeler(cartController.getAllCart),
);

router.patch(
  "/carts/:cartItemId",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  validation.validate(cartValidation.updateCart),
  asyncHandeler(cartController.updateCartQuantity)
);

router.delete(
  "/carts/:cartItemId/remove",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  validation.validate(cartValidation.removeCart),
  asyncHandeler(cartController.removeCartItem)
);


router.delete(
  "/carts/clear",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  asyncHandeler(cartController.clearCart)
);


module.exports = router;
