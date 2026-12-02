
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import DynamicInput from "@/components/DynamicInput";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { verifyEmail } from "@/typescript/type/auth.type";
import { verifyEmailValidation } from "@/services/validations/verifyEmail.validation";
import { verifyEmailInput } from "@/services/json/verifyEmail.input";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { verifyEmailSlice } from "@/stores/slices/auth.slice";

const VerifyEmail = () => {
  const router = useRouter();
  const reduxDispatch = useAppDispatch();
  const { loading, error } = useAppSeletor((state) => state.auth);

  const {
    handleSubmit,
    formState: { errors },
    reset,
    register,
  } = useForm<verifyEmail>({
    resolver: yupResolver(verifyEmailValidation),
    defaultValues: {
      email: "",
      otp: "",
    },
  });

  const onSubmit = async (data: { email: string; otp: string }) => {
    console.log(data);
    try {
      const response = await reduxDispatch(verifyEmailSlice({ data })).unwrap();
      console.log("verify email user from verifyEmail", response);

      if (response?.success === true) {
        toast.success(response?.message);
        reset({
          email: "",
          otp: "",
        });
        router.push("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-[#1d0f18] px-4 py-4 md:py-6">
      <div className="mx-auto grid h-full w-full max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border border-[#b51898]/30 bg-[#1d0f18] shadow-2xl md:grid-cols-2">
        <div className="relative flex min-h-0 items-center justify-center overflow-hidden bg-[#1d0f18]">
          <div className="absolute left-10 h-40 w-40 rounded-full bg-[#b51898]/20 blur-3xl" />
          <div className="absolute right-10 h-40 w-40 rounded-full bg-[#E27E1A]/20 blur-3xl" />

          <div className="relative h-full min-h-0 w-full overflow-hidden">
            <Image
              src="/image/watermarked_img_16886581265193527209 (1).png"
              alt="Shoplytics shopping experience"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#1d0f18]/85 via-transparent to-[#1d0f18]/20" />

            <div className="absolute bottom-8 left-6 right-6 space-y-4 sm:bottom-12 sm:left-10 sm:right-10">
              <p className="text-sm font-semibold tracking-[0.3em] text-[#E27E1A]">
                SHOPLYTICS
              </p>

              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                One More Step.
                <span className="block text-[#f0a0dc]">
                  Your Shopping Journey Begins.
                </span>
              </h1>

              <p className="max-w-md text-sm leading-7 text-white/80 sm:text-base">
                Verify your email address to activate your Shoplytics account
                and unlock a smarter, smoother shopping experience.
              </p>
            </div>
          </div>
        </div>

        <div className="flex min-h-0 items-center justify-center overflow-hidden bg-[#1d0f18] p-5 md:p-8 lg:p-10">
          <Card className="w-full max-w-md border border-white/10 bg-[#1d0f18]/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-7">
            <CardHeader className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.3em] text-[#E27E1A]">
                ACCOUNT VERIFICATION
              </p>

              <CardTitle className="text-2xl font-semibold text-[#96ACB7]">
                Verify Your Email
              </CardTitle>

              <CardDescription className="leading-6 text-[#96ACB7]/70">
                Enter your registered email address and the OTP sent to your
                inbox to verify your Shoplytics account.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="flex flex-col gap-5">
                  {verifyEmailInput.map((input) => (
                    <DynamicInput<verifyEmail>
                      key={input.name}
                      label={input.label}
                      register={register}
                      name={input.name}
                      placeholder={input.placeholder}
                      type={input.type}
                      loading={loading.verifyEmail}
                      error={errors[input.name]?.message}
                      required={input.required}
                    />
                  ))}
                </div>

                {error.verifyEmail && (
                  <p className="text-center text-sm text-orange-300">
                    {error.verifyEmail}
                  </p>
                )}

                <Button
                  disabled={loading.verifyEmail}
                  type="submit"
                  className="h-12 w-full cursor-pointer bg-[#b51898] font-semibold text-white transition-all duration-200 hover:bg-[#94117b] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading.verifyEmail ? <Spinner /> : "Verify Email"}
                </Button>
              </form>

              <div className="mt-5 border-t border-white/10 pt-5 text-center">
                <p className="text-xs leading-5 text-[#96ACB7]/50">
                  Secure your account and get started with Shoplytics.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
