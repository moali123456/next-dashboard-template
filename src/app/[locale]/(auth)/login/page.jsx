import React from "react";
import { useTranslations } from "next-intl";
import LoginForm from "./login-form";
import { loginAction } from "@/lib/actions/login/login-actions";

export default function LoginPage() {
  const t = useTranslations("auth");

  return (
    <div>
      <h1 className="text-gray-700 text-3xl font-semibold mb-6 text-center">
        {t("login")}
      </h1>

      <LoginForm loginAction={loginAction} />
    </div>
  );
}
