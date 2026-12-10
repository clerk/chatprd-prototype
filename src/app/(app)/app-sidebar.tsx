"use client"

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
  SidebarGroupAction,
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

// Rows of ChatPRD's account menu. "settings" is Clerk's built-in row; reusing its id puts Profile in its place.
// help and docs point at placeholder pages until we know ChatPRD's real URLs.
const accountMenuItems = [
  { id: "settings", label: "Profile", icon: <User className="size-4" />, href: "/settings/profile" },
  { id: "templates", label: "Templates", icon: <ScanText className="size-4" />, href: "/settings/templates" },
  { id: "integrations", label: "Integrations", icon: <Combine className="size-4" />, href: "/settings/integrations" },
  { id: "billing", label: "Billing", icon: <CreditCard className="size-4" />, href: "/settings/billing" },
  { id: "team", label: "Team", icon: <Users className="size-4" />, href: "/settings/team" },
  { id: "help", label: "Get help", icon: <CircleHelp className="size-4" />, href: "/settings/help" },
  { id: "docs", label: "Docs", icon: <BookOpen className="size-4" />, href: "/settings/docs" },
]

// Prototype stand-in: every account is on a free trial. A real version would read the plan from Clerk Billing.
async function planBadge(): Promise<{ id: string; label: string }> {
  return { id: "free-trial", label: "Free Trial" }
}

/** App sidebar: logo, main nav, projects, chats, account and org switcher footer. */
export function AppSidebar(): ReactNode {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="gap-2 p-2">
        <div className="flex h-7 items-center justify-between pl-1">
          {/* Placeholder mark, not ChatPRD's logo */}
          <div className="size-[22px] rounded-md bg-gradient-to-br from-orange-400 via-pink-500 to-purple-500" />
          <div className="flex items-center gap-2 text-muted-foreground">
            <Search className="size-4" />
            <MessageSquarePlus className="size-4" />
          </div>
        </div>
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
          <SectionLabel>Projects</SectionLabel>
          <SidebarGroupAction aria-label="New project" className="text-zinc-400">
            <Plus />
          </SidebarGroupAction>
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
          <SectionLabel>Chats</SectionLabel>
          <span className="absolute top-3.5 right-9 flex items-center gap-0.5 text-[10px] font-semibold text-zinc-400">
            ALL <ChevronDown className="size-3" />
          </span>
          <SidebarGroupAction aria-label="New chat" className="text-zinc-400">
            <Plus />
          </SidebarGroupAction>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="h-[60px] flex-row items-center border-t border-sidebar-border px-3">
        {/* One menu for accounts and organizations. */}
        <Switcher customMenuItems={accountMenuItems} triggerBadge={planBadge} />
      </SidebarFooter>
    </Sidebar>
  )
}

function SectionLabel({ children }: { children: ReactNode }): ReactNode {
  return (
    <SidebarGroupLabel className="h-6 text-[10px] font-semibold tracking-wide text-zinc-400 uppercase">
      {children}
    </SidebarGroupLabel>
  )
}
