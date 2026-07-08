"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useFakeModal } from "@/hooks/useFakeModal"
import { useRadixPopoverOpen } from "@/hooks/useRadixPopoverOpen"

/**
 * Elements that count as "inside a portalled popover" and therefore must NOT
 * dismiss the dialog when clicked.
 *
 * Popover/Combobox use react-popper -> [data-radix-popper-content-wrapper].
 * Radix Select does NOT use that wrapper; its content is marked with
 * data-slot="select-content" (+ a data-radix-select-viewport child), so it must
 * be matched separately or clicking an open Select closes the dialog.
 */
const PORTAL_CONTENT_SELECTOR = [
  "[data-radix-popper-content-wrapper]",
  "[data-slot='select-content']",
  "[data-radix-select-viewport]",
].join(",")

export type FormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: React.ReactNode
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  isSubmitting?: boolean
  submitLabel?: string
  cancelLabel?: string
  /**
   * "Fake modal" behaviour: render a blocking backdrop, lock background scroll,
   * and contain focus — while keeping the Radix root non-modal so nested
   * Select/Combobox portals still work. Defaults to true.
   */
  fakeModal?: boolean
}

/**
 * A dialog that hosts a form.
 *
 * Runs the Radix Dialog with `modal={false}` to work around a known bug where
 * Select/Combobox portals inside a modal Dialog close it on click and break
 * scroll. On top of that it re-implements the modal experience manually:
 *  - a blocking backdrop that dims + intercepts clicks to the page
 *  - background scroll-lock (via useFakeModal)
 *  - focus containment that excludes popper portals (via useFakeModal)
 *  - `onInteractOutside` keeps the dialog open when the click originated inside
 *    a Radix popper portal ([data-radix-popper-content-wrapper]).
 */
export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  fakeModal = true,
}: FormDialogProps) {
  const contentRef = React.useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  useFakeModal({ open: open && fakeModal, contentRef })
  const popup = useRadixPopoverOpen(open)

  const showBackdrop = fakeModal && open && mounted

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
      {/*
        Explicit blocking backdrop. With modal={false} Radix's own overlay is
        non-blocking, so we render our own above the page but below the dialog
        content (z-[60] vs the content's z-50 -> we lift content too). Clicking
        it closes the dialog, unless the click came from a popper portal.
      */}
      {showBackdrop
        ? createPortal(
            <div
              data-slot="form-dialog-backdrop"
              aria-hidden
              className="fixed inset-0 z-40 bg-black/40 supports-backdrop-filter:backdrop-blur-xs"
              onMouseDown={(event) => {
                const target = event.target as Element | null
                // Click inside an open Select/Popover portal — ignore.
                if (target?.closest(PORTAL_CONTENT_SELECTOR)) {
                  return
                }
                // A popup is (or was just) open: this click is dismissing it,
                // not the dialog. Swallow it.
                if (popup.wasRecentlyOpen()) {
                  return
                }
                onOpenChange(false)
              }}
            />,
            document.body
          )
        : null}

      <DialogContent
        ref={contentRef}
        className={cn(
          // Cap the dialog height so a tall form scrolls *inside* the dialog
          // (fields area) instead of overflowing off-screen. Header + footer
          // stay pinned.
          "flex max-h-[85vh] flex-col overflow-hidden",
          fakeModal && "z-50"
        )}
        onInteractOutside={(event) => {
          const target = event.target as Element | null
          // Click originated inside a Select/Popover portal — keep the dialog open.
          if (target?.closest(PORTAL_CONTENT_SELECTOR)) {
            event.preventDefault()
            return
          }
          // A popup is (or was just) open: this outside-interaction is
          // dismissing the popup, not the dialog. Keep the dialog open.
          if (popup.wasRecentlyOpen()) {
            event.preventDefault()
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
        </DialogHeader>
        <form
          onSubmit={onSubmit}
          className="flex min-h-0 flex-1 flex-col gap-4"
        >
          {/* Scrollable fields region; header/footer remain fixed. */}
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain pr-1">
            {children}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              {cancelLabel}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
