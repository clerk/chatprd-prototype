import type { ReactNode } from "react"
import { Placeholder } from "../../placeholder"

// Covers /drive/chats, /drive/docs, /drive/projects.
export default async function DriveSection({ params }: PageProps<"/drive/[section]">): Promise<ReactNode> {
  const { section } = await params
  return <Placeholder title={section} />
}
