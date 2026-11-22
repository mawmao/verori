"use client"

import { useState } from "react"
import { pdf } from "@react-pdf/renderer"
import { Button } from "@/components/button"
import { DownloadIcon } from "@/components/icon/download"
import { ReceiptData, ReceiptPdf } from "../receipt-pdf"

interface DownloadReceiptButtonProps {
  receipt: ReceiptData
  variant?: "primary" | "secondary" | "outline" | "ghost"
  className?: string
  label?: string
}

function toSlug(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "deliverable"
  )
}

export function DownloadReceiptButton({
  receipt,
  variant = "outline",
  className,
  label = "Download PDF Receipt",
}: DownloadReceiptButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDownload = async () => {
    if (isGenerating) return
    setIsGenerating(true)
    setError(null)

    try {
      const blob = await pdf(<ReceiptPdf data={receipt} />).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `verori-receipt-${toSlug(receipt.title)}-${receipt.token}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (err) {
      console.error("Failed to generate receipt PDF:", err)
      setError("Could not generate PDF. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <Button
        type="button"
        variant={variant}
        onClick={handleDownload}
        isLoading={isGenerating}
        disabled={isGenerating}
        className={className}
      >
        <DownloadIcon className="mr-1.5 size-3.5" />
        {isGenerating ? "Generating PDF..." : label}
      </Button>
      {error ? (
        <p role="alert" className="text-[11px] text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  )
}
