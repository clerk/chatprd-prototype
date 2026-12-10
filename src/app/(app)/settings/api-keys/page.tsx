import { UserProfileAPIKeysPanel } from "@clerk/nextjs/preview"
import type { ReactNode } from "react"

/** Clerk's API keys panel. It renders nothing when the instance has user API keys turned off. */
export default function ApiKeysPage(): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <UserProfileAPIKeysPanel />
    </div>
  )
}
