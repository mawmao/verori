import { User } from "@supabase/supabase-js"
import { ReceiptData, ReceiptEvent } from "../components/receipt-pdf"
import { Portal } from "../portal.types"
import QRCode from "qrcode"

type DatabaseFile = {
  name: string
  size: number | string
  sha256?: string | null
  [key: string]: any
}

function formatFileSize(bytes: number | string): string {
  const numBytes = typeof bytes === "string" ? parseInt(bytes, 10) : bytes
  if (numBytes < 1024) return `${numBytes} B`
  if (numBytes < 1024 * 1024) return `${(numBytes / 1024).toFixed(1)} KB`
  return `${(numBytes / (1024 * 1024)).toFixed(1)} MB`
}

function formatTimestamp(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

function formatEventLabel(type: string): string {
  return type
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export async function buildReceiptData(
  portal: Portal,
  file: DatabaseFile,
  events: Array<{ type: string; created_at: string; metadata?: any }>,
  user: User | null,
  clientEmail?: string,
): Promise<ReceiptData> {

  // Map events to the new ReceiptEvent interface
  const receiptEvents: ReceiptEvent[] = events.map((event) => {
    let detail: string | undefined = undefined
    if (event.type === "changes_requested" && event.metadata?.reason) {
      detail = `Reason: ${event.metadata.reason}`
    } else if (event.type === "approved" && event.metadata?.feedback) {
      detail = `Feedback: ${event.metadata.feedback}`
    }

    return {
      label: formatEventLabel(event.type),
      timestamp: formatTimestamp(event.created_at),
      detail,
    }
  })

  const receiptId = `REC-${portal.id.slice(0, 8).toUpperCase()}`
  const origin = typeof window !== "undefined" ? window.location.origin : "https://verori.app"
  const verifyUrl = `${origin}/verify/${portal.share_token}`

  // Generate QR Code
  let qrDataUrl: string | undefined = undefined
  try {
    qrDataUrl = await QRCode.toDataURL(verifyUrl, { margin: 0, width: 240 })
  } catch (err) {
    console.error("Failed to generate QR code for receipt:", err)
  }

  // Extract recipient comment (fallback from changes_requested or approved)
  const recipientComment =
    events.find((e) => e.type === "changes_requested")?.metadata?.reason ||
    events.find((e) => e.type === "approved")?.metadata?.feedback

  return {
    receiptId,
    title: portal.title,
    status: portal.status,
    senderName: user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email || "Consultant",
    senderEmail: user?.email || undefined,
    recipientName: portal.client_name,
    recipientEmail: clientEmail,
    contextNote: portal.context_note,
    fileName: file.name,
    fileSizeFormatted: formatFileSize(file.size),
    sha256: file.sha256 || undefined,
    events: receiptEvents,
    recipientComment,
    verifyUrl,
    qrDataUrl,
    generatedAt: formatTimestamp(new Date().toISOString()),
    localTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  }
}
