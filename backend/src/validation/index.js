const httpStatusCode = require("../utils/httpStatusCode");
const cloudinary = require("../config/cloudinary.config");

class Validation {
  static validate(schema) {
    return async (req, res, next) => {
      req.body = req.body || {}
      console.log(req.body)
      if (req.body.variants) {
        try {
          if (typeof req.body.variants === "string") {
            req.body.variants = JSON.parse(req.body.variants);
          }
        } catch {
          return res.status(400).json({
            success: false,
            message: "Variants must be a valid JSON array",
          });
        }
      }

      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });
      if (error) {
        try {
          if (req.file) {
            await cloudinary.uploader.destroy(req.file.filename);
          }

          if (req.files && req.files.length > 0) {
            const deleteProductId = req.files.map((product) =>
              cloudinary.uploader.destroy(product.filename),
            );
            await Promise.all(deleteProductId);
          }
        } catch (error) {
          console.log(error);
        }
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          errors: error.details.map((err) => ({
            field: err.path.join("."),
            error: err.message,
          })),
        });
      }

      req.body = value;
      next();
    };
  }
}

module.exports = Validation;
