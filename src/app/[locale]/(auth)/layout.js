import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import LanguageSwitcher from "../../_components/language-switcher/LanguageSwitcher";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ThemeProvider } from "../../_components/theme-provider/theme-provider";
import { ThemeToggle } from "../../_components/theme-toggle/theme-toggle";
import LoaderHandler from "../../_components/loaders/loader-handler";
import { Toaster } from "@/components/ui/sonner";
import Images from "../../../../public/assets/images/images";
import { isLoggedIn } from "@/lib/auth";
import { redirect } from "next/navigation";
import "./../../globals.css";

// This layout wraps pages for /[locale]
export default async function AuthLayout({ children, params: { locale } }) {
  // Ensure locale is valid
  if (!routing.locales.includes(locale)) {
    notFound(); // 404 if locale is invalid
  }

  // Load translations for this locale
  const messages = await getMessages({ locale });

  // Check for token
  const loggedIn = await isLoggedIn();

  if (loggedIn) {
    redirect("/dashboard");
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`min-h-screen flex flex-col items-center justify-center bg-[#f7f7f8] dark:bg-[#0a0a0a] relative`}
      >
        {/* Optional: add global font or style className here */}

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          {/* loader */}
          <LoaderHandler />
          
          <div className="flex gap-10 items-center justify-center absolute top-12 end-12">
            <div className="py-2.5 px-3 flex gap-3">
              {/* theme toggle */}
              <ThemeToggle />

              {/* language switcher */}
              <LanguageSwitcher
                currentLocale={locale}
                availableLocales={routing.locales}
                className="cursor-pointer size-[35px] shadow-sm rounded-sm"
                imgStyle="h-full rounded-md object-cover"
              />
            </div>
          </div>
          <div className="mb-7">
            <Image src={Images.colorLogo} alt="logo" width={220} height={60} />
          </div>

          <NextIntlClientProvider locale={locale} messages={messages}>
            <div className="w-full max-w-md p-6 bg-white rounded-[12px]">
              {children}
            </div>

            <Toaster position="top-center" />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
