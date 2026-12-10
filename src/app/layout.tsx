import { TooltipProvider } from "@/components/ui/tooltip"
import { ClerkProvider } from "@clerk/nextjs"
import { UIProvider } from "@clerk/nextjs/preview"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const mono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ChatPRD prototype",
  description: "Throwaway prototype for Clerk UI components",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${mono.variable} h-full antialiased`}>
        <body className="min-h-full text-sm">
          <UIProvider
            profile={{
              userProfileUrl: "/settings/account",
              organizationProfileUrl: "/settings/team",
            }}
          >
            {/* Contains app z-indexes so Clerk popups portaled to <body> stack above them. */}
            <div className="isolate min-h-full">
              <TooltipProvider>{children}</TooltipProvider>
            </div>
          </UIProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
