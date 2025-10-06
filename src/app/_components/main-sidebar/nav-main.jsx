"use client";

import { useLocale } from "next-intl";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { useSidebar } from "@/components/ui/sidebar";

export function NavMain({ items }) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const { state } = useSidebar(); // 'expanded' | 'collapsed'

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        <TooltipProvider delayDuration={100}>
          {items.map((item) => {
            const hasChildren = item.items && item.items.length > 0;
            const Icon = item.icon;

            // Case 1: Has sub-items (collapsible)
            if (hasChildren) {
              // When sidebar is collapsed → show custom tooltip with sublinks
              if (state === "collapsed") {
                return (
                  <Tooltip key={item.title}>
                    <TooltipTrigger asChild>
                      <SidebarMenuButton tooltip={null}>
                        {Icon && <Icon />}
                        <span className="text-base">{item.title}</span>
                        <ChevronRight
                          className={
                            isRTL
                              ? "mr-auto rotate-180 transform transition-transform duration-200"
                              : "ml-auto transform transition-transform duration-200"
                          }
                        />
                      </SidebarMenuButton>
                    </TooltipTrigger>

                    {/* Tooltip showing sub-items */}
                    <TooltipContent
                      side={isRTL ? "left" : "right"}
                      className="p-2 flex flex-col gap-1 shadow-lg rounded-lg w-40 bg-[#0a0a0a]"
                    >
                      {item.items.map((sub) => (
                        <Link
                          key={sub.title}
                          href={sub.url}
                          className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-gray-800 text-sm transition-colors"
                        >
                          {sub.icon && <sub.icon className="h-4 w-4" />}
                          <span>{sub.title}</span>
                        </Link>
                      ))}
                    </TooltipContent>
                  </Tooltip>
                );
              }

              // When expanded → behave as collapsible group (default behavior)
              return (
                <Collapsible
                  key={item.title}
                  asChild
                  defaultOpen={item.isActive}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton tooltip={item.title}>
                        {Icon && <Icon />}
                        <span className="text-base">{item.title}</span>
                        <ChevronRight
                          className={
                            isRTL
                              ? "mr-auto rotate-180 transform transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                              : "ml-auto transform transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                          }
                        />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild>
                              <Link href={subItem.url}>
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              );
            }

            // Case 2: No sub-items (normal link)
            if (state === "collapsed") {
              // Tooltip is clickable link itself
              return (
                <Tooltip key={item.title}>
                  <TooltipTrigger asChild>
                    <SidebarMenuButton tooltip={null}>
                      {Icon && <Icon />}
                      <span className="text-base">{item.title}</span>
                    </SidebarMenuButton>
                  </TooltipTrigger>

                  {/* Clickable tooltip */}
                  <TooltipContent
                    side={isRTL ? "left" : "right"}
                    className="p-2 shadow-lg rounded-lg bg-[#0a0a0a]"
                  >
                    <Link
                      href={item.url}
                      className="block rounded-md px-2 py-1 hover:bg-gray-800 text-sm transition-colors"
                    >
                      {item.title}
                    </Link>
                  </TooltipContent>
                </Tooltip>
              );
            }

            // When expanded → normal button link
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild tooltip={item.title}>
                  <Link
                    href={item.url}
                    className="flex items-center gap-2 w-full"
                  >
                    {Icon && <Icon />}
                    <span className="text-base">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </TooltipProvider>
      </SidebarMenu>
    </SidebarGroup>
  );
}
