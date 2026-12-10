"use client"

import { useAuth } from "@clerk/nextjs"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Tab = { href: string; label: string; nested?: boolean }

const tabs: Tab[] = [
  { href: "/settings/profile", label: "Profile" },
  { href: "/settings/prototypes", label: "Prototypes" },
  { href: "/settings/templates", label: "Templates" },
  { href: "/settings/integrations", label: "Integrations" },
  { href: "/settings/api-keys", label: "API Keys" },
  { href: "/settings/account", label: "Account" },
  { href: "/settings/security", label: "Security" },
  { href: "/settings/billing", label: "Billing" },
]

const teamTab: Tab = { href: "/settings/team", label: "Team", nested: true }

export function SettingsTabs({ items, className }: { items?: Tab[]; className?: string }): ReactNode {
  const pathname = usePathname()
  const { orgId } = useAuth()
  const visible = items ?? (orgId != null ? [...tabs, teamTab] : tabs)

  return (
    <nav className={cn("flex border-b px-3.5", className)}>
      {visible.map((tab) => {
        const active = pathname === tab.href || (tab.nested === true && pathname.startsWith(`${tab.href}/`))
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-10 items-center px-2.5 text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-foreground",
              active &&
                "text-foreground after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:rounded-full after:bg-foreground",
            )}
          >
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
