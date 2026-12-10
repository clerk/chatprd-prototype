import { SidebarTrigger } from "@/components/ui/sidebar"
import { SettingsTabs } from "./settings-tabs"

export default function SettingsLayout({ children }: LayoutProps<"/settings">) {
  return (
    <>
      <header className="flex h-11 items-center gap-2 border-b px-3">
        <SidebarTrigger className="text-muted-foreground" />
        <span className="text-[13px] font-medium text-muted-foreground">Settings</span>
      </header>
      <SettingsTabs />
      <main className="px-6 pt-6 pb-10">{children}</main>
    </>
  )
}
