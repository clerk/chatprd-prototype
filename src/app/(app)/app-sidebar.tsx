"use client"

import type { Plan } from "@/lib/billing"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  Box,
  ChevronDown,
  CircleHelp,
  Combine,
  CreditCard,
  File,
  MessageSquare,
  MessageSquarePlus,
  Plus,
  ScanText,
  Search,
  User,
  Users,
} from "lucide-react"
import type { ReactNode } from "react"
import { Switcher } from "@clerk/nextjs/preview"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const nav = [
  { href: "/drive/chats", label: "Chats", icon: MessageSquare },
  { href: "/drive/docs", label: "Documents", icon: File },
  { href: "/products", label: "Products + Competitors", icon: Box },
  { href: "/settings/templates", label: "Templates", icon: ScanText },
]

const accountMenuItems = [
  { id: "settings", label: "Profile", icon: <User className="size-4" />, href: "/settings/profile" },
  { id: "templates", label: "Templates", icon: <ScanText className="size-4" />, href: "/settings/templates" },
  { id: "integrations", label: "Integrations", icon: <Combine className="size-4" />, href: "/settings/integrations" },
  { id: "billing", label: "Billing", icon: <CreditCard className="size-4" />, href: "/settings/billing" },
  { id: "team", label: "Team", icon: <Users className="size-4" />, href: "/settings/team" },
  { id: "help", label: "Get help", icon: <CircleHelp className="size-4" />, href: "/settings/help" },
  { id: "docs", label: "Docs", icon: <BookOpen className="size-4" />, href: "/settings/docs" },
]

export function AppSidebar({ plan }: { plan: Plan }): ReactNode {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="gap-2 p-2">
        <div className="flex h-7 items-center justify-between pl-1">
          <div className="size-[22px] rounded-md bg-gradient-to-br from-orange-400 via-pink-500 to-purple-500" />
          <div className="flex items-center gap-2 text-muted-foreground">
            <Search className="size-4" />
            <MessageSquarePlus className="size-4" />
          </div>
        </div>
        <Switcher mode="organization" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="py-0">
          <SidebarMenu className="gap-0">
            {nav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  className="h-[29.5px] text-[13px]"
                >
                  <Link href={item.href}>
                    <item.icon />
                    {item.label}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SectionHeader label="Projects">
            <SectionAction label="New project" />
          </SectionHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild className="h-[29.5px] text-[13px] text-zinc-400">
                <Link href="/drive/projects">
                  <Plus />
                  Create a project
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SectionHeader label="Chats">
            <span className="flex items-center gap-0.5 text-[10px] font-semibold">
              ALL <ChevronDown className="size-3" />
            </span>
            <SectionAction label="New chat" />
          </SectionHeader>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="h-[60px] flex-row items-center border-t border-sidebar-border px-3">
        <Switcher mode="user" customMenuItems={accountMenuItems} triggerBadge={async () => plan} />
      </SidebarFooter>
    </Sidebar>
  )
}

function SectionHeader({ label, children }: { label: string; children: ReactNode }): ReactNode {
  return (
    <div className="flex h-6 items-center gap-2 pr-1 text-zinc-400">
      <SidebarGroupLabel className="h-auto flex-1 text-[10px] font-semibold tracking-wide text-inherit uppercase">
        {label}
      </SidebarGroupLabel>
      {children}
    </div>
  )
}

function SectionAction({ label }: { label: string }): ReactNode {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-5 items-center justify-center rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground [&>svg]:size-4"
    >
      <Plus />
    </button>
  )
}
