"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Portal, Status } from "@/features/portal/portal.types"
import { PortalList } from "@/features/portal/components/portal-list"
import { ActivitySidebar } from "./activity-sidebar"
import { PortalStats } from "@/features/portal/components/portal-stats"
import { useDashboardRouting } from "@/features/portal/hooks/useDashboardRouting"
import { CloseIcon } from "@/components/icon/close"
import { Button } from "@/components/button"

interface Props {
  portals: Portal[]
  status: Status | null
  events: any[]
  checkoutSuccess?: boolean
}

export function DashboardView({ portals, status, events, checkoutSuccess }: Props) {
  const { handleSelectStatus, handleOpenPortal } = useDashboardRouting()
  const router = useRouter()

  const [isExpanded, setIsExpanded] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"priority" | "recent">("recent")
  const [showSuccessBanner, setShowSuccessBanner] = useState(checkoutSuccess)

  const handleResetFilters = () => {
    setSearchQuery("")
    handleSelectStatus(null)
  }

  useEffect(() => {
    if (checkoutSuccess) {
      router.refresh()
      router.replace("/dashboard")
    }
  }, [checkoutSuccess, router])

  return (
    <div className="flex flex-col gap-4 flex-1 min-h-0">
      {showSuccessBanner && <CheckoutSuccessBanner onClose={() => setShowSuccessBanner(false)} />}

      <div className="shrink-0">
        <PortalStats
          portals={portals}
          activeStatus={status}
          onSelectStatus={handleSelectStatus}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>

      <div className="flex flex-col lg:flex-row items-stretch gap-5 flex-1 min-h-0 lg:min-h-[540px]">
        <div className="flex-1 min-w-0 min-h-[380px] lg:h-full">
          <PortalList
            portals={portals}
            activeStatus={status}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onResetFilters={handleResetFilters}
          />
        </div>

        <ActivitySidebar
          events={events}
          portals={portals}
          isExpanded={isExpanded}
          onToggle={() => setIsExpanded(!isExpanded)}
          onSelectPortalByToken={handleOpenPortal}
          onFilterAttention={() => handleSelectStatus("changes_requested")}
        />
      </div>
    </div>
  )
}


function CheckoutSuccessBanner({ onClose }: { onClose: () => void }) {
  return (
    <div className="relative rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 pr-10 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300 animate-in fade-in slide-in-from-top-2 duration-300">
      <Button
        variant="ghost"
        onClick={onClose}
        className="w-auto absolute right-2 top-2 rounded-md p-1 text-emerald-500 hover:bg-emerald-100 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 dark:text-emerald-400 dark:hover:bg-emerald-800/50 dark:hover:text-emerald-200 transition-colors"
        aria-label="Close banner"
      >
        <CloseIcon />
      </Button>

      <p className="font-semibold">Credits added successfully!</p>
      <p className="text-emerald-700 dark:text-emerald-400">
        Your approval balance has been updated. You can now create new portals.
      </p>
    </div>
  )
}
