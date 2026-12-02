import { InputType } from "@/typescript/type/input.type";
import { ProductCategoryType } from "@/typescript/type/productCategory.type";
import { AlignLeft, Tags } from "lucide-react";
export const productCategoryInput: InputType<ProductCategoryType>[] = [
    {
        name: "name",
        required: true,
        label: "Name",
        type: "text",
        placeholder: "Enter your category name",
        icon: Tags
        
    },
    {
        name: "description",
        required: true,
        label: "Description",
        type: "textarea",
        placeholder: "Enter your product description",
        icon: AlignLeft
        
    }

]