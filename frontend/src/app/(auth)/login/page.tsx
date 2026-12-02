
"use client"

import Image from "next/image"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { yupResolver } from "@hookform/resolvers/yup"
import { loginValidation } from "@/services/validations/login.validation"
import { LoginType } from "@/typescript/type/auth.type"
import { useForm } from "react-hook-form"
import Link from "next/link"
import { loginInput } from "@/services/json/login.input"
import DynamicInput from "@/components/DynamicInput"
import { Button } from "@/components/ui/button"
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux"
import { login } from "@/stores/slices/auth.slice"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { Spinner } from "@/components/ui/spinner"

const Login = () => {
  const reduxDispatch = useAppDispatch()
  const { loading, error } = useAppSeletor((state) => state.auth)
  const router = useRouter()

  const {
    register,
    formState: { errors },
    reset,
    handleSubmit,
  } = useForm<LoginType>({
    resolver: yupResolver(loginValidation),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginType) => {
    console.log("data", data)
    try {
      const response = await reduxDispatch(login({ data })).unwrap()

      if (response.success === true) {
        console.log("response from login", response)
        toast.success(response.message)

        if (response.data.role === "admin") {
          router.push("/admin/dashboard")
        } else if (response.data.role === "vendor") {
          router.push("/vendor/dashboard")
        } else {
          router.push("/")
        }
      }

      reset({
        email: "",
        password: "",
      })
    } catch (error) {
      console.log(error)
    }
  }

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
            <div className="absolute inset-0 bg-linear-to-t from-[#1d0f18]/80 via-transparent to-[#1d0f18]/20" />

            <div className="absolute bottom-8 left-6 right-6 space-y-4 sm:bottom-12 sm:left-10 sm:right-10">
              <p className="text-sm font-semibold tracking-[0.3em] text-[#E27E1A]">
                WELCOME TO SHOPLYTICS
              </p>

              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                Shop Smarter.
                <span className="block text-[#f0a0dc]">Live Better.</span>
              </h1>

              <p className="max-w-md text-sm leading-7 text-white/80 sm:text-base">
                Discover amazing products, explore trusted stores, and enjoy a
                seamless shopping experience. Everything you need is just a
                click away.
              </p>
            </div>
          </div>
        </div>

        <div className="flex min-h-0 items-center justify-center overflow-hidden bg-[#1d0f18] p-5 md:p-8 lg:p-10">
          <Card
            className="
              w-full
              max-w-md
              border border-white/10
              bg-[#1d0f18]/90
              p-5
              shadow-2xl shadow-black/30
              backdrop-blur-xl
              [&_input]:h-12
            "
          >
            <CardHeader className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.3em] text-[#E27E1A]">
                SHOPLYTICS
              </p>

              <CardTitle className="text-2xl font-semibold text-[#96ACB7]">
                Welcome Back!
              </CardTitle>

              <CardDescription className="leading-6 text-[#96ACB7]/70">
                Login to your account and continue discovering products you
                love.
              </CardDescription>

              <CardAction className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                <Link
                  href="/register/user"
                  className="text-sm font-medium text-[#b51898] transition-colors hover:text-[#d83bb9]"
                >
                  Sign up as user
                </Link>

                <Link
                  href="/register/vendor"
                  className="text-sm font-medium text-[#E27E1A] transition-colors hover:text-[#ff9d3d]"
                >
                  Sign up as vendor
                </Link>
              </CardAction>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="flex flex-col gap-5">
                  {loginInput.map((input) => (
                    <DynamicInput<LoginType>
                      key={input.name}
                      label={input.label}
                      register={register}
                      name={input.name}
                      placeholder={input.placeholder}
                      type={input.type}
                      loading={loading.loginLoading}
                      error={errors[input.name]?.message}
                      required={input.required}
                      Icon={input.icon}
                    />
                  ))}
                </div>

                {error.loginError && (
                  <p className="text-center text-sm text-orange-300">
                    {error.loginError}
                  </p>
                )}

                <Button
                  type="submit"
                  className="h-12 w-full cursor-pointer bg-[#b51898] font-semibold text-white transition-all duration-200 hover:bg-[#94117b]"
                >
                  {loading.loginLoading ? <Spinner /> : "Login"}
                </Button>
              </form>

              <div className="mt-5 text-center">
                <p className="text-xs leading-5 text-[#96ACB7]/50">
                  Your next great shopping experience starts here.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Login
