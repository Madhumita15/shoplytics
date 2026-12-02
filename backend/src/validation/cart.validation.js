const Joi = require("joi");

class CartValidation {
  static createCart = Joi.object({
    productId: Joi.number().integer().positive().required().messages({
      "number.base": "Product id should be number",
      "number.integer": "Product id must be an integer",
      "number.positive": "Product id must be positive number",
      "any.required": "Product id is required",
    }),
    quantity: Joi.number().integer().positive().required().messages({
      "number.base": "Quantity should be number",
      "number.integer": "Quantity must be an integer",
      "number.positive": "Quantitymust be positive number",
      "any.required": "Quantity id is required",
    }),
    productVariantId: Joi.number().integer().positive().required().messages({
      "number.base": "ProductVariant Id should be number",
      "number.integer": "ProductVariant Id must be an integer",
      "number.positive": "ProductVariant Id must be positive number",
      "any.required": "ProductVariant Id is required",
    }),
  });

  static updateCart = Joi.object({
    action: Joi.string().valid("increase", "decrease").required().messages({
      "string.empty": "Action is required",
      "any.only": "Action must be one of - increase or decrease",
      "any.required": "Action is required",
    }),
    quantity: Joi.number().integer().positive().required().messages({
      "number.base": "Quantity should be number",
      "number.integer": "Quantity must be an integer",
      "number.positive": "Quantitymust be positive number",
      "any.required": "Quantity id is required",
    }),
  });

  static removeCart= Joi.object({
    cartId: Joi.number().integer().required().messages({
      "number.base": "CartId is required",
      "number.integer": "cartId must be an integer",
      "any.required": "CartId is required",
    }),
  });
}
module.exports = CartValidation;
