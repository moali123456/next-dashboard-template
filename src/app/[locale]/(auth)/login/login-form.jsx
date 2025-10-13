"use client";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MoonLoader } from "react-spinners";
import { Eye, EyeOff } from "lucide-react"; 

export default function LoginForm({ loginAction }) {
  const t = useTranslations("auth");

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    mode: "onChange",
  });

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const onSubmit = async (formData) => {
    try {
      const result = await loginAction(formData);

      if (result.success) {
        toast.success("Login successful");
        window.location.href = "/dashboard"; // redirect if needed
      } else {
        toast.error(result.error || "Login failed");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="mb-4">
          <Label htmlFor="email" className="text-[#364153] text-base mb-1">
            {t("email-address")}
          </Label>
          <Input
            id="email"
            type="email"
            placeholder={t("type-here")}
            className="h-14 bg-[#f5f6f8] border-[#f5f6f8]"
            {...register("email", {
              required: t("email-required"),
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t("invalid-email"),
              },
            })}
          />
          {errors.email && (
            <span className="text-red-600">{errors.email.message}</span>
          )}
        </div>

        <div className="mb-12 relative">
          <Label htmlFor="password" className="text-[#364153] text-base mb-1">
            {t("password")}
          </Label>
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder={t("type-here")}
            className="h-14 bg-[#f5f6f8] border-[#f5f6f8] pr-12 flex items-center"
            {...register("password", { required: true })}
          />
          {/* Toggle icon */}
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute top-12 right-4 text-gray-600"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
          {errors.password && (
            <span className="text-red-600">{t("password-required")}</span>
          )}
        </div>

        <Button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="cursor-pointer h-14 w-full bg-[#0036b1] mb-3 font-medium text-base uppercase"
        >
          {isSubmitting ? (
            <>
              {t("login")}
              <MoonLoader size={25} className="h-3 w-3 ms-2" color="white" />
            </>
          ) : (
            <>{t("login")}</>
          )}
        </Button>
      </form>
    </div>
  );
}
