const Joi = require("joi");

class WishlistValidation {
  static createWishlistValidation = Joi.object({
    productId: Joi.number().integer().required().messages({
      "number.base": "productId is required",
      "number.integer": "productId must be an integer",
      "any.required": "productId is required",
    }),
  });
}

module.exports = WishlistValidation;
