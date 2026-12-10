import { UserProfileProfilePanel } from "@clerk/nextjs/preview"
import type { ReactNode } from "react"

export default function AccountPage(): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <UserProfileProfilePanel />
    </div>
  )
}
