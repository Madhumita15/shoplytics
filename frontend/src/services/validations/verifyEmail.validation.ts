import * as yup from "yup";

export const verifyEmailValidation = yup.object({
  email: yup
    .string()
    .trim()
    .email("Invalid email")
    .required("Email is required"),
  otp: yup
    .string()
    .trim()
    .min(4, "OTP must be at least 4 character")
    .max(4, "OTP cannot exceed 4 character")
    .required("OTP is required"),

});
