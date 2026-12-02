import * as yup from "yup";

export const loginValidation = yup.object({
  email: yup
    .string()
    .trim()
    .email("Invalid email")
    .required("Email is required"),
  password: yup
    .string()
    .trim()
    .min(6, "Password must be at least 6 character")
    .max(15, "Password cannot exceed 15 character")
    .required("Password is required"),
});