"use client"

import { useState } from "react"
import { Button } from "@/components/button"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/dropdown-menu"
import { MoreHorizontalIcon } from "@/components/icon/more-horizontal"
import { DeletePortalDialog } from "./delete-portal-button"
import { EditPortalDialog } from "../edit-portal-dialog"

interface PortalActionsProps {
  portal: {
    id: string
    created_at: string
    status: string
    title: string
    client_name: string
    context_note?: string | null
  }
  fileName?: string
  onReplace?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export function PortalActionsDropdown({ portal, fileName, onReplace }: PortalActionsProps) {
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const createdAt = new Date(portal.created_at).getTime()
  const fifteenMinutesMs = 15 * 60 * 1000
  const isWithinUndoWindow = (Date.now() - createdAt) < fifteenMinutesMs

  const isViewed = portal.status != 'sent'

  const canEditOrReplace = !isViewed
  const canRefund = !isViewed && isWithinUndoWindow

  const timeLeftMs = fifteenMinutesMs - (Date.now() - createdAt)
  const minutesLeft = Math.max(0, Math.ceil(timeLeftMs / 60000))

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          as={Button}
          variant="ghost"
          aria-label="Portal actions"
          className="flex size-8 items-center justify-center rounded-md p-0 hover:bg-zinc-200/60 hover:text-zinc-950 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-50"
        >
          <MoreHorizontalIcon className="size-4" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
            {isViewed ? (
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Client has viewed this portal. Edits and refunds are locked.
              </p>
            ) : isWithinUndoWindow ? (
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                Unviewed · Refund window expires in {minutesLeft}m
              </p>
            ) : (
              <p className="text-[11px] text-amber-600 dark:text-amber-400">
                Unviewed · 15-minute refund window expired.
              </p>
            )}
          </div>

          <DropdownMenuItem onClick={() => setEditOpen(true)} disabled={!canEditOrReplace}>
            Edit Details
            {!canEditOrReplace && <span className="ml-auto text-[10px] text-zinc-400">Locked</span>}
          </DropdownMenuItem>

          {onReplace && (
            <DropdownMenuItem onClick={onReplace} disabled={!canEditOrReplace}>
              Replace File
              {!canEditOrReplace && <span className="ml-auto text-[10px] text-zinc-400">Locked</span>}
            </DropdownMenuItem>
          )}

          <div className="h-px my-1 bg-zinc-100 dark:bg-zinc-800" />

          <DropdownMenuItem destructive onClick={() => setDeleteOpen(true)}>
            Delete Portal
            {!canRefund && <span className="ml-auto text-[10px] text-zinc-400">No refund</span>}
            {canRefund && <span className="ml-auto text-[10px] text-emerald-600 dark:text-emerald-400">Refunds credit</span>}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditPortalDialog portal={portal} fileName={fileName} open={editOpen} onOpenChange={setEditOpen} />
      <DeletePortalDialog portalId={portal.id} open={deleteOpen} onOpenChange={setDeleteOpen} />
    </>
  )
}
