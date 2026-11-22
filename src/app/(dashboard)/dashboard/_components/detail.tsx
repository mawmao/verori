import type { ReactNode } from "react"
import { FileEntry } from "@/components/file-entry"
import { CalendarIcon } from "@/components/icon/calendar"
import { UserIcon } from "@/components/icon/user"
import { StatusBadge } from "@/features/portal"
import { ActivityLog } from "@/features/portal/components/activity-log"
import { CopyLinkButton } from "@/features/portal/components/client/copy-link-button"
import { DownloadReceiptButton } from "@/features/portal/components/client/download-receipt-button"
import { PortalActionsDropdown } from "@/features/portal/components/client/portal-actions-dropdown"
import { getPortalEvents, getPortalFile, getPortalMetadata } from "@/features/portal/dal"
import { Portal, Status } from "@/features/portal/portal.types"
import { timeAgo } from "@/lib/date"
import { buildReceiptData } from "@/features/portal/utils/receipt"
import { verifySession } from "@/lib/dal"

interface SearchParams {
  status?: Status
  portal?: string
}


export async function PortalDetailData({ searchParams }: { searchParams: Promise<SearchParams> }) {

  const { user } = await verifySession()

  const { portal: shareToken } = await searchParams
  if (!shareToken) return <PortalDetailSkeleton />

  const portal = await getPortalMetadata(shareToken)
  if (!portal) return null


  const [events, fileData] = await Promise.all([
    getPortalEvents(portal.id),
    getPortalFile(portal.id),
  ])

  const latestFeedback = portal.status === "changes_requested"
    ? [...events].reverse().find((e) => e.type === "changes_requested" && e.metadata?.reason)
    : null

  const receipt = fileData ? await buildReceiptData(portal, fileData, events, user) : null



  return (
    <div className="space-y-6">
      <DetailHeader portal={portal} fileName={fileData?.name} receipt={receipt} />

      <div className="space-y-6 animate-reveal motion-reduce:animate-none">
        {latestFeedback && <ChangeRequestBanner event={latestFeedback} />}

        <Section title="Context Note">
          <div className="p-4 verori-border rounded-lg bg-white dark:bg-zinc-900/40">
            {portal.context_note ? (
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                {portal.context_note}
              </p>
            ) : (
              <p className="text-sm text-zinc-400 dark:text-zinc-500">No context note provided.</p>
            )}
          </div>
        </Section>

        <Section title="File">
          <FileEntry file={fileData} signedUrl={fileData?.signedUrl} className="rounded-lg" />
        </Section>

        <Section title="Activity">
          <ActivityLog events={events} />
        </Section>
      </div>
    </div>
  )
}


function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2.5">
      <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{title}</h2>
      {children}
    </section>
  )
}


function ChangeRequestBanner({ event }: { event: any }) {
  const date = new Date(event.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })

  return (
    <div className="rounded-lg border border-blue-200/80 bg-blue-50/50 dark:border-blue-900/50 dark:bg-blue-950/20 px-4 py-3.5 space-y-1">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
          Client Feedback
        </span>
        <span className="text-[11px] font-mono tabular-nums text-blue-600/80 dark:text-blue-400/80">
          {date}
        </span>
      </div>
      <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
        {event.metadata?.reason}
      </p>
    </div>
  )
}


function MetaDot() {
  return (
    <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
      ·
    </span>
  )
}

export function DetailHeader({
  portal,
  fileName,
  receipt,
}: {
  portal: Portal
  fileName?: string
  receipt: ReturnType<typeof buildReceiptData> | null
}) {
  return (
    <header className="space-y-4 border-b border-dashed border-zinc-300 pb-6 dark:border-zinc-800">
      <div className="space-y-2">
        <h1 className="pr-12 pointer-fine:pr-44 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 wrap-break-word">
          {portal.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
          <StatusBadge status={portal.status} noBorder />
          <MetaDot />
          <span className="inline-flex items-center gap-1.5">
            <UserIcon className="size-3.5 text-zinc-400" />
            {portal.client_name}
          </span>
          <MetaDot />
          <span className="inline-flex items-center gap-1.5">
            <CalendarIcon className="size-3.5 text-zinc-400" />
            {new Date(portal.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <MetaDot />
          <span
            className="font-mono tabular-nums text-zinc-400 dark:text-zinc-500"
            title="Last activity"
          >
            {timeAgo(portal.last_activity_at)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <CopyLinkButton token={portal.share_token} className="min-w-0 flex-1" />
        {receipt && <DownloadReceiptButton receipt={receipt} />}
        <PortalActionsDropdown portal={portal} fileName={fileName} />
      </div>
    </header>
  )
}


function HeaderSkeleton() {
  return (
    <div className="animate-pulse space-y-4 border-b border-dashed border-zinc-300 pb-6 dark:border-zinc-800">
      <div className="space-y-2">
        <div className="h-7 w-64 max-w-full bg-skeleton rounded-md" />
        <div className="h-4 w-80 max-w-full bg-skeleton rounded-md" />
      </div>
      <div className="flex items-center gap-2">
        <div className="h-[38px] min-w-0 flex-1 bg-skeleton rounded-sm" />
        <div className="size-8 shrink-0 bg-skeleton rounded-md" />
      </div>
    </div>
  )
}

export function SectionsSkeleton({ withBanner = false }: { withBanner?: boolean }) {
  return (
    <div className="space-y-6">
      {withBanner && <div className="h-[84px] w-full animate-pulse bg-skeleton rounded-lg" />}

      <div className="space-y-2.5 animate-pulse">
        <div className="h-4 w-24 bg-skeleton rounded-md" />
        <div className="h-[66px] w-full bg-skeleton rounded-lg" />
      </div>

      <div className="space-y-2.5 animate-pulse">
        <div className="h-4 w-12 bg-skeleton rounded-md" />
        <div className="h-[58px] w-full bg-skeleton rounded-lg" />
      </div>

      <div className="space-y-2.5 animate-pulse">
        <div className="h-4 w-16 bg-skeleton rounded-md" />
        <div className="h-[120px] w-full bg-skeleton rounded-lg" />
      </div>
    </div>
  )
}

export function PortalDetailSkeleton() {
  return (
    <div className="space-y-6">
      <HeaderSkeleton />
      <SectionsSkeleton />
    </div>
  )
}
