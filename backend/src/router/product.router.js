const express = require("express");
const router = express.Router();
const upload = require("../utils/cloudinary");
const httpStatusCode = require("../utils/httpStatusCode");
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const productController = require("../controller/product.controller");
const Validation = require("../validation/index");
const authMiddleware = require("../middleware/auth.middleware");
const productSchemaValidation = require("../validation/product.validation");

const uploadMiddleware = (req, res, next) => {
  upload.array("product_image", 5)(req, res, (err) => {
    console.log("product1")
    if (err) {
      console.log("err from multer",err)
      return res.status(httpStatusCode.BAD_REQUEST).json({
        success: false,
        message: err.message,
      });
    }
    console.log("err from multer3")
    console.log("product2")
    next();
  });
};

router.post(
  "/products",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin", "vendor"),
  uploadMiddleware,
  Validation.validate(productSchemaValidation.productCreation),
  asyncHandeler(productController.createProduct),
);

router.get("/products", asyncHandeler(productController.getProductByCustomer));
router.get("/products/latest", asyncHandeler(productController.getLatestProduct));
router.get(
  "/admin/products",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  asyncHandeler(productController.getProductByAdmin),
);
router.get(
  "/vendor/products",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("vendor"),
  asyncHandeler(productController.getProductByVendor),
);

router.get("/products/:id", asyncHandeler(productController.getProductById));

router.put(
  "/products/:id",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin", "vendor"),
  uploadMiddleware,
  Validation.validate(productSchemaValidation.productCreation),
  asyncHandeler(productController.updateProduct),
);


router.delete(
  "/products/:id",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin", "vendor"),
  asyncHandeler(productController.deleteProduct),
);


router.patch(
  "/products/:id/status",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  Validation.validate(productSchemaValidation.productStatusChange),
  asyncHandeler(productController.changeProductStatus),
);


router.patch(
  "/products/:id/approval",
  authMiddleware.verifyToken,
  authMiddleware.roleCheck("admin"),
  Validation.validate(productSchemaValidation.productApprovalStatusChange),
  asyncHandeler(productController.changeProductApprovalStatus),
);
module.exports = router;
