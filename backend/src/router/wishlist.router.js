const express = require("express");
const router = express.Router();
const validation = require("../validation/index");
const wishlistValidation = require("../validation/wishlist.validation");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const wishlistController = require("../controller/wishlist.controller");

router.post(
  "/wishlists",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  validation.validate(wishlistValidation.createWishlistValidation),
  asyncHandeler(wishlistController.createWishlist),
);

router.get(
  "/wishlists",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  asyncHandeler(wishlistController.getAllWishlist),
);

module.exports = router;
