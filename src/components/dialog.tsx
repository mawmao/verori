"use client"

import { createContext, useContext, useState, useMemo, useEffect, ReactNode, useCallback, useRef } from "react"
import { createPortal } from "react-dom"
import { cn } from "@/components/util"
import { useModalTransition } from "./hooks/use-modal-transition"
import type { ElementType, ComponentPropsWithoutRef, MouseEvent, MouseEventHandler } from "react"

const openDialogs: symbol[] = []

interface DialogContext {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const dialogContext = createContext<DialogContext | null>(null)

export function useDialog() {
  const context = useContext(dialogContext)
  if (!context) {
    throw new Error("Dialog components must be used within a <Dialog>")
  }
  return context
}

interface DialogProps {
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
}

export function Dialog({
  children,
  open: openProp,
  onOpenChange,
  defaultOpen = false,
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)

  const isControlled = openProp !== undefined
  const isOpen = isControlled ? openProp : uncontrolledOpen

  const setIsOpen = useCallback((next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }, [isControlled, onOpenChange])

  const value = useMemo(() => ({ isOpen, setIsOpen }), [isOpen, setIsOpen])

  return <dialogContext.Provider value={value}>{children}</dialogContext.Provider>
}


function createDialogButton(nextOpen: boolean) {
  type DialogButtonProps<T extends ElementType> = {
    as?: T;
    children?: ReactNode
  } & Omit<ComponentPropsWithoutRef<T>, "as">

  return function DialogButton<T extends ElementType = "button">({ as: comp, children, onClick, ...props }: DialogButtonProps<T>) {
    const { setIsOpen } = useDialog()
    const Component: ElementType = comp ?? "button"

    const handleClick = (e: MouseEvent) => {
      const handler = onClick as MouseEventHandler | undefined
      handler?.(e)
      setIsOpen(nextOpen)
    }

    return (
      <Component onClick={handleClick} {...props} >
        {children}
      </Component>
    )
  }
}

export const DialogTrigger = createDialogButton(true)
export const DialogClose = createDialogButton(false)


interface DialogContentProps {
  children: ReactNode
  className?: string,
  zIndex?: number,
  blur?: boolean
}

export function DialogContent({ children, className, zIndex = 50, blur = true }: DialogContentProps) {
  const { isOpen, setIsOpen } = useDialog()
  const { mounted, visible } = useModalTransition(isOpen)

  const setIsOpenRef = useRef(setIsOpen)
  setIsOpenRef.current = setIsOpen

  useEffect(() => {
    if (!isOpen) return
    const token = Symbol()
    openDialogs.push(token)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openDialogs[openDialogs.length - 1] === token) setIsOpenRef.current(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      openDialogs.splice(openDialogs.indexOf(token), 1)
    }
  }, [isOpen])

  if (!mounted) return null

  return createPortal(
    <>
      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={cn(
          "fixed inset-0 bg-black/40",
          blur && "backdrop-blur-sm",
          "transition-opacity duration-150 ease-out motion-reduce:transition-none",
          visible ? "opacity-100" : "opacity-0"
        )}
        style={{ zIndex: zIndex - 1 }}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center p-4"
        style={{ zIndex }}
      >
        <div
          className={cn(
            "pointer-events-auto w-full overflow-hidden rounded-lg border shadow-xs",
            "border-zinc-300 border-dashed bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950",
            "transition-[opacity,transform,translate,scale] duration-200 ease-out motion-reduce:transition-none",
            visible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-2 scale-95 opacity-0",
            className
          )}
        >
          {children}
        </div>
      </div>
    </>,
    document.body
  )
}
