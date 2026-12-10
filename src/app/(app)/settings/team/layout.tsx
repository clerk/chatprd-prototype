import { auth } from "@clerk/nextjs/server"
import type { ReactNode } from "react"
import { SettingsTabs } from "../settings-tabs"

const teamTabs = [
  { href: "/settings/team", label: "General" },
  { href: "/settings/team/members", label: "Members" },
]

export default async function TeamLayout({ children }: LayoutProps<"/settings/team">): Promise<ReactNode> {
  const { orgId } = await auth()

  if (orgId == null) {
    return children
  }

  return (
    <div className="mx-auto max-w-3xl">
      <SettingsTabs items={teamTabs} className="-mx-2.5 mb-6 px-0" />
      {children}
    </div>
  )
}
