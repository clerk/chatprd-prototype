import { auth } from "@clerk/nextjs/server"
import {
  CreateOrganization,
  OrganizationProfileGeneralPanel,
  OrganizationProfileMembersPanel,
} from "@clerk/nextjs/preview"
import type { ReactNode } from "react"

/**
 * ChatPRD's Team page: the active organization's settings, or a create form when the
 * personal account is active, like ChatPRD shows.
 */
export default async function TeamPage(): Promise<ReactNode> {
  const { orgId } = await auth()

  if (orgId == null) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold">Team</h1>
          <p className="text-muted-foreground">Create an organization to collaborate on ChatPRD with your teammates.</p>
        </div>
        <CreateOrganization afterCreateOrganizationUrl="/settings/team" />
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-12">
      <OrganizationProfileGeneralPanel />
      <OrganizationProfileMembersPanel />
    </div>
  )
}
