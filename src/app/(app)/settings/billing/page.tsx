import { Check } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { getPlan } from "@/lib/billing"
import { cn } from "@/lib/utils"
import { downgrade, upgrade } from "./actions"

export default async function BillingPage(): Promise<ReactNode> {
  const plan = await getPlan()
  const pro = plan.id === "pro"
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold">Plans and billing</h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Manage your ChatPRD subscription, payment method, and invoices.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <PlanCard
          title="Free plan"
          current={!pro}
          description="Your current plan. No subscription required."
          heading="What's included"
          features={["3 chats total", "Basic AI model", "Doc generation", "Basic templates"]}
        >
          {pro && (
            <form action={downgrade}>
              <Button variant="outline" size="sm" className="h-8 w-full rounded-[6px] text-[13px]">
                Switch to Free
              </Button>
            </form>
          )}
        </PlanCard>
        <PlanCard
          title="Pro"
          current={pro}
          highlight
          description="Keep creating, with premium models and more room for your work."
          heading="Included with Pro"
          features={["Unlimited chats", "Premium AI models", "MCP connectors", "API keys"]}
        >
          <div className="flex flex-col gap-1">
            <p className="text-[15px] font-semibold">
              $19 <span className="text-[13px] font-normal text-muted-foreground">/ month</span>
            </p>
            <p className="text-[12.5px] text-muted-foreground">Monthly billing. Annual plans also available.</p>
          </div>
          {!pro && (
            <form action={upgrade}>
              <Button size="sm" className="h-8 w-full rounded-[6px] bg-[rgb(194,69,159)] text-[13px] hover:bg-[rgb(174,59,142)]">
                Upgrade to Pro
              </Button>
            </form>
          )}
        </PlanCard>
      </div>
    </div>
  )
}

function PlanCard({
  title,
  current,
  highlight = false,
  description,
  heading,
  features,
  children,
}: {
  title: string
  current: boolean
  highlight?: boolean
  description: string
  heading: string
  features: string[]
  children?: ReactNode
}): ReactNode {
  return (
    <section
      className={cn(
        "flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
        highlight && "border-[rgb(194,69,159)]",
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h2 className="text-[15px] font-semibold">{title}</h2>
          {current && (
            <span className="rounded-full border px-2 py-0.5 text-[11px] font-medium">Current plan</span>
          )}
        </div>
        <p className="text-[12.5px] text-muted-foreground">{description}</p>
      </div>
      {children}
      <div className="flex flex-col gap-2">
        <h3 className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{heading}</h3>
        <ul className="flex flex-col gap-1.5 text-[13px]">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <Check className="size-3.5 text-muted-foreground" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
