const Joi = require("joi");

class ReviewValidation {
  static reviewCreation = Joi.object({
    Comment: Joi.string().required().messages({
      "string.empty": "Comment is required",
      "any.required": "Comment is required",
    }),
    productId: Joi.number().integer().required().messages({
      "number.base": "UserId must be a number",
      "number.integer": "UserId must be an integer",
      "any.required": "Userid is required",
    }),
    ratings: Joi.number().min(0).max(5).precision(1).required().messages({
      "number.base": "Ratings must be a number",
      "number.min": "Ratings must be at least 0",
      "number.max": "Ratings cannot exceed 5",
      "number.precision": "Ratings can have at most one decimal place",
      "any.required": "Ratings is required",
    }),
  });

  static reviewUpdate = Joi.object({
    Comment: Joi.string(),
    ratings: Joi.number().min(0).max(5).precision(1)
}).min(1);
}

module.exports = ReviewValidation;
