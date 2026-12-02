import { verifyEmail } from "@/typescript/type/auth.type";
import { InputType } from "@/typescript/type/input.type";
import { Lock, Mail } from "lucide-react";

export const verifyEmailInput: InputType<verifyEmail>[] = [
    {
        name: "email",
        required: true,
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
        icon: Mail
        
    },
     {
        name: "otp",
        required: true,
        label: "OTP",
        type: "text",
        placeholder: "Enter your otp",
        icon: Lock

    },
]