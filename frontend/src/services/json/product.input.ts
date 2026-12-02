import { InputType } from "@/typescript/type/input.type";
import { ProductType } from "@/typescript/type/product.type";
import { AlignLeft, UserRound } from "lucide-react";
export const productInput: InputType<ProductType>[] = [
  {
    name: "title",
    required: true,
    label: "Title",
    type: "text",
    placeholder: "Enter your product title",
    icon: UserRound,
  },
  {
    name: "description",
    required: true,
    label: "Description",
    type: "textarea",
    placeholder: "Enter your product description",
    icon: AlignLeft,
  },
];
