const Joi = require("joi");

class ProductSchemaValidation {
  static productCreation = Joi.object({
    title: Joi.string().trim().required().messages({
      "string.empty": "Title is required",
      "any.required": "Title is required",
    }),
    description: Joi.string().trim().required().messages({
      "string.empty": "Description is required",
      "any.required": "Description is required",
    }),
    category: Joi.number().integer().required().messages({
      "number.base": "Category must be a number",
      "number.integer": "Category muts be an integer",
      "any.required": "Category is required",
    }),
    status: Joi.string().valid("active", "inActive").optional().messages({
      "any.only": "Status must be one of active, inActive",
    }),
     approvalStatus: Joi.string().valid("pending", "approved", "rejected").optional().messages({
      "any.only": "Status must be one of pending, approved, rejected",
    }),
    variants: Joi.array()
      .items(
        Joi.object({
          size: Joi.string().valid("M", "S", "XS", "L", "XL", "XXL").required().messages({
            "string.empty": "Size is required",
            "any.valid": "Size must be one of M, S, XS, L, XL, XXL",
            "any.required": "Size is required",
          }),
          color: Joi.string().required().messages({
            "string.empty": "Color is required",
            "any.required": "Color is required",
          }),
          price: Joi.number().integer().min(1).required().messages({
            "number.base": "Price must be a number",
            "number.integer": "Price muts be an integer",
            "any.required": "Price is required",
          }),
          stock: Joi.number().integer().min(1).required().messages({
            "number.base": "Stock must be a number",
            "number.integer": "Stock muts be an integer",
            "any.required": "Stock is required",
          }),
          id: Joi.number().integer().optional().messages({
            "number.base": "Id must be a number",
            "number.integer": "Id muts be an integer",

          })
        }),
      )
      .min(1)
      .required()
      .messages({
        "array.base": "Variants must be an array",
        "array.min": "At least one variant is required",
        "any.required": "Variants are required",
      }),
  });

  static productStatusChange = Joi.object({
    status: Joi.string().valid("active", "inActive").required().messages({
      "any.only": "Status must be one of active, inActive",
    }),

  })
  static productApprovalStatusChange = Joi.object({
    approvalStatus: Joi.string().valid("pending", "approved", "rejected").required().messages({
      "any.only": "Status must be one of pending, approved, rejected",
    }),

  })
}

module.exports = ProductSchemaValidation;
