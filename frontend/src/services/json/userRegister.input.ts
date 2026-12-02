import { UserRegisterType } from "@/typescript/type/auth.type";
import { InputType } from "@/typescript/type/input.type";
import { LockKeyhole, Mail, Phone, UserRound } from "lucide-react";
export const userRegisterInput: InputType<UserRegisterType>[] = [
    {
        name: "name",
        required: true,
        label: "Name",
        type: "text",
        placeholder: "Enter your name",
        icon: UserRound

    },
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
    {
        name: "phone",
        required: true,
        label: "Phone",
        type: "text",
        placeholder: "Enter phone no.",
        icon: Phone
        
    }
]