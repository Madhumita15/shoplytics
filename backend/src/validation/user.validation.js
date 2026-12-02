const Joi = require("joi");

class UserSchemaValidation {
  static register = Joi.object({
    name: Joi.string().trim().required().messages({
      "string.empty": "Name is required",
      "any.required": "Name is required",
    }),
    email: Joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Invalid email",
      "any.required": "Email is required",
    }),
    password: Joi.string().trim().min(6).max(15).required().messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6",
      "string.max": "Password should not exceed 15",
      "any.required": "Password is required",
    }),
    role: Joi.string()
      .valid("customer", "admin", "vendor")
      .optional()
      .messages({
        "any.only": "Role must be one of customer, admin, vendor",
      }),
  });

  static vendorRegister = Joi.object({
    name: Joi.string().trim().required().messages({
      "string.empty": "Name is required",
      "any.required": "Name is required",
    }),
    email: Joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Invalid email",
      "any.required": "Email is required",
    }),
    password: Joi.string().trim().min(6).max(15).required().messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6",
      "string.max": "Password should not exceed 15",
      "any.required": "Password is required",
    }),
    role: Joi.string()
      .valid("customer", "admin", "vendor")
      .optional()
      .messages({
        "any.only": "Role must be one of customer, admin, vendor",
      }),
    shopName: Joi.string().trim().required().messages({
      "string.empty": "shopName is required",
      "any.required": "shopName is required",
    }),
    shopAddress: Joi.string().trim().required().messages({
      "string.empty": "shopAddress is required",
      "any.required": "shopAddress is required",
    }),
  });

  static login = Joi.object({
    email: Joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Invalid email",
      "any.required": "Email is required",
    }),
    password: Joi.string().trim().required().messages({
      "string.empty": "Password is required",
      "any.required": "Password is required",
    }),
  });

  static verifyEmail = Joi.object({
    email: Joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Invalid email",
      "any.required": "Email is required",
    }),
    otp: Joi.string().min(4).max(4).required().messages({
      "string.empty": "otp is required",
      "string.min": "otp must be at least 4 digits",
      "string.max": "otp should not exceed 4 digits",
      "any.required": "otp is required",
    }),
  });

  static vendorStatus = Joi.object({
    status: Joi.string()
      .trim()
      .valid("approved", "rejected")
      .required()
      .messages({
        "string.empty": "Status is required",
        "any.required": "Status is required",
      }),
  });
}
module.exports = UserSchemaValidation;
