"use client"

import { useState } from "react"
import { Button } from "@/components/button"
import { DialogContent, DialogClose } from "@/components/dialog"
import { CloseIcon } from "@/components/icon/close"
import { CheckIcon } from "@/components/icon/check"
import { cn } from "@/components/util"

interface TopUpDialogContentProps {
  onOpenChange: (open: boolean) => void
  paymentLinks: {
    starter: string
    growth: string
  }
}

const packs = [
  {
    id: "starter" as const,
    name: "Starter",
    credits: 5,
    price: 12,
    perApproval: 2.40,
    badge: null,
  },
  {
    id: "growth" as const,
    name: "Growth",
    credits: 20,
    price: 29,
    perApproval: 1.45,
    badge: "Best value",
  },
]

const packFeatures = [
  "Credits never expire across months",
  "Full timestamped view & approval logs",
  "One-time checkout with zero recurring fees",
]

export function TopUpDialogContent({ onOpenChange, paymentLinks }: TopUpDialogContentProps) {
  const [selectedPack, setSelectedPack] = useState<(typeof packs)[number]["id"]>("starter")

  const nextReset = (() => {
    const now = new Date()
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
    return nextMonth.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  })()

  const activePack = packs.find((p) => p.id === selectedPack)!
  const activeLink = paymentLinks[selectedPack]

  return (
    <DialogContent blur={false} className="sm:max-w-[440px] p-0 overflow-hidden bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl shadow-zinc-950/10 dark:shadow-black/60">
      <div className="relative isolate overflow-hidden px-6 pt-6 pb-5 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
              <span>Monthly quota</span>
              <span aria-hidden="true" className="mx-1.5 text-zinc-300 dark:text-zinc-700">·</span>
              <span className="text-zinc-950 dark:text-zinc-200">3 / 3 used</span>
            </p>

            <h2 className="text-xl font-semibold tracking-tighter text-zinc-950 dark:text-zinc-50 text-balance">
              Monthly limit reached
            </h2>
          </div>

          <DialogClose
            aria-label="Close modal"
            className="flex size-9 shrink-0 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <CloseIcon className="size-4" />
          </DialogClose>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          You&apos;ve used your 3 free approvals this month. Top up to keep shipping deliverables without waiting for the reset.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-zinc-50 px-6 py-3 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1" aria-hidden="true">
            {[0, 1, 2].map((idx) => (
              <span key={idx} className="h-1.5 w-4 rounded-[1px] bg-zinc-950 dark:bg-zinc-100" />
            ))}
          </div>
          <span className="font-mono text-[11px] tabular-nums text-zinc-600 dark:text-zinc-400">
            Free quota full
          </span>
        </div>

        <div className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
          <span>Resets</span>
          <span className="inline-flex items-center rounded border border-zinc-300 bg-zinc-100 px-1.5 py-0.5 font-medium text-[10px] text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
            {nextReset}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-col gap-3">
          {packs.map((pack) => {
            const isSelected = selectedPack === pack.id
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => setSelectedPack(pack.id)}
                className={cn(
                  "relative flex flex-col rounded-lg border p-4 text-left transition-all",
                  isSelected
                    ? "border-emerald-500 bg-emerald-50/30 ring-1 ring-emerald-500 dark:bg-emerald-900/10 dark:ring-emerald-500/50"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-700"
                )}
              >
                <div className="flex items-start justify-between gap-4 w-full">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {pack.name}
                      </h3>
                      {pack.badge && (
                        <span className="inline-flex items-center rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
                          {pack.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
                      ${pack.perApproval.toFixed(2)} / approval
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right shrink-0">
                      <span className="font-mono text-xl font-semibold tracking-tighter tabular-nums text-zinc-950 dark:text-zinc-50">
                        ${pack.price}
                      </span>
                      <span className="block font-mono text-[9px] font-medium text-zinc-500 dark:text-zinc-400">
                        {pack.credits} credits
                      </span>
                    </div>
                    {isSelected ? (
                      <div className="flex size-4 items-center justify-center rounded-full bg-emerald-500 text-white dark:bg-emerald-500">
                        <CheckIcon className="size-2.5" />
                      </div>
                    ) : (
                      <div className="flex size-4 items-center justify-center rounded-full border border-zinc-500 text-white dark:border-zinc-500" />
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <ul className="flex flex-col gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          {packFeatures.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
              <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2.5 pt-1">
          <Button
            className="h-10 w-full whitespace-nowrap shrink-0 text-sm font-medium bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            onClick={() => {
              window.location.href = activeLink
            }}
          >
            Purchase {activePack.name} ({activePack.credits} credits) — ${activePack.price}.00
          </Button>

          <DialogClose
            as={Button}
            variant="ghost"
            className="h-9 w-full whitespace-nowrap shrink-0 text-xs text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Wait until {nextReset} reset
          </DialogClose>

          <p className="pt-1 text-center font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
            <span>Instant delivery</span>
            <span aria-hidden="true" className="mx-1.5 text-zinc-300 dark:text-zinc-700">·</span>
            <span>No subscription</span>
          </p>
        </div>
      </div>
    </DialogContent>
  )
}

