import { Box } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { EmptyState, PageHeader } from "../placeholder"

export default function ProductsPage(): ReactNode {
  return (
    <>
      <PageHeader title="Products">
        <Button size="sm" className="h-[26px] rounded-[6px] px-2.5 text-xs">Add company</Button>
      </PageHeader>
      <EmptyState
        icon={Box}
        title="Scan your website"
        description="Scan your company's website to automatically discover your products and features."
        action={<Button size="sm" className="h-[26px] rounded-[6px] px-2.5 text-xs">Scan website</Button>}
      />
    </>
  )
}
