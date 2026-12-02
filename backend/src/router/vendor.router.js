const express = require("express");
const router = express.Router();
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const userController = require("../controller/user.controller");
const Validation = require("../validation/index");
const userValidation = require("../validation/user.validation");
const AuthMiddleware = require("../middleware/auth.middleware");

router.get(
  "/vendors/pending",
  AuthMiddleware.verifyToken,
  AuthMiddleware.roleCheck("admin"),
  asyncHandeler(userController.getAllPendingVendors),
);

router.get(
  "/vendors",
  asyncHandeler(userController.getAllVendors),
);


router.patch(
  "/vendors/pending/:userId",
  AuthMiddleware.verifyToken,
  AuthMiddleware.roleCheck("admin"),
  Validation.validate(userValidation.vendorStatus),
  asyncHandeler(userController.updateVendorStatus),
);

module.exports = router;
