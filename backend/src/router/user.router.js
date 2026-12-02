const express = require("express");
const router = express.Router();
const upload = require("../utils/cloudinary");
const httpStatusCode = require("../utils/httpStatusCode");
const asyncHandeler = require("../middleware/asyncHandeler.middleware");
const authController = require("../controller/auth.controller");
const Validation = require("../validation/index");
const userValidation = require("../validation/user.validation");
const authMiddleware = require('../middleware/auth.middleware')

const uploadMiddleware = (req, res, next) => {
  upload.single("profile_image")(req, res, (err) => {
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
  "/user/register",
  uploadMiddleware,
  Validation.validate(userValidation.register),
  asyncHandeler(authController.register),
);

router.post(
  "/vendor/register",
  uploadMiddleware,
  Validation.validate(userValidation.vendorRegister),
  asyncHandeler(authController.vendorRegister),
);

router.post(
  "/verify-email",
  Validation.validate(userValidation.verifyEmail),
  asyncHandeler(authController.verifyEmail),
);

router.post(
  "/login",
  Validation.validate(userValidation.login),
  asyncHandeler(authController.login),
);

router.post("/logout", authMiddleware.verifyToken, asyncHandeler(authController.logout))
module.exports = router;
