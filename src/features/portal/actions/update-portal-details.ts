"use server"

import { splitFileName } from "@/lib/format"
import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

// ASSUMPTION: the table behind getPortalFile(). Adjust the name/columns to match.
const FILE_TABLE = "portal_file"

const LIMITS = { title: 120, client: 80, note: 2000, file: 120 } as const
const INVALID_FILE_CHARS = /[\\/\u0000-\u001f]/

export type UpdatePortalDetailsInput = {
  title: string
  clientName: string
  contextNote: string
  /** File name without its extension. Omit to leave the file alone. */
  fileBaseName?: string
}

// Returned instead of thrown: in production Next masks the message of a thrown
// server-action error, so the dialog could never show it.
export type UpdatePortalDetailsResult = { ok: true } | { ok: false; error: string }

export async function updatePortalDetails(
  portalId: string,
  input: UpdatePortalDetailsInput
): Promise<UpdatePortalDetailsResult> {
  const title = String(input.title ?? "").trim()
  const clientName = String(input.clientName ?? "").trim()
  const contextNote = String(input.contextNote ?? "").trim()
  const fileBaseName = input.fileBaseName === undefined ? undefined : String(input.fileBaseName).trim()

  if (!title) return { ok: false, error: "Title can't be empty." }
  if (title.length > LIMITS.title) return { ok: false, error: `Title must be ${LIMITS.title} characters or fewer.` }
  if (!clientName) return { ok: false, error: "Client can't be empty." }
  if (clientName.length > LIMITS.client) return { ok: false, error: `Client must be ${LIMITS.client} characters or fewer.` }
  if (contextNote.length > LIMITS.note) return { ok: false, error: `Context note must be ${LIMITS.note} characters or fewer.` }
  if (fileBaseName !== undefined) {
    if (!fileBaseName) return { ok: false, error: "File name can't be empty." }
    if (fileBaseName.length > LIMITS.file) return { ok: false, error: `File name must be ${LIMITS.file} characters or fewer.` }
    if (INVALID_FILE_CHARS.test(fileBaseName)) return { ok: false, error: "File name can't contain slashes or control characters." }
  }

  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { ok: false, error: "You're signed out. Sign in again to save changes." }

  // One guarded update: ownership and "not yet viewed" are checked in the same
  // statement that writes, so a client viewing the portal mid-edit can't slip through.
  const { data: updated, error } = await supabase
    .from("portal")
    .update({
      title,
      client_name: clientName,
      context_note: contextNote || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", portalId)
    .eq("user_id", user.id)
    .eq("status", "sent")
    .select("id")
    .maybeSingle()

  if (error) return { ok: false, error: "Couldn't save changes. Try again." }
  if (!updated) return { ok: false, error: "This portal can no longer be edited. The client has already viewed it." }

  revalidatePath("/dashboard")

  if (fileBaseName !== undefined) {
    const { data: file } = await supabase
      .from(FILE_TABLE)
      .select("name")
      .eq("portal_id", portalId)
      .maybeSingle()

    if (file) {
      // The extension is never editable, so a rename can't change the file type.
      const nextName = `${fileBaseName}${splitFileName(file.name).ext}`

      if (nextName !== file.name) {
        const { error: fileError } = await supabase
          .from(FILE_TABLE)
          .update({ name: nextName })
          .eq("portal_id", portalId)

        if (fileError) return { ok: false, error: "Details saved, but the file name couldn't be updated." }
      }
    }
  }

  return { ok: true }
}
