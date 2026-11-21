import { CheckIcon } from "@/components/icon/check";

const freeFeatures = [
  "3 approvals per month",
  "Secure, tokenized share links",
  "Timestamped view & approval logs",
  "PDF & image file previews",
]

const starterFeatures = [
  "5 additional approvals",
  "Credits never expire across months",
  "No subscription, no recurring charge",
  "Top-up available the moment you reach the limit",
]

const growthFeatures = [
  "20 additional approvals",
  "Best value for active freelancers",
  "Credits never expire across months",
  "No subscription, no recurring charge",
  "Priority support",
]

export function PricingSection() {
  return (
    <section className="w-full border-t border-dashed border-zinc-300 dark:border-zinc-800">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        <div className="mb-12 text-center">
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            <span className="size-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
            Simple Pricing
          </p>
          <h2 className="text-2xl font-semibold tracking-tighter text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Free to start. Pay only when you need more.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="relative flex flex-col rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Free</h3>
              <span className="rounded-full border border-zinc-200 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                Always free
              </span>
            </div>
            <div className="mb-5 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold tracking-tighter tabular-nums text-zinc-950 dark:text-zinc-50">$0</span>
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">per month · 3 credits</span>
            </div>
            <ul className="flex flex-1 flex-col gap-3.5">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">No credit card required. Resets on the 1st of each month.</p>
            </div>
          </div>

          <div className="relative flex flex-col rounded-xl border border-emerald-300 bg-emerald-50/30 p-6 shadow-lg shadow-emerald-500/5 dark:border-emerald-800/60 dark:bg-emerald-900/10">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Starter</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-400">
                <span className="size-1 rounded-full bg-emerald-500" />
                Most popular
              </span>
            </div>
            <div className="mb-5 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold tracking-tighter tabular-nums text-zinc-950 dark:text-zinc-50">$12</span>
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">one-time · 5 credits</span>
            </div>
            <ul className="flex flex-1 flex-col gap-3.5">
              {starterFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-emerald-200/70 dark:border-emerald-800/40">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Purchased inside your dashboard when you need more.</p>
            </div>
          </div>

          <div className="relative flex flex-col rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Growth</h3>
              <span className="rounded-full border border-zinc-200 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                Best value
              </span>
            </div>
            <div className="mb-5 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold tracking-tighter tabular-nums text-zinc-950 dark:text-zinc-50">$29</span>
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">one-time · 20 credits</span>
            </div>
            <ul className="flex flex-1 flex-col gap-3.5">
              {growthFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Ideal for active freelancers with steady client flow.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
