import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { getPlan } from "@/lib/billing"
import { AppSidebar } from "./app-sidebar"

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const plan = await getPlan()
  return (
    <SidebarProvider>
      <AppSidebar plan={plan} />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  )
}
