import type { ReactNode } from "react"
import { Placeholder } from "../../placeholder"

export default async function DriveSection({ params }: PageProps<"/drive/[section]">): Promise<ReactNode> {
  const { section } = await params
  return <Placeholder title={section} />
}
