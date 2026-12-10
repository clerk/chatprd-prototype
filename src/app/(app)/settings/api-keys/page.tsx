import { UserProfileAPIKeysPanel } from "@clerk/nextjs/preview"
import { Lock, Sparkles } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { getPlan } from "@/lib/billing"

const baseUrl = "https://app.chatprd.ai/api/connectors/v1"

export default async function ApiKeysPage(): Promise<ReactNode> {
  const plan = await getPlan()
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      {plan.id === "pro" ? <UserProfileAPIKeysPanel showDescription /> : <Upsell />}
      <section className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <h2 className="text-[15px] leading-none font-semibold">Using the API</h2>
        <div className="grid grid-cols-2 gap-4 text-[13px]">
          <div className="flex flex-col gap-0.5">
            <span className="font-medium">API base URL</span>
            <code className="font-mono text-[12.5px] text-muted-foreground">{baseUrl}</code>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-medium">API documentation</span>
            <a href="https://www.chatprd.ai/docs/api" className="text-muted-foreground underline underline-offset-2">
              https://www.chatprd.ai/docs/api
            </a>
          </div>
        </div>
        <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-[12px] leading-5">
          {`curl ${baseUrl}/me \\\n  -H "Authorization: Bearer <your-api-key>"`}
        </pre>
      </section>
    </div>
  )
}

function Upsell(): ReactNode {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-2">
        <span className="flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium">
          <Lock className="size-3" />
          PRO
        </span>
        <h1 className="text-lg font-semibold">API Keys</h1>
        <p className="text-[13px] text-muted-foreground">
          Personal keys for agents and scripts that use the ChatPRD REST API. Keys act as you, can be
          read-only, and can be revoked at any time.
        </p>
      </div>
      <section className="flex items-center gap-3 rounded-xl border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <Sparkles className="size-4 shrink-0" />
        <div className="flex flex-1 flex-col gap-0.5">
          <h2 className="text-[13px] font-medium">API keys are included in Pro and Team plans</h2>
          <p className="text-[12.5px] text-muted-foreground">Choose a plan to create keys for your agents.</p>
        </div>
        <Button asChild size="sm" className="h-[26px] rounded-[6px] px-2.5 text-xs">
          <Link href="/settings/billing">View plans</Link>
        </Button>
      </section>
    </div>
  )
}
