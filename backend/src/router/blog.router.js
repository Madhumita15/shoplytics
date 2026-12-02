const express = require("express");
const router = express.Router();
const asyncHandelere = require("../middleware/asyncHandeler.middleware");
const authMiddleware = require("../middleware/auth.middleware");
const blogController = require("../controller/blog.controller");
const blogValidation = require("../validation/blog.validation");
const Validation = require("../validation");
const upload = require("../utils/cloudinary");
const httpStatusCode = require("../utils/httpStatusCode");

const uploadMiddleware = (req, res, next) => {
  upload.single("blog_image")(req, res, (err) => {
    if (err) {
      return res.status(httpStatusCode.BAD_REQUEST).json({
        success: false,
        message: err.message,
      });
    }
    next();
  });
};

router.post(
  "/blogs",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  uploadMiddleware,
  Validation.validate(blogValidation.blogCreation),
  asyncHandelere(blogController.createBlog),
);
router.get(
  "/admin/blogs",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  asyncHandelere(blogController.getAllBlogByAdmin),
);
router.get(
  "/blogs",
  authMiddleware.verifyToken,
  asyncHandelere(blogController.getAllBlogByCustomer),
);
router.put(
  "/blogs/:slug",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  uploadMiddleware,
  Validation.validate(blogValidation.blogCreation),
  asyncHandelere(blogController.updateBlog),
);
router.delete(
  "/blogs/:slug",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  asyncHandelere(blogController.deleteBlog),
);
router.get(
  "/blogs/:slug",
  authMiddleware.verifyToken,
  asyncHandelere(blogController.getBlogBySlug),
);
router.patch(
  "/blogs/:slug/status",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  Validation.validate(blogValidation.updateBlogStatus),
  asyncHandelere(blogController.changeBlogStatus),
);
module.exports = router;
