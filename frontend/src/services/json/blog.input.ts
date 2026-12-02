import { BlogType } from "@/typescript/type/blog.type";
import { InputType } from "@/typescript/type/input.type";
import { AlignLeft, UserRound } from "lucide-react";
export const blogInput: InputType<BlogType>[] = [
  {
    name: "title",
    required: true,
    label: "Title",
    type: "text",
    placeholder: "Enter your blog title",
    icon: UserRound,
  },
  {
    name: "content",
    required: true,
    label: "Content",
    type: "textarea",
    placeholder: "Enter your blog content",
    icon: AlignLeft,
  },
];
