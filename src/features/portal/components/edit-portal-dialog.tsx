"use client"

import { useState } from "react"
import type { FormEvent, KeyboardEvent, ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/button"
import { Input } from "@/components/input"
import { Dialog, DialogContent, DialogClose, useDialog } from "@/components/dialog"
import { updatePortalDetails } from "../actions/update-portal-details"
import { splitFileName } from "@/lib/format"

interface EditPortalDialogProps {
  portal: {
    id: string
    title: string
    client_name: string
    context_note?: string | null
  }
  /** Full stored file name. When omitted, the file name field is hidden. */
  fileName?: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Controlled, so a menu item can open it. */
export function EditPortalDialog({ portal, fileName, open, onOpenChange }: EditPortalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto p-0" zIndex={60}>
        {/* Mounts only while the dialog is rendered, so every open starts from fresh values. */}
        <EditPortalForm portal={portal} fileName={fileName} />
      </DialogContent>
    </Dialog>
  )
}

const TEXTAREA_CLASSES =
  "w-full resize-none text-xs px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-700 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-700 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-700 transition-all"

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-zinc-950 dark:text-zinc-50">
        {label}
      </label>
      {children}
      {hint && <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{hint}</p>}
    </div>
  )
}

function EditPortalForm({ portal, fileName }: Pick<EditPortalDialogProps, "portal" | "fileName">) {
  const router = useRouter()
  const { setIsOpen } = useDialog()

  const file = fileName ? splitFileName(fileName) : null

  const [title, setTitle] = useState(portal.title)
  const [clientName, setClientName] = useState(portal.client_name)
  const [note, setNote] = useState(portal.context_note ?? "")
  const [fileBase, setFileBase] = useState(file?.base ?? "")
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isDirty =
    title.trim() !== portal.title ||
    clientName.trim() !== portal.client_name ||
    note.trim() !== (portal.context_note ?? "").trim() ||
    (file !== null && fileBase.trim() !== file.base)

  const isValid = Boolean(title.trim() && clientName.trim() && (!file || fileBase.trim()))

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!isDirty || !isValid || isSaving) return

    setIsSaving(true)
    setError(null)
    try {
      const result = await updatePortalDetails(portal.id, {
        title,
        clientName,
        contextNote: note,
        fileBaseName: file ? fileBase : undefined,
      })

      if (!result.ok) {
        setError(result.error)
        return
      }

      setIsOpen(false)
      router.refresh()
    } catch (err) {
      console.error(err)
      setError("Something went wrong. Try again.")
    } finally {
      setIsSaving(false)
    }
  }

  const handleNoteKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      e.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">Edit details</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Your client sees these on their approval page. You can edit until they first view it.
        </p>
      </div>

      <div className="space-y-5">
        <Field id="edit-portal-title" label="Title">
          <Input
            id="edit-portal-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            autoFocus
            required
          />
        </Field>

        <Field
          id="edit-portal-client"
          label="Client"
          hint="Portals are grouped by client, so changing this moves it to that group."
        >
          <Input
            id="edit-portal-client"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            maxLength={80}
            required
          />
        </Field>

        <Field id="edit-portal-note" label="Context note" hint="Shown to your client alongside the file.">
          <textarea
            id="edit-portal-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={handleNoteKeyDown}
            placeholder="Add a note for your client..."
            maxLength={2000}
            rows={4}
            className={TEXTAREA_CLASSES}
          />
        </Field>

        {file && (
          <Field
            id="edit-portal-file"
            label="File name"
            hint="Only the name your client sees changes. The file itself isn't touched."
          >
            <div className="relative">
              <Input
                id="edit-portal-file"
                value={fileBase}
                onChange={(e) => setFileBase(e.target.value)}
                maxLength={120}
                required
                className={file.ext ? "pr-16" : ""}
              />
              {file.ext && (
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  {file.ext}
                </span>
              )}
            </div>
          </Field>
        )}
      </div>

      <div className="mt-8 flex items-center gap-3 border-t border-dashed border-zinc-300 pt-4 dark:border-zinc-700">
        {error && (
          <p role="alert" className="mr-auto text-xs text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        <div className="ml-auto flex gap-3">
          <DialogClose as={Button} type="button" variant="outline" disabled={isSaving} className="w-auto">
            Cancel
          </DialogClose>
          <Button type="submit" isLoading={isSaving} disabled={!isDirty || !isValid} className="w-auto">
            Save changes
          </Button>
        </div>
      </div>
    </form>
  )
}
