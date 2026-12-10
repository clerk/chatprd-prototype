import { UserProfileAPIKeysPanel } from "@clerk/nextjs/preview"
import type { ReactNode } from "react"

export default function ApiKeysPage(): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <UserProfileAPIKeysPanel />
    </div>
  )
}
