"use client"

import { useSearchParams } from "next/navigation"
import { useDashboard } from "@/features/portal/components/client/dashboard-context"
import { DetailHeader, PortalDetailSkeleton, SectionsSkeleton } from "./detail"

export function PortalDetailPreview() {
  const { previewPortal } = useDashboard()
  const token = useSearchParams().get("portal")

  // Guards against a stale preview, e.g. a pasted link to a different portal.
  const portal =
    previewPortal && (token === null || previewPortal.share_token === token) ? previewPortal : null

  if (!portal) return <PortalDetailSkeleton />

  return (
    <div className="space-y-6">
      <DetailHeader portal={portal} />
      <SectionsSkeleton withBanner={portal.status === "changes_requested"} />
    </div>
  )
}
