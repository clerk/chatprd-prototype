import { auth } from "@clerk/nextjs/server"
import { OrganizationProfileMembersPanel } from "@clerk/nextjs/preview"
import { redirect } from "next/navigation"
import type { ReactNode } from "react"

export default async function TeamMembersPage(): Promise<ReactNode> {
  const { orgId } = await auth()

  if (orgId == null) {
    redirect("/settings/team")
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-12">
      <OrganizationProfileMembersPanel />
    </div>
  )
}
