"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function deletePortal(portalId: string) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const { data: portal, error: fetchError } = await supabase
    .from("portal")
    .select("id, created_at, status")
    .eq("id", portalId)
    .eq("user_id", user.id)
    .single()

  if (fetchError || !portal) throw new Error("Portal not found")

  const createdAt = new Date(portal.created_at).getTime()
  const fifteenMinutesMs = 15 * 60 * 1000
  const isWithinUndoWindow = (Date.now() - createdAt) < fifteenMinutesMs

  const shouldRefund = portal.status === 'sent' && isWithinUndoWindow

  const { data: file } = await supabase.from("file").select("storage_key").eq("portal_id", portalId).single()
  if (file?.storage_key) {
    await supabase.storage.from("deliverables").remove([file.storage_key])
  }

  const { error } = await supabase.from("portal").delete().eq("id", portalId).eq("user_id", user.id)
  if (error) throw new Error("Failed to delete portal")

  if (shouldRefund) {
    await supabase.rpc("refund_approval", { p_user_id: user.id })
  }

  revalidatePath("/dashboard")
  redirect("/dashboard")
}
