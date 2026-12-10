import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function PageHeader({ title, children }: { title: string; children?: ReactNode }): ReactNode {
  return (
    <header className="flex h-11 items-center gap-2 border-b px-3">
      <SidebarTrigger className="text-muted-foreground" />
      <span className="flex-1 text-[13px] font-medium text-muted-foreground">{title}</span>
      {children}
    </header>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
}): ReactNode {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-1 p-6 text-center">
      <Icon className="mb-2 size-6 text-muted-foreground" strokeWidth={1.5} />
      <h2 className="text-[13px] font-semibold">{title}</h2>
      <p className="max-w-80 text-[12.5px] text-muted-foreground">{description}</p>
      {action != null && <div className="mt-3">{action}</div>}
    </div>
  )
}

export function SettingsIntro({ title, description }: { title: string; description: string }): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-lg font-semibold">{title}</h1>
      <p className="mt-0.5 text-[13px] text-muted-foreground">{description}</p>
    </div>
  )
}
