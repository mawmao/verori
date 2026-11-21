"use client"

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  useLayoutEffect,
  useRef,
  useId,
  useCallback,
} from "react"
import { createPortal } from "react-dom"
import { cn } from "@/components/util"
import { useModalTransition } from "./hooks/use-modal-transition"
import type {
  ReactNode,
  ElementType,
  ComponentPropsWithoutRef,
  MouseEvent,
  MouseEventHandler,
  KeyboardEvent as ReactKeyboardEvent,
} from "react"


interface DropdownMenuContext {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  triggerRef: { current: HTMLElement | null }
  contentId: string
}

const dropdownMenuContext = createContext<DropdownMenuContext | null>(null)

export function useDropdownMenu() {
  const context = useContext(dropdownMenuContext)
  if (!context) {
    throw new Error("DropdownMenu components must be used within a <DropdownMenu>")
  }
  return context
}

interface DropdownMenuProps {
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
}

export function DropdownMenu({
  children,
  open: openProp,
  onOpenChange,
  defaultOpen = false,
}: DropdownMenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const triggerRef = useRef<HTMLElement | null>(null)
  const contentId = useId()

  const isControlled = openProp !== undefined
  const isOpen = isControlled ? openProp : uncontrolledOpen

  const setIsOpen = useCallback((next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }, [isControlled, onOpenChange])

  const value = useMemo(
    () => ({ isOpen, setIsOpen, triggerRef, contentId }),
    [isOpen, setIsOpen, contentId]
  )

  return <dropdownMenuContext.Provider value={value}>{children}</dropdownMenuContext.Provider>
}


