import { UserProfileSecurityPanel } from "@clerk/nextjs/preview"
import type { ReactNode } from "react"

export default function SecurityPage(): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <UserProfileSecurityPanel />
    </div>
  )
}
