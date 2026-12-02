import * as yup from "yup";

export const vendorRegisterValidation = yup.object({
  name: yup
    .string()
    .trim()
    .matches(
      /^[A-Za-z]+(?:\s[A-Za-z]+)*$/,
      "Name can contain only letters and spaces",
    )
    .required("Name is required"),
  email: yup
    .string()
    .trim()
    .email("Invalid email")
    .required("Email is required"),
  password: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&]+$/,
      "Password must contain at least one letter, one digit, and one special character",
    )
    .min(6, "Password must be at least 6 character")
    .max(15, "Password cannot exceed 15 character")
    .required("Password is required"),
  phone: yup
    .string()
    .trim()
    .matches(/^[6-9]\d{9}$/, "Please provide a 10 digit valid mobile number")
    .required("Phone Number is required"),
  shopName: yup
    .string()
    .trim()
    .min(2, "Shop name must be at least 2 characters")
    .max(100, "Shop name cannot exceed 100 characters")
    .matches(
      /^[A-Za-z0-9][A-Za-z0-9\s&'().,-]*$/,
      "Shop name contains invalid characters",
    )
    .required("Shop name is required"),

  shopAddress: yup
    .string()
    .trim()
    .min(5, "Shop address must be at least 5 characters")
    .max(255, "Shop address cannot exceed 255 characters")
    .matches(/^[A-Za-z0-9\s,./#'()\-]+$/, "Please enter a valid shop address")
    .required("Shop address is required"),
});
