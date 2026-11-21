"use client"

import { createContext, useContext, useMemo, useState, ReactNode } from "react"
import type { Portal } from "@/features/portal/portal.types"

interface DashboardContext {
  optimisticId: string | null
  setOptimisticId: (id: string | null) => void
  previewPortal: Portal | null
  setPreviewPortal: (portal: Portal | null) => void
}

const dashboardContext = createContext<DashboardContext | null>(null)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [optimisticId, setOptimisticId] = useState<string | null>(null)
  const [previewPortal, setPreviewPortal] = useState<Portal | null>(null)

  const value = useMemo(
    () => ({ optimisticId, setOptimisticId, previewPortal, setPreviewPortal }),
    [optimisticId, previewPortal]
  )

  return (
    <dashboardContext.Provider value={value}>
      {children}
    </dashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(dashboardContext)
  if (!context) throw new Error("useDashboard must be used within DashboardProvider")
  return context
}
