"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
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
import { VendorRegisterType } from "@/typescript/type/auth.type";
import { vendorRegisterValidation } from "@/services/validations/vendorRegister.validation";
import { vendorRegisterInput } from "@/services/json/vendorRegister.input";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useManagementReducer } from "@/hooks/useManagementHooks";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { vendorRegister } from "@/stores/slices/auth.slice";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";

const VendorRegister = () => {
  const { dispatch, state } = useManagementReducer();
  const reduxDispatch = useAppDispatch();
  const { loading, error } = useAppSeletor((state) => state.auth);
  const router = useRouter();

  const {
    register,
    formState: { errors },
    reset,
    setValue,
    handleSubmit,
  } = useForm<VendorRegisterType>({
    resolver: yupResolver(vendorRegisterValidation),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      shopName: "",
      shopAddress: "",
      profile_image: null,
    },
  });

  const onSubmit = async (data: VendorRegisterType) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("password", data.password);
    formData.append("shopName", data.shopName);
    formData.append("shopAddress", data.shopAddress);

    if (data.profile_image) {
      formData.append("profile_image", data.profile_image);
    }

    try {
      const response = await reduxDispatch(
        vendorRegister({ data: formData }),
      ).unwrap();

      if (response.success === true) {
        toast.success(response.message);

        reset({
          name: "",
          email: "",
          phone: "",
          password: "",
          shopName: "",
          shopAddress: "",
          profile_image: null,
        });

        router.push("/verify-email");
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

      {/* Dark blur overlay */}
      <div className="absolute inset-0 bg-[#1d0f18]/80 backdrop-blur-sm" />

      {/* Decorative gradients */}
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#b51898]/20 blur-[120px]" />
      <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#E27E1A]/20 blur-[120px]" />

      {/* Main layout */}
      <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Vendor branding section */}
        <div className="hidden flex-col justify-center space-y-8 px-5 lg:flex">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E27E1A] shadow-lg shadow-[#E27E1A]/30">
              <span className="text-2xl font-bold text-white">S</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-wide text-white">
                Shoplytics
              </h1>

              <p className="text-sm tracking-widest text-[#96ACB7]">
                VENDOR PARTNER PROGRAM
              </p>
            </div>
          </div>

          {/* Heading */}
          <div className="space-y-5">
            <span className="inline-flex rounded-full border border-[#E27E1A]/30 bg-[#E27E1A]/10 px-4 py-2 text-xs font-semibold tracking-widest text-[#E27E1A]">
              SELL WITH SHOPLYTICS
            </span>

            <h2 className="max-w-lg text-5xl font-bold leading-tight text-white">
              Your Business.
              <br />
              Your Store.
              <br />
              <span className="text-[#E27E1A]">Your Growth.</span>
            </h2>

            <p className="max-w-md text-base leading-8 text-[#96ACB7]">
              Turn your products into opportunities. Create your store, showcase
              your collections, connect with customers, and grow your business
              with Shoplytics.
            </p>
          </div>

          {/* Vendor benefits */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#b51898]/20 text-xl text-[#b51898]">
                <span>✦</span>
              </div>

              <h3 className="font-semibold text-white">Your Own Store</h3>

              <p className="mt-2 text-sm leading-6 text-[#96ACB7]">
                Showcase your products and build your brand.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E27E1A]/20 text-xl text-[#E27E1A]">
                <span>↗</span>
              </div>

              <h3 className="font-semibold text-white">Business Growth</h3>

              <p className="mt-2 text-sm leading-6 text-[#96ACB7]">
                Reach customers and expand your business.
              </p>
            </div>
          </div>
        </div>

        {/* Registration card */}
        <Card
          className="
  w-full
  max-w-2xl
  max-h-[90vh]
  overflow-hidden
  border border-white/10
  bg-[#1d0f18]/85
  p-5
  shadow-2xl
  shadow-black/50
  backdrop-blur-2xl
  sm:p-8
  lg:p-9
"
        >
          <CardHeader className="px-0 pb-7">
            {/* Mobile branding */}
            <div className="mb-5 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E27E1A]">
                <span className="text-xl font-bold text-white">S</span>
              </div>

              <h1 className="text-2xl font-bold text-white">Shoplytics</h1>
            </div>

            <div className="mb-4 flex items-center justify-center">
              <span className="rounded-full border border-[#E27E1A]/30 bg-[#E27E1A]/10 px-4 py-1.5 text-xs font-semibold tracking-[3px] text-[#E27E1A]">
                BECOME A VENDOR
              </span>
            </div>

            <CardTitle className="text-center text-3xl font-bold text-white">
              Create Your Store
            </CardTitle>

            <CardDescription className="mt-3 text-center text-sm leading-6 text-[#96ACB7]">
              Join our vendor community and take your business online. Set up
              your store and start your journey with Shoplytics.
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

          <CardContent className="max-h-[calc(90vh-180px)] overflow-y-auto px-0 pr-3 custom-scrollbar">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Registration fields */}
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                {vendorRegisterInput.map((input) => (
                  <div
                    key={input.name}
                    className={
                      input.name === "shopName" || input.name === "shopAddress"
                        ? "sm:col-span-2"
                        : ""
                    }
                  >
                    <DynamicInput<VendorRegisterType>
                      label={input.label}
                      register={register}
                      name={input.name}
                      placeholder={input.placeholder}
                      type={input.type}
                      loading={loading.vendorRegisterLoading}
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
                  <div className="rounded-full border-2 border-[#E27E1A] p-1 shadow-lg shadow-[#E27E1A]/20">
                    <Image
                      src={state.previewImage}
                      width={100}
                      height={100}
                      className="h-24 w-24 rounded-full object-cover"
                      alt="Vendor profile preview"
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
                  disabled={loading.vendorRegisterLoading}
                  type="file"
                  accept="image/*"
                  className="h-12 cursor-pointer border-white/10 bg-white/5 text-[#96ACB7] file:mr-4 file:rounded-lg file:border-0 file:bg-[#E27E1A] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:border-[#E27E1A]/60"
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

              {/* API error */}
              {error.vendorRegisterError && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-300">
                  {error.vendorRegisterError}
                </p>
              )}

              {/* Submit */}
              <Button
                disabled={loading.vendorRegisterLoading}
                type="submit"
                className="h-12 w-full cursor-pointer bg-[#E27E1A] text-base font-semibold text-white shadow-lg shadow-[#E27E1A]/20 transition-all duration-300 hover:bg-[#C96A12] hover:shadow-[#E27E1A]/40"
              >
                {loading.vendorRegisterLoading ? (
                  <Spinner />
                ) : (
                  "Create Vendor Account"
                )}
              </Button>

              <p className="text-center text-xs leading-5 text-[#96ACB7]/60">
                Start building your business presence with Shoplytics.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorRegister;
