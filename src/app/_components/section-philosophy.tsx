import { CheckIcon } from "@/components/icon/check"
import { CloseIcon } from "@/components/icon/close"

const principles = [
  {
    title: "Zero Maintenance",
    description: "No project-management workspace to learn. No client portals to maintain.",
    type: "negative",
  },
  {
    title: "True Pay-As-You-Go",
    description: "No subscriptions. No recurring fees. Pay only when you need more receipts.",
    type: "positive",
  },
  {
    title: "Frictionless Delivery",
    description: "One secure, tokenized link per specific deliverable. Sent via your own email or Slack.",
    type: "positive",
  },
  {
    title: "Tamper-Evident Record",
    description: "A clear, immutable log of what was shared, when it was accessed, and explicit client approval.",
    type: "positive",
  },
  {
    title: "Invoice-Ready Proof",
    description: "A downloadable PDF receipt with a verification URL to attach directly to your invoice.",
    type: "positive",
  },
  {
    title: "Total Client Control",
    description: "We never email your clients on your behalf. Your brand, your relationship, your rules.",
    type: "positive",
  },
]

export function PhilosophySection() {
  return (
    <section className="w-full border-t border-dashed border-zinc-300 dark:border-zinc-800">
      <div className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-20">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            <span className="size-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
            Our philosophy
          </p>
          <h2 className="text-3xl font-semibold tracking-tighter text-zinc-950 sm:text-4xl dark:text-zinc-50">
            What we left out on purpose.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
            Verori is a delivery receipt, not a project management workspace. One link per deliverable, timestamped approval logs, and a clear record to keep with your invoice.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">What it is not</p>
            <ul className="flex flex-col gap-3">
              {[
                "No project-management workspaces",
                "No client portals to maintain",
                "No forced monthly subscriptions",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                  <CloseIcon className="mt-0.5 size-4 shrink-0 text-zinc-300 dark:text-zinc-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">What it is</p>
            <ul className="flex flex-col gap-3">
              {[
                "One secure link per deliverable",
                "Tamper-evident access and approval logs",
                "Downloadable receipt for your invoice",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-zinc-950 dark:text-zinc-50">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
