import { LoginType } from "@/typescript/type/auth.type";
import { InputType } from "@/typescript/type/input.type";
import { LockKeyhole, Mail } from "lucide-react";
export const loginInput: InputType<LoginType>[] = [
    {
        name: "email",
        required: true,
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
        icon: Mail
        
    },
    {
        name: "password",
        required: true,
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
        icon: LockKeyhole
        
    },

]