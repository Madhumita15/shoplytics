const express = require("express");
const router = express.Router();
const asyncHandelere = require("../middleware/asyncHandeler.middleware");
const authMiddleware = require("../middleware/auth.middleware");
const blogCategoryController = require("../controller/blogCategory.controller");


router.get("/blog/allCategory",asyncHandelere(blogCategoryController.blogCategoryCreation));
router.get("/blog/allCategory/:id", asyncHandelere(blogCategoryController.blogCategoryCreation));


router.all(
  "/blog/categories{/:id}",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  asyncHandelere(blogCategoryController.blogCategoryCreation),
);

module.exports = router;
