import * as yup from "yup";

export const productValidation = yup.object({
  title: yup
    .string()
    .trim()
    .matches(
      /^[A-Za-z\s.,'"!?:;()\-&]+$/,
      "Title can contain only letters and spaces and punctuation",
    )
    .required("Title is required"),
  description: yup
    .string()
    .trim()
    .matches(
      /^[A-Za-z0-9\s.,'"!?:;()\-&]+$/,
      "Description contains invalid characters",
    )
    .required("Description is required"),
  category: yup.string().required("Category is required"),
  variants: yup
    .array()
    .of(
      yup.object({
        size: yup
          .string()
          .oneOf(
            ["S", "M", "L", "XL", "XS", "XXL"],
            "Product size must be one of S, M, L, XL, XS, XXL",
          )
          .required("Product size is required"),

        color: yup.string().trim().required("Product color is required"),
        stock: yup
          .number()
          .typeError("Stock must be a number")
          .integer("Stock must be a whole number")
          .min(0, "Stock cannot be negative")
          .required("Product stock is required"),
        price: yup
          .number()
          .typeError("Price must be a number")
          .moreThan(0, "Price must be greater than 0")
          .required("Product price is required"),
      }),
    )
    .min(1, "At least one variant is required")
    .required("Product variants are required"),
});
