const express = require("express");
const router = express.Router();
const asyncHandelere = require("../middleware/asyncHandeler.middleware");
const categoryController = require("../controller/category.controller");
const authMiddleware = require("../middleware/auth.middleware");






router.all(
  "/categories{/:id}",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  asyncHandelere(categoryController.categoryCreation),
);


router.get("/allCategory",asyncHandelere(categoryController.categoryCreation));
router.get("/allCategory/:id", asyncHandelere(categoryController.categoryCreation));

module.exports = router;
