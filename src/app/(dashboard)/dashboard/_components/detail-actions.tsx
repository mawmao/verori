"use client"

import { useState } from "react"
import type { Portal } from "@/features/portal/portal.types"
import { DeletePortalDialog } from "@/features/portal/components/client/delete-portal-button"
import { PortalActionsDropdown } from "@/features/portal/components/client/portal-actions-dropdown"
import { useDashboard } from "@/features/portal/components/client/dashboard-context"

export function PortalDetailActions({ portal }: { portal: Portal }) {
  const { editPortal, replacePortal } = useDashboard()
  const [deleteOpen, setDeleteOpen] = useState(false)

  return (
    <>
      <PortalActionsDropdown
        portal={portal}
        onEdit={() => editPortal(portal)}
        onReplace={() => replacePortal(portal)}
        onDelete={() => setDeleteOpen(true)}
      />
      <DeletePortalDialog portalId={portal.id} open={deleteOpen} onOpenChange={setDeleteOpen} />
    </>
  )
}
