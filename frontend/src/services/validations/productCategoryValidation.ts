import * as yup from "yup";

export const productCategoryValidation = yup.object({
  name: yup
    .string()
    .trim()
    .matches(
      /^[A-Za-z\s.,'"!?:;()\-&]+$/,
      "Name can contain only letters and spaces and punctuation",
    )
    .required("Name is required"),
  description: yup
    .string()
    .trim()
    .matches(
      /^[A-Za-z0-9\s.,'"!?:;()\-&]+$/,
      "Description contains invalid characters",
    )
    .required("Description is required"),
});
