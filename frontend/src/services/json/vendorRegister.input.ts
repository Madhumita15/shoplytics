import { VendorRegisterType } from "@/typescript/type/auth.type";
import { InputType } from "@/typescript/type/input.type";
import {
  LockKeyhole,
  Mail,
  MapPinHouse,
  Phone,
  Store,
  UserRound,
} from "lucide-react";
export const vendorRegisterInput: InputType<VendorRegisterType>[] = [
  {
    name: "name",
    required: true,
    label: "Name",
    type: "text",
    placeholder: "Enter your name",
    icon: UserRound,
  },
  {
    name: "email",
    required: true,
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    icon: Mail,
  },
  {
    name: "password",
    required: true,
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    icon: LockKeyhole,
  },
  {
    name: "phone",
    required: true,
    label: "Phone",
    type: "text",
    placeholder: "Enter your phone no.",
    icon: Phone,
  },
  {
    name: "shopName",
    required: true,
    label: "shopName",
    type: "text",
    placeholder: "Enter Shop Name",
    icon: Store,
  },
  {
    name: "shopAddress",
    required: true,
    label: "shopAddress",
    type: "textarea",
    placeholder: "Enter Shop Address",
    icon: MapPinHouse,
  },
];
