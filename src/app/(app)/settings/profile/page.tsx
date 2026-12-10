import { OrganizationSwitcher } from "@clerk/nextjs/preview"
import { Sparkles } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const roles = [
  "Product Manager",
  "Founder",
  "Designer",
  "Software Engineer",
  "Engineering Manager",
  "Other",
]

export default function ProfilePage(): ReactNode {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-lg font-semibold">Profile</h1>
      <p className="mt-0.5 text-[13px] text-muted-foreground">
        Personalize your experience with ChatPRD. Anything you set here is used to tailor
        responses and suggestions.
      </p>

      <Tabs defaultValue="basic" className="mt-6 gap-5">
        <TabsList className="h-auto rounded-md bg-[rgb(244,242,245)] p-[3px]">
          <TabsTrigger value="basic" className={segment}>
            Basic info
          </TabsTrigger>
          <TabsTrigger value="preferences" className={segment}>
            Preferences
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="flex flex-col gap-4">
          <Card title="Identity" description="How you appear in the app and to teammates.">
            <Field label="Organization" className="items-start">
              <OrganizationSwitcher />
            </Field>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              <Field label="First name" id="first-name">
                <Input id="first-name" defaultValue="Carp" className={input} />
              </Field>
              <Field label="Last name" id="last-name">
                <Input id="last-name" defaultValue="Carpenter" className={input} />
              </Field>
              <Field label="Company" id="company">
                <Input id="company" defaultValue="Clerk" className={input} />
              </Field>
              <Field label="Company website" id="website">
                <Input id="website" defaultValue="https://clerk.com/" className={input} />
              </Field>
              <Field label="Role" id="role" className="col-span-2">
                <Select defaultValue="Software Engineer">
                  <SelectTrigger id="role" className="h-8 w-80 text-[13px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </Card>

          <Card title="About you" description="A short bio helps the AI tailor responses to your work.">
            <div className="-mb-3 flex items-center justify-between">
              <Label htmlFor="bio" className={label}>
                Bio
              </Label>
              <Button variant="outline" size="sm" className="h-[26px] px-2.5 text-xs">
                <Sparkles className="size-3.5" />
                Generate
              </Button>
            </div>
            <Textarea id="bio" defaultValue="UI" maxLength={10_000} className="h-[140px] px-3 py-2.5 text-[13px]" />
            <div className="-mt-3 flex justify-between text-[13px] text-muted-foreground">
              <span>Add detail about what you build and who it&apos;s for.</span>
              <span className="font-mono text-[11px]">2 / 10,000</span>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="preferences">
          <Card title="Preferences" description="Not built yet.">
            <span />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

const segment =
  "h-auto rounded px-3 py-[5px] text-[12.5px] font-medium text-muted-foreground data-[state=active]:text-foreground data-[state=active]:shadow-xs"
const input = "h-[34px] px-3 text-[13px]"
const label = "text-xs font-medium text-zinc-700"

function Card({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}): ReactNode {
  return (
    <section className="flex flex-col gap-5 rounded-xl border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div>
        <h2 className="text-[15px] leading-none font-semibold">{title}</h2>
        <p className="mt-1 text-[12.5px] text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

function Field({
  label: text,
  id,
  className,
  children,
}: {
  label: string
  /** Links the label to its input. Leave out for fields that aren't a single input. */
  id?: string
  className?: string
  children: ReactNode
}): ReactNode {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id} className={label}>
        {text}
      </Label>
      {children}
    </div>
  )
}
