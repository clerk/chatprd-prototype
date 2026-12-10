"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function upgrade(): Promise<never> {
  ;(await cookies()).set("plan", "pro")
  redirect("/settings/api-keys")
}

export async function downgrade(): Promise<void> {
  ;(await cookies()).delete("plan")
}
