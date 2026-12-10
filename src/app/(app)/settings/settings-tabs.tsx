"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

const tabs = [
  { href: "/settings/profile", label: "Profile" },
  { href: "/settings/prototypes", label: "Prototypes" },
  { href: "/settings/templates", label: "Templates" },
  { href: "/settings/integrations", label: "Integrations" },
  { href: "/settings/api-keys", label: "API Keys" },
  { href: "/settings/account", label: "Account" },
  { href: "/settings/security", label: "Security" },
  { href: "/settings/billing", label: "Billing" },
]

/** Underlined route tabs under the settings header. */
export function SettingsTabs(): ReactNode {
  const pathname = usePathname()

  return (
    <nav className="flex border-b px-3.5">
      {tabs.map((tab) => {
        const active = pathname === tab.href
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
