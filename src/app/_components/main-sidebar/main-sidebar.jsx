"use client";
import { useTranslations, useLocale } from "next-intl";
import {
  BookOpen,
  Bot,
  Settings2,
  SquareTerminal,
  Users,
  Notebook,
  ShieldUser,
} from "lucide-react";

import { NavMain } from "./nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import LogoutButton from "../logout-button/LogutButton";
import Images from "../../../../public/assets/images/images";
import Image from "next/image";

function MainSidebar({ ...props }) {
  const t = useTranslations("sidebar");
  const locale = useLocale();

  const isRTL = locale === "ar";
  const { state } = useSidebar(); // 'expanded' | 'collapsed'

  const data = {
    navMain: [
      {
        title: t("dashboard"),
        url: "/",
        icon: SquareTerminal,
      },
      {
        title: t("users"),
        url: "#",
        icon: Users,
        //isActive: true,
        items: [
          {
            title: (
              <span className="flex gap-1">
                <ShieldUser className="size-4" /> {t("admins")}
              </span>
            ),
            url: "/",
            //isActive: true,
            //icon: Users,
          },
          {
            title: t("customers"),
            url: "/",
            //icon: ShieldUser,
          },
        ],
      },
      {
        title: t("about"),
        url: "/about",
        icon: Bot,
      },
      {
        title: t("contacts"),
        url: "#",
        icon: Notebook,
      },
      {
        title: "Documentation",
        url: "/",
        icon: BookOpen,
        items: [
          {
            title: "Introduction",
            url: "/",
          },
          {
            title: "Get Started",
            url: "/",
          },
          {
            title: "Tutorials",
            url: "/",
          },
          {
            title: "Changelog",
            url: "/",
          },
        ],
      },
      {
        title: "Settings",
        url: "/",
        icon: Settings2,
        items: [
          {
            title: "General",
            url: "/",
          },
          {
            title: "Team",
            url: "/",
          },
          {
            title: "Billing",
            url: "/",
          },
          {
            title: "Limits",
            url: "/",
          },
        ],
      },
    ],
  };

  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className={isRTL ? "right-0" : "left-0"}
    >
      {/* Header */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className={state === "collapsed" ? "py-2" : "flex items-center space-x-1.5 p-2 rounded-lg hover:bg-muted cursor-default"}>
              <div className={state === "collapsed" ? "size-auto" : "size-8"}>
                <Image
                  src={Images.logoIcon}
                  alt="logo"
                  width={70}
                  height={70}
                  className={state === "collapsed" ? "w-auto h-auto" : "w-20 h-auto"}
                />
              </div>
              <div className="grid text-left text-sm leading-tight">
                <Image
                  src={Images.textLogo}
                  alt="logo"
                  width={100}
                  height={60}
                  className={state === "collapsed" ? "hidden" : "w-[100px] h-auto"}
                />
                {/* <span className="font-medium truncate">Acme Inc</span>
                <span className="text-xs truncate">Enterprise Plan</span> */}
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Main navigation content */}
      <SidebarContent>
        {/* <SidebarMenu>
          <SidebarMenuItem>
            <a
              href="#"
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              <SquareTerminal className="h-4 w-4" />
              <span>Dashboard</span>
            </a>
          </SidebarMenuItem>
        </SidebarMenu> */}
        <NavMain items={data.navMain} />
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <div className="py-4 px-1.5">
          <LogoutButton className="text-white bg-[#0036b1] py-3 px-6 rounded-lg text-base font-medium w-full" />
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

export default MainSidebar;
