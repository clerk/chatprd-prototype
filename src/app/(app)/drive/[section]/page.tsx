import { File, Folder, MessageSquare } from "lucide-react"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { EmptyState, PageHeader } from "../../placeholder"

const startChat = <Button size="sm" className="h-[26px] rounded-[6px] px-2.5 text-xs">Start a chat</Button>

const sections: Record<string, { title: string; body: ReactNode }> = {
  chats: {
    title: "Chats",
    body: (
      <EmptyState
        icon={MessageSquare}
        title="No chats yet"
        description="Start a conversation with ChatPRD and your chats will land here."
        action={startChat}
      />
    ),
  },
  docs: {
    title: "Documents",
    body: (
      <EmptyState
        icon={File}
        title="No documents yet"
        description="Documents you create during chats will appear here. Start a conversation and generate a doc to see it in this list."
        action={startChat}
      />
    ),
  },
  projects: {
    title: "Projects",
    body: (
      <EmptyState
        icon={Folder}
        title="No projects yet"
        description="Projects give ChatPRD a custom knowledge base and focused context for a workflow."
        action={<Button size="sm" className="h-[26px] rounded-[6px] px-2.5 text-xs">Create project</Button>}
      />
    ),
  },
}

export default async function DriveSection({ params }: PageProps<"/drive/[section]">): Promise<ReactNode> {
  const { section } = await params
  const page = sections[section]
  if (page == null) notFound()
  return (
    <>
      <PageHeader title={page.title} />
      {page.body}
    </>
  )
}
