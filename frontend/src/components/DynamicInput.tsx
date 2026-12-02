
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { Eye, EyeOffIcon, LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import { FieldValues, Path, UseFormRegister } from "react-hook-form";

interface DynamicInputInterface<T extends FieldValues> {
  register: UseFormRegister<T>;
  error: string | undefined;
  label: string;
  name: Path<T>;
  type: "text" | "email" | "password" | "number" | "textarea";
  required: boolean;
  loading: boolean;
  placeholder: string;
  Icon?: LucideIcon;
}

const DynamicInput = <T extends FieldValues>({
  label,
  name,
  type = "text",
  register,
  error,
  required,
  loading,
  placeholder,
  Icon,
}: DynamicInputInterface<T>) => {
  const [viewPassword, setViewPassword] = useState(false);
  const isPassword = type === "password";

  const inputStyles = `h-12 rounded-xl border bg-white/5 text-[#96ACB7]
    border-white/10
    placeholder:text-[#96ACB7]/40
    transition-all duration-300
    hover:border-[#b51898]/50
    focus-visible:border-[#b51898]
    focus-visible:ring-2
    focus-visible:ring-[#b51898]/30
    focus-visible:ring-offset-0
    disabled:cursor-not-allowed
    disabled:opacity-50`;

  return (
    <div className="space-y-2">

      {/* Label */}
      <Label className="text-[#96ACB7] text-xs font-semibold uppercase tracking-wider">
        {required ? (
          <>
            {label}
            <span className="ml-1 text-[#E27E1A]">*</span>
          </>
        ) : (
          label
        )}
      </Label>

      {/* Input fields */}
      {type === "text" ||
      type === "password" ||
      type === "number" ||
      type === "email" ? (
        <div className="relative">

          {/* Left icon */}
          {Icon && (
            <Icon className="absolute left-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-[#96ACB7]/60" />
          )}

          <Input
            disabled={loading}
            placeholder={placeholder}
            type={isPassword ? (viewPassword ? "text" : "password") : type}
            {...register(name)}
            className={`${inputStyles} ${
              Icon ? "pl-10" : ""
            } ${isPassword ? "pr-12" : ""}`}
          />

          {/* Password visibility */}
          {isPassword && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={loading}
              className="absolute right-1 top-1.5 h-9 w-9 cursor-pointer text-[#96ACB7] hover:bg-[#b51898]/10 hover:text-[#E27E1A]"
              onClick={() => setViewPassword(!viewPassword)}
            >
              {viewPassword ? (
                <EyeOffIcon className="h-5 w-5 text-[#E27E1A]" />
              ) : (
                <Eye className="h-5 w-5 text-[#96ACB7]" />
              )}
            </Button>
          )}
        </div>
      ) : (
        <Textarea
          disabled={loading}
          placeholder={placeholder}
          rows={3}
          {...register(name)}
          className="min-h-28 rounded-xl border border-white/10 bg-white/5 text-[#96ACB7] placeholder:text-[#96ACB7]/40 transition-all duration-300 hover:border-[#b51898]/50 focus-visible:border-[#b51898] focus-visible:ring-2 focus-visible:ring-[#b51898]/30 focus-visible:ring-offset-0"
        />
      )}

      {/* Validation error */}
      {error && (
        <p className="mt-1 text-xs font-medium text-red-400">
          {error}
        </p>
      )}

    </div>
  );
};

export default DynamicInput;