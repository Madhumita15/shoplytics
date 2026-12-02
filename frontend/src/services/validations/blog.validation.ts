import * as yup from "yup";

export const blogValidationValidation = yup.object({
  title: yup
    .string()
    .trim()
    .matches(
      /^[A-Za-z]+(?:\s[A-Za-z]+)*$/,
      "Title can contain only letters and spaces",
    )
    .required("Name is required"),
  content: yup
    .string()
    .trim()
    .matches(
      /^[A-Za-z0-9\s.,'"!?:;()\-&]+$/,
      "Content contains invalid characters",
    )
    .required("Content is required"),
  categoryId: yup.string().required("Category is required"),
 
});
