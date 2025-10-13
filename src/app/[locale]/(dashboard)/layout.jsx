import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import LanguageSwitcher from "../../_components/language-switcher/LanguageSwitcher";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeProvider } from "../../_components/theme-provider/theme-provider";
import { ThemeToggle } from "../../_components/theme-toggle/theme-toggle";
import LoaderHandler from "../../_components/loaders/loader-handler";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import MainSidebar from "../../_components/main-sidebar/main-sidebar";
import { isLoggedIn } from "@/lib/auth";
import { redirect } from "next/navigation";
import "./../../globals.css";

// This layout wraps pages for /[locale]
export default async function LocaleLayout({ children, params: { locale } }) {
  // Ensure locale is valid
  if (!routing.locales.includes(locale)) {
    notFound(); // 404 if locale is invalid
  }

  // Load translations for this locale
  const messages = await getMessages({ locale });

  // check for token
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    redirect("/login");
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        {/* Optional: add global font or style className here */}
        {/* loader */}
        <LoaderHandler />

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          <NextIntlClientProvider locale={locale} messages={messages}>
            <SidebarProvider>
              <MainSidebar />
              <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                  <div className="w-full flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 px-4">
                      <SidebarTrigger className="-ml-1" />
                      <Separator
                        orientation="vertical"
                        className="mr-2 data-[orientation=vertical]:h-4"
                      />
                      <Breadcrumb>
                        <BreadcrumbList>
                          <BreadcrumbItem className="hidden md:block">
                            <BreadcrumbLink href="#">
                              Building Your Application
                            </BreadcrumbLink>
                          </BreadcrumbItem>
                          <BreadcrumbSeparator className="hidden md:block" />
                          <BreadcrumbItem>
                            <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                          </BreadcrumbItem>
                        </BreadcrumbList>
                      </Breadcrumb>
                    </div>

                    <div className="px-4">
                      <LanguageSwitcher
                        currentLocale={locale}
                        availableLocales={routing.locales}
                        className="cursor-pointer size-[35px]"
                        imgStyle="h-full rounded-md object-cover"
                      />
                    </div>
                  </div>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                  {/* language switcher */}
                  <LanguageSwitcher
                    currentLocale={locale}
                    availableLocales={routing.locales}
                    className="cursor-pointer size-[35px]"
                    imgStyle="h-full rounded-md object-cover"
                  />

                  <div className="flex gap-3 p-10">
                    {/* Button with Link wrapper */}
                    <Link href="/">
                      <Button>Home Page</Button>
                    </Link>
                    {/* Button with Link wrapper */}
                    <Link href="/about">
                      <Button>About Page</Button>
                    </Link>

                    {/* theme toggle */}
                    <ThemeToggle />
                  </div>
                  {children}
                </div>
              </SidebarInset>
            </SidebarProvider>

            <Toaster position="top-center" />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
