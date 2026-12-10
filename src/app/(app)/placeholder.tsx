import type { ReactNode } from "react"

/** Stand-in for routes the prototype hasn't built yet. */
export function Placeholder({ title }: { title: string }): ReactNode {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="text-lg font-semibold capitalize">{title}</h1>
      <p className="mt-0.5 text-[13px] text-muted-foreground">Not built in the prototype yet.</p>
    </div>
  )
}
