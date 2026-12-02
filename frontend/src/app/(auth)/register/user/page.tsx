
"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userRegisterValidation } from "@/services/validations/userRegister.validation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import DynamicInput from "@/components/DynamicInput";
import { userRegisterInput } from "@/services/json/userRegister.input";
import { UserRegisterType } from "@/typescript/type/auth.type";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useManagementReducer } from "@/hooks/useManagementHooks";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { userRegister } from "@/stores/slices/auth.slice";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";

const UserRegister = () => {
  const { dispatch, state } = useManagementReducer();
  const reduxDispatch = useAppDispatch();
  const router = useRouter();

  const { loading, error } = useAppSeletor((state) => state.auth);

  const {
    register,
    formState: { errors },
    reset,
    setValue,
    handleSubmit,
  } = useForm<UserRegisterType>({
    resolver: yupResolver(userRegisterValidation),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      profile_image: null,
    },
  });

  const onSubmit = async (data: UserRegisterType) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("password", data.password);

    if (data.profile_image) {
      formData.append("profile_image", data.profile_image);
    }

    try {
      const response = await reduxDispatch(
        userRegister({ data: formData })
      ).unwrap();

      console.log("response", response);

      if (response.success === true) {
        toast.success(response.message);
        router.push("/verify-email");

        reset({
          name: "",
          email: "",
          phone: "",
          password: "",
          profile_image: null,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1d0f18] px-4 py-10 sm:px-6">

      {/* Background image */}
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center"
        style={{
          backgroundImage: "url('/image/watermarked_img_17314164142082034929.png')",
        }}
      />

      {/* Dark overlay and blur */}
      <div className="absolute inset-0 bg-[#1d0f18]/75 backdrop-blur-sm" />

      {/* Background gradients */}
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#b51898]/20 blur-[50px]" />
      <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#E27E1A]/20 blur-[50px]" />

      {/* Main content */}
      <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">

        {/* Branding section */}
        <div className="hidden flex-col justify-center space-y-7 px-5 lg:flex">

          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b51898] shadow-lg shadow-[#b51898]/30">
              <span className="text-2xl font-bold text-white">S</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-wide text-white">
                Shoplytics
              </h1>
              <p className="text-sm tracking-widest text-[#96ACB7]">
                SMARTER SHOPPING EXPERIENCE
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="max-w-lg text-5xl font-bold leading-tight text-white">
              Discover more.
              <br />
              Shop smarter.
              <br />
              <span className="text-[#E27E1A]">
                Live better.
              </span>
            </h2>

            <p className="max-w-md text-base leading-8 text-[#96ACB7]">
              Your next favorite products are just a click away.
              Explore a world of quality products, exciting collections,
              and effortless shopping with Shoplytics.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {["Explore Products", "Easy Shopping", "Your Wishlist"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#96ACB7]/20 bg-white/5 px-4 py-2 text-sm text-[#96ACB7]"
                >
                  {item}
                </span>
              )
            )}
          </div>

        </div>

        {/* Registration card */}
        <Card className="w-full border border-white/10 bg-[#1d0f18]/85 p-5 shadow-2xl shadow-black/50 backdrop-blur-2xl sm:p-8 lg:p-9">

          <CardHeader className="px-0 pb-7">

            {/* Mobile branding */}
            <div className="mb-5 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#b51898]">
                <span className="text-xl font-bold text-white">S</span>
              </div>

              <h1 className="text-2xl font-bold text-white">
                Shoplytics
              </h1>
            </div>

            <div className="mb-4 flex items-center justify-center">
              <span className="rounded-full border border-[#b51898]/40 bg-[#b51898]/10 px-4 py-1.5 text-xs font-semibold tracking-[3px] text-[#E27E1A]">
                JOIN SHOPLYTICS
              </span>
            </div>

            <CardTitle className="text-center text-3xl font-bold text-white">
              Create Account
            </CardTitle>

            <CardDescription className="mt-3 text-center text-sm leading-6 text-[#96ACB7]">
              Create your account and experience shopping in a smarter way.
              Discover products, save your favorites, and enjoy a seamless
              shopping journey.
            </CardDescription>

            <div className="mt-5 text-center text-sm text-[#96ACB7]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#E27E1A] transition-colors hover:text-[#b51898]"
              >
                Sign In
              </Link>
            </div>

          </CardHeader>

          <CardContent className="px-0">

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              {/* Input fields */}
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">

                {userRegisterInput.map((input) => (
                  <div key={input.name}>
                    <DynamicInput<UserRegisterType>
                      label={input.label}
                      register={register}
                      name={input.name}
                      placeholder={input.placeholder}
                      type={input.type}
                      loading={loading.userRegisterLoading}
                      error={errors[input.name]?.message}
                      required={input.required}
                      Icon={input.icon}
                    />
                  </div>
                ))}

              </div>

              {/* Profile image preview */}
              {state.previewImage && (
                <div className="flex flex-col items-center gap-3">
                  <div className="rounded-full border-2 border-[#b51898] p-1 shadow-lg shadow-[#b51898]/20">
                    <Image
                      src={state.previewImage}
                      width={100}
                      height={100}
                      className="h-24 w-24 rounded-full object-cover"
                      alt="Profile preview"
                    />
                  </div>

                  <p className="text-xs text-[#96ACB7]">
                    Profile image preview
                  </p>
                </div>
              )}

              {/* Profile image upload */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#96ACB7]">
                  Profile Image
                  <span className="ml-1 text-[#E27E1A]">(Optional)</span>
                </label>

                <Input
                  type="file"
                  accept="image/*"
                  disabled={loading.userRegisterLoading}
                  className="h-12 cursor-pointer border-white/10 bg-white/5 text-[#96ACB7] file:mr-4 file:rounded-lg file:border-0 file:bg-[#b51898] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:border-[#b51898]/60"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || "";

                    if (file) {
                      if (file.size > 1 * 1024 * 1024) {
                        toast.error("File size should be less that 1MB");
                        return;
                      }

                      setValue("profile_image", file);

                      dispatch({
                        type: "SET_PREVIEW_IMAGE",
                        payload: URL.createObjectURL(file),
                      });
                    }
                  }}
                />

                <p className="text-xs text-[#96ACB7]/60">
                  Upload a profile picture (maximum size: 1MB).
                </p>
              </div>

              {/* Error message */}
              {error.userRegisterError && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-300">
                  {error.userRegisterError}
                </p>
              )}

              {/* Submit button */}
              <Button
                type="submit"
                disabled={loading.userRegisterLoading}
                className="h-12 w-full cursor-pointer bg-[#b51898] text-base font-semibold text-white shadow-lg shadow-[#b51898]/20 transition-all duration-300 hover:bg-[#941078] hover:shadow-[#b51898]/40"
              >
                {loading.userRegisterLoading ? (
                  <Spinner />
                ) : (
                  "Create My Account"
                )}
              </Button>

              <p className="text-center text-xs leading-5 text-[#96ACB7]/60">
                By creating an account, you agree to our Terms of Service
                and Privacy Policy.
              </p>

            </form>

          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default UserRegister;
