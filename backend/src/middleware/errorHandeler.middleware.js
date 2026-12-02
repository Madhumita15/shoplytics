const httpStatusCode = require("../utils/httpStatusCode");
const cloudinary = require("../config/cloudinary.config");

const errorHandeler = async (err, req, res, next) => {
  if (req.file) {
    await cloudinary.uploader.destroy(req.file.filename);
  }
  if (req.files && req.files.length > 0) {
    const deleteProductId = req.files.map((product) =>
      cloudinary.uploader.destroy(product.filename),
    );

    await Promise.all(deleteProductId);
  }
  console.log("error", err)
  const statusCode = err.statusCode || httpStatusCode.SERVER_ERROR;
  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
  });
};

module.exports = errorHandeler;
