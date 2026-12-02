const Joi = require("joi");

class BlogValidation {
  static blogCreation = Joi.object({
    title: Joi.string().required().messages({
      "string.empty": " Title is required",
      "any.required": "Title is required",
    }),
    content: Joi.string().required().messages({
      "string.empty": "Content is required",
      "any.required": "Content is required",
    }),
    categoryId: Joi.number().integer().required().messages({
      "number.base": "categoryId is required",
      "number.integer": "categoryId must be an integer",
      "any.required": "categoryId is required",
    })
  });

  static updateBlogStatus = Joi.object({
    status: Joi.string().valid("published", "unpublished").required().messages({
      "string.empty": " Status is required",
      "any.only": "Status must be on of published or unpublished",
      "any.required": "Status is required",
    })
  });
}

module.exports = BlogValidation;
