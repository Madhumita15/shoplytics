const express = require("express");
const router = express.Router();
const validation = require("../validation/index");
const reviewController = require("../controller/review.controller");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const reviewValidation = require("../validation/review.validation");

router.get(
  "/reviews",
  asyncHandeler(reviewController.getAllReviews),
);

router.post(
  "/reviews",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  validation.validate(reviewValidation.reviewCreation),
  asyncHandeler(reviewController.createReview),
);
router.get(
  "/reviews/products/:productId",
  asyncHandeler(reviewController.getAllProductReview),
);


router.patch(
  "/reviews/:reviewId",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  validation.validate(reviewValidation.reviewUpdate),
  asyncHandeler(reviewController.updateReview),
);
router.delete(
  "/reviews/:reviewId",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("customer"),
  asyncHandeler(reviewController.deleteReview),
);

module.exports = router;
