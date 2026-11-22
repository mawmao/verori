
export const formatMarkdown = (text: string) => {
  return text.replace(
    /\*\*(.*?)\*\*/g,
    '<strong class="font-medium text-zinc-700 dark:text-zinc-300">$1</strong>'
  )
}

export function splitFileName(name: string) {
  const dot = name.lastIndexOf(".")
  if (dot <= 0 || dot === name.length - 1) return { base: name, ext: "" }
  return { base: name.slice(0, dot), ext: name.slice(dot) }
}


export function formatFileSize(bytes: number | string): string {
  const numBytes = typeof bytes === "string" ? parseInt(bytes, 10) : bytes
  if (numBytes < 1024) return `${numBytes} B`
  if (numBytes < 1024 * 1024) return `${(numBytes / 1024).toFixed(1)} KB`
  return `${(numBytes / (1024 * 1024)).toFixed(1)} MB`
}



export function formatTimestamp(dateString: string): string {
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

export function formatEventLabel(type: string): string {
  return type
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
