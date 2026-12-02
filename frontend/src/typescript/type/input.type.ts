import { LucideIcon } from "lucide-react"
import { Path } from "react-hook-form"

export type InputType<T> = {
    name: Path<T>;
    required: boolean;
    label: string;
    type: "text" | "password" | "email" | "textarea" | "number";
    placeholder: string;
    icon: LucideIcon;

}
