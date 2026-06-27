"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Sheet = ({
  open,
  onOpenChange,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) => {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={() => onOpenChange(false)}
        />
      )}
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { open, onOpenChange } as any)
        }
        return child
      })}
    </>
  )
}

const SheetTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean
  }
>(({ asChild, ...props }, ref) => {
  if (asChild && props.children && React.isValidElement(props.children)) {
    return React.cloneElement(props.children as React.ReactElement, props as any)
  }
  return <button ref={ref} {...props} />
})
SheetTrigger.displayName = "SheetTrigger"

const SheetContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    side?: "left" | "right" | "top" | "bottom"
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }
>(({ className, side = "right", open, onOpenChange, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
      side === "left" &&
        "inset-y-0 left-0 h-full w-3/4 data-[state=closed]:-translate-x-full data-[state=open]:translate-x-0",
      side === "right" &&
        "inset-y-0 right-0 h-full w-3/4 data-[state=closed]:translate-x-full data-[state=open]:translate-x-0",
      side === "top" &&
        "inset-x-0 top-0 w-full data-[state=closed]:-translate-y-full data-[state=open]:translate-y-0",
      side === "bottom" &&
        "inset-x-0 bottom-0 w-full data-[state=closed]:translate-y-full data-[state=open]:translate-y-0",
      className
    )}
    data-state={open ? "open" : "closed"}
    {...props}
  />
))
SheetContent.displayName = "SheetContent"

export { Sheet, SheetTrigger, SheetContent }
