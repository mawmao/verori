import { FileEntry } from "@/components/file-entry"
import { CheckIcon } from "@/components/icon/check"
import { DownloadIcon } from "@/components/icon/download"
import { CopyLinkButton } from "@/features/portal/components/client/copy-link-button"
import { TimelineItem } from "@/features/portal/components/timeline-item"

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full border-t border-dashed border-zinc-300 dark:border-zinc-800 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-24">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
            How it works
          </p>
          <h2 className="text-3xl font-semibold tracking-tighter text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
            <span className="font-mono text-emerald-600 dark:text-emerald-400">Four</span> steps.{" "}
            <span className="font-mono text-emerald-600 dark:text-emerald-400">Zero</span> friction.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
            Upload your deliverable. Paste the secure link in email or Slack. Keep the timestamped approval record with your invoice.
          </p>
        </div>

        <div className="relative space-y-12 sm:space-y-16">
          {/* Continuous vertical timeline rail */}
          <span
            aria-hidden="true"
            className="absolute left-[15px] top-8 bottom-8 w-px border-l border-dashed border-zinc-300 dark:border-zinc-700"
          />

          {/* Step 01 */}
          <div className="relative grid grid-cols-1 gap-6 pl-12 md:grid-cols-12 md:items-center md:gap-10">
            <div className="absolute left-0 top-0.5 flex size-8 items-center justify-center rounded-full bg-zinc-950 text-white ring-4 ring-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:ring-zinc-950">
              <span className="font-mono text-[10px] font-bold tabular-nums">01</span>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Create a link
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                Upload your deliverable and add a short context note. Verori generates a unique, tokenized share link in seconds.
              </p>
            </div>

            <div className="md:col-span-7 rounded-xl border border-dashed border-zinc-300 bg-white p-5 shadow-sm shadow-zinc-200/40 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
              <FileEntry
                file={{ name: "Q3-SEO-Audit.pdf", size: 2516582, mime_type: "application/pdf" }}
                signedUrl="#how-it-works"
              />
              <div className="mt-4 border-t border-dashed border-zinc-200 pt-3.5 dark:border-zinc-800">
                <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Context note
                </p>
                <p className="mt-1 text-xs italic leading-relaxed text-zinc-700 dark:text-zinc-300">
                  &ldquo;Final audit for sign-off. Approval unblocks implementation.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Step 02 */}
          <div className="relative grid grid-cols-1 gap-6 pl-12 md:grid-cols-12 md:items-center md:gap-10">
            <div className="absolute left-0 top-0.5 flex size-8 items-center justify-center rounded-full bg-zinc-950 text-white ring-4 ring-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:ring-zinc-950">
              <span className="font-mono text-[10px] font-bold tabular-nums">02</span>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Send it anywhere
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                Paste the link into your existing email or Slack thread. Your client opens and reviews immediately—zero login or account required.
              </p>
            </div>

            <div className="md:col-span-7 rounded-xl border border-dashed border-zinc-300 bg-white p-5 shadow-sm shadow-zinc-200/40 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
              <CopyLinkButton token="7Kp2mfW4" baseUrl="https://verori.app" className="w-full" />
              <div className="mt-4 border-t border-dashed border-zinc-200 pt-3.5 dark:border-zinc-800">
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span>Email · Slack · WhatsApp</span>
                  <span>No client login</span>
                </div>
                <div className="mt-2 rounded-lg bg-zinc-100/80 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
                  Hi John, final audit is ready for review:{" "}
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">
                    verori.app/p/7Kp2mfW4
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 03 */}
          <div className="relative grid grid-cols-1 gap-6 pl-12 md:grid-cols-12 md:items-center md:gap-10">
            <div className="absolute left-0 top-0.5 flex size-8 items-center justify-center rounded-full bg-zinc-950 text-white ring-4 ring-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:ring-zinc-950">
              <span className="font-mono text-[10px] font-bold tabular-nums">03</span>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Track the result
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                See the exact timestamp when your client opened the link and when they approved or requested changes.
              </p>
            </div>

            <div className="md:col-span-7 rounded-xl border border-dashed border-zinc-300 bg-white p-5 shadow-sm shadow-zinc-200/40 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
              <div className="flex items-center justify-between border-b border-dashed border-zinc-200 pb-3 dark:border-zinc-800">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  Audit trail · Q3 SEO Audit
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckIcon className="size-3" />
                  Approved
                </span>
              </div>
              <ul className="pt-4">
                <TimelineItem title="created" timestamp="Nov 19, 9:00 AM" tone="neutral" />
                <TimelineItem title="viewed" timestamp="Nov 19, 9:15 AM" tone="viewed" />
                <TimelineItem title="approved" timestamp="Nov 19, 10:30 AM" tone="approved" isLast />
              </ul>
            </div>
          </div>

          {/* Step 04 */}
          <div className="relative grid grid-cols-1 gap-6 pl-12 md:grid-cols-12 md:items-center md:gap-10">
            <div className="absolute left-0 top-0.5 flex size-8 items-center justify-center rounded-full bg-emerald-600 text-white ring-4 ring-zinc-50 dark:bg-emerald-500 dark:ring-zinc-950">
              <CheckIcon className="size-4" />
            </div>

            <div className="md:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Download the record
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                Export a clean, timestamped approval PDF to attach directly to your final invoice as indisputable proof of sign-off.
              </p>
            </div>

            <div className="md:col-span-7 rounded-xl border border-dashed border-emerald-300/80 bg-white p-5 shadow-sm shadow-emerald-500/[0.04] dark:border-emerald-800/60 dark:bg-zinc-950 dark:shadow-none">
              <div className="flex items-center justify-between border-b border-dashed border-zinc-200 pb-3 dark:border-zinc-800">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  Approval record · Q3 SEO Audit
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <DownloadIcon className="size-3" />
                  PDF Export
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5 pt-4 text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-zinc-400 dark:text-zinc-500">Deliverable</dt>
                  <dd className="mt-0.5 truncate font-mono text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
                    Q3-SEO-Audit.pdf
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-400 dark:text-zinc-500">Shared</dt>
                  <dd className="mt-0.5 font-mono text-[11px] tabular-nums text-zinc-600 dark:text-zinc-400">
                    Nov 19, 9:00 AM
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-400 dark:text-zinc-500">Viewed</dt>
                  <dd className="mt-0.5 font-mono text-[11px] tabular-nums text-zinc-600 dark:text-zinc-400">
                    Nov 19, 9:15 AM
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-400 dark:text-zinc-500">Approved</dt>
                  <dd className="mt-0.5 font-mono text-[11px] font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                    Nov 19, 10:30 AM
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
