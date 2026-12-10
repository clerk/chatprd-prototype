import type { ReactNode } from "react"
import { Placeholder } from "../../placeholder"

export default async function SettingsSection({ params }: PageProps<"/settings/[section]">): Promise<ReactNode> {
  const { section } = await params
  return <Placeholder title={section.replace("-", " ")} />
}
