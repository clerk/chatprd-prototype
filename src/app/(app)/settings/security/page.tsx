import { UserProfileSecurityPanel } from "@clerk/nextjs/preview"
import type { ReactNode } from "react"

/** Clerk's security panel: password, passkeys, 2-step verification, active devices. */
export default function SecurityPage(): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <UserProfileSecurityPanel />
    </div>
  )
}
