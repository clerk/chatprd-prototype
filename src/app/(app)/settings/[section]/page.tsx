import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { SettingsIntro } from "../../placeholder"

const sections: Record<string, { title: string; description: string }> = {
  prototypes: {
    title: "Prototype design guide",
    description: "Save your DESIGN.md to give prototypes consistent branding, colors, and styling.",
  },
  templates: {
    title: "Templates",
    description: "Reusable document scaffolding so every PRD, brief, or doc starts in your house style.",
  },
  integrations: {
    title: "Integrations",
    description: "Connect your favorite tools to enhance your ChatPRD experience.",
  },
  help: {
    title: "Get help",
    description: "Questions, bugs, or feedback? Reach the ChatPRD team.",
  },
  docs: {
    title: "Docs",
    description: "Guides for getting the most out of ChatPRD.",
  },
}

export default async function SettingsSection({ params }: PageProps<"/settings/[section]">): Promise<ReactNode> {
  const { section } = await params
  const page = sections[section]
  if (page == null) notFound()
  return <SettingsIntro title={page.title} description={page.description} />
}
