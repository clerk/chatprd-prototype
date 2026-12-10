import { cookies } from "next/headers"

export type Plan = { id: "free-trial"; label: "Free Trial" } | { id: "pro"; label: "Pro" }

export async function getPlan(): Promise<Plan> {
  const id = (await cookies()).get("plan")?.value
  return id === "pro" ? { id: "pro", label: "Pro" } : { id: "free-trial", label: "Free Trial" }
}