type DropdownMenuTriggerProps<T extends ElementType> = {
  as?: T
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, "as">

export function DropdownMenuTrigger<T extends ElementType = "button">({
  as: comp,
  children,
  onClick,
  onKeyDown,
  ...props
}: DropdownMenuTriggerProps<T>) {
  const { isOpen, setIsOpen, triggerRef, contentId } = useDropdownMenu()
  const Component: ElementType = comp ?? "button"

  const handleClick = (e: MouseEvent) => {
    const handler = onClick as MouseEventHandler | undefined
    handler?.(e)
    if (e.defaultPrevented) return
    setIsOpen(!isOpen)
  }

  const handleKeyDown = (e: ReactKeyboardEvent) => {
    const handler = onKeyDown as ((e: ReactKeyboardEvent) => void) | undefined
    handler?.(e)
    if (e.defaultPrevented) return
    if (e.key === "ArrowDown" && !isOpen) {
      e.preventDefault()
      setIsOpen(true)
    }
  }

  return (
    <Component
      ref={triggerRef}
      aria-haspopup="menu"
      aria-expanded={isOpen}
      aria-controls={isOpen ? contentId : undefined}
      {...props}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {children}
    </Component>
  )
}


const VIEWPORT_PADDING = 8
const ITEM_SELECTOR = '[role="menuitem"]:not([aria-disabled="true"])'

interface Position {
  top: number
  left: number
  side: "top" | "bottom"
}

interface DropdownMenuContentProps {
  children: ReactNode
  className?: string
  zIndex?: number
  side?: "top" | "bottom"
  align?: "start" | "center" | "end"
  sideOffset?: number
}

export function DropdownMenuContent({
  children,
  className,
  zIndex = 50,
  side = "bottom",
  align = "start",
  sideOffset = 6,
}: DropdownMenuContentProps) {
  const { isOpen, setIsOpen, triggerRef, contentId } = useDropdownMenu()
  const { mounted, visible } = useModalTransition(isOpen)
  const contentRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<Position | null>(null)

  const getItems = useCallback(
    () => Array.from(contentRef.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? []),
    []
  )

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current
    const content = contentRef.current
    if (!trigger || !content) return

    const rect = trigger.getBoundingClientRect()
    const width = content.offsetWidth
    const height = content.offsetHeight
    const viewportWidth = document.documentElement.clientWidth
    const viewportHeight = document.documentElement.clientHeight

    const spaceBelow = viewportHeight - rect.bottom - sideOffset - VIEWPORT_PADDING
    const spaceAbove = rect.top - sideOffset - VIEWPORT_PADDING

    let resolvedSide = side
    if (side === "bottom" && height > spaceBelow && spaceAbove > spaceBelow) resolvedSide = "top"
    else if (side === "top" && height > spaceAbove && spaceBelow > spaceAbove) resolvedSide = "bottom"

    const top = resolvedSide === "bottom"
      ? rect.bottom + sideOffset
      : rect.top - sideOffset - height

    let left =
      align === "start" ? rect.left
      : align === "end" ? rect.right - width
      : rect.left + rect.width / 2 - width / 2
    left = Math.min(left, viewportWidth - width - VIEWPORT_PADDING)
    left = Math.max(left, VIEWPORT_PADDING)

    setPosition((prev) =>
      prev && prev.top === top && prev.left === left && prev.side === resolvedSide
        ? prev
        : { top, left, side: resolvedSide }
    )
  }, [triggerRef, side, align, sideOffset])

  useLayoutEffect(() => {
    if (!mounted) {
      setPosition(null)
      return
    }
    updatePosition()
  }, [mounted, updatePosition])

  useEffect(() => {
    if (!mounted) return
    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition, true)
    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition, true)
    }
  }, [mounted, updatePosition])

  useEffect(() => {
    if (!mounted || !isOpen) return
    getItems()[0]?.focus({ preventScroll: true })
  }, [mounted, isOpen, getItems])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      e.stopPropagation()
      setIsOpen(false)
      triggerRef.current?.focus()
    }

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (contentRef.current?.contains(target) || triggerRef.current?.contains(target)) return
      setIsOpen(false)
    }

    document.addEventListener("keydown", onKeyDown, true)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown, true)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [isOpen, setIsOpen, triggerRef])

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = getItems()
    if (items.length === 0) return
    const index = items.indexOf(document.activeElement as HTMLElement)

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        items[(index + 1) % items.length].focus()
        break
      case "ArrowUp":
        e.preventDefault()
        items[index <= 0 ? items.length - 1 : index - 1].focus()
        break
      case "Home":
        e.preventDefault()
        items[0].focus()
        break
      case "End":
        e.preventDefault()
        items[items.length - 1].focus()
        break
      case "Tab":
        e.preventDefault()
        setIsOpen(false)
        triggerRef.current?.focus()
        break
    }
  }

  if (!mounted) return null

  const resolvedSide = position?.side ?? side

  return createPortal(
    <div
      ref={contentRef}
      id={contentId}
      role="menu"
      aria-orientation="vertical"
      onKeyDown={handleKeyDown}
      className={cn(
        "fixed min-w-40 overflow-hidden rounded-lg border p-1 shadow-xs",
        "border-zinc-300 border-dashed bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950",
        "transition-[opacity,transform,translate,scale] duration-150 ease-out motion-reduce:transition-none",
        resolvedSide === "bottom" ? "origin-top" : "origin-bottom",
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : cn("scale-95 opacity-0", resolvedSide === "bottom" ? "-translate-y-1" : "translate-y-1"),
        className
      )}
      style={{ zIndex, top: position?.top ?? 0, left: position?.left ?? 0 }}
    >
      {children}
    </div>,
    document.body
  )
}


type DropdownMenuItemProps<T extends ElementType> = {
  as?: T
  children?: ReactNode
  className?: string
  disabled?: boolean
  destructive?: boolean
  /** Close the menu after the item is clicked. Defaults to true. */
  closeOnSelect?: boolean
} & Omit<ComponentPropsWithoutRef<T>, "as">

export function DropdownMenuItem<T extends ElementType = "button">({
  as: comp,
  children,
  className,
  disabled = false,
  destructive = false,
  closeOnSelect = true,
  onClick,
  ...props
}: DropdownMenuItemProps<T>) {
  const { setIsOpen, triggerRef } = useDropdownMenu()
  const Component: ElementType = comp ?? "button"

  const handleClick = (e: MouseEvent) => {
    if (disabled) {
      e.preventDefault()
      return
    }
    const handler = onClick as MouseEventHandler | undefined
    handler?.(e)
    if (e.defaultPrevented || !closeOnSelect) return
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <Component
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      {...props}
      onClick={handleClick}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm outline-none select-none",
        "transition-colors duration-100 motion-reduce:transition-none",
        destructive
          ? "text-red-600 hover:bg-red-500/10 focus-visible:bg-red-500/10 dark:text-red-400"
          : "text-zinc-700 hover:bg-zinc-200/60 focus-visible:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800/60 dark:focus-visible:bg-zinc-800/60",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      {children}
    </Component>
  )
}
