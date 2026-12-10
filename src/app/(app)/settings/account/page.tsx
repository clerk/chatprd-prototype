import { UserProfileProfilePanel } from "@clerk/nextjs/preview"
import type { ReactNode } from "react"

/** Clerk's account panel under ChatPRD's settings tabs, without UserProfile's own nav. */
export default function AccountPage(): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <UserProfileProfilePanel />
    </div>
  )
}
