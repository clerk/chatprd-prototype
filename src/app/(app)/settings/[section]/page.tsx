import type { ReactNode } from "react"
import { Placeholder } from "../../placeholder"

// Routes ChatPRD has under /settings. Build one by adding its own folder; static routes win over this.
export default async function SettingsSection({ params }: PageProps<"/settings/[section]">): Promise<ReactNode> {
  const { section } = await params
  return <Placeholder title={section.replace("-", " ")} />
}
