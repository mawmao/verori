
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
