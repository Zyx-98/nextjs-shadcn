"use client"

import * as React from "react"

/** Selector for Radix Select/Popover portals that must stay interactive. */
const POPPER_SELECTOR = "[data-radix-popper-content-wrapper]"

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",")

type UseFakeModalOptions = {
  open: boolean
  /** The dialog content element to contain focus within. */
  contentRef: React.RefObject<HTMLElement | null>
}

/**
 * Re-adds the "modal feel" to a Radix Dialog that runs with `modal={false}`
 * (kept non-modal so nested Select/Combobox portals don't close it):
 *
 *  - locks background scroll on `document.body` (without touching pointer-events)
 *  - contains Tab focus within the dialog, but never interferes when focus is
 *    inside a Radix popper portal (Select/Combobox), so those keep working.
 *
 * The blocking backdrop is rendered separately by the dialog itself.
 */
export function useFakeModal({ open, contentRef }: UseFakeModalOptions): void {
  // Lock background scroll while open.
  React.useEffect(() => {
    if (!open) {
      return
    }
    const { body } = document
    const previousOverflow = body.style.overflow
    body.style.overflow = "hidden"
    return () => {
      body.style.overflow = previousOverflow
    }
  }, [open])

  // Contain focus within the dialog on Tab / Shift+Tab.
  React.useEffect(() => {
    if (!open) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Tab") {
        return
      }

      const content = contentRef.current
      if (!content) {
        return
      }

      // If focus currently lives inside a Select/Combobox popover, leave it be.
      const active = document.activeElement
      if (active?.closest(POPPER_SELECTOR)) {
        return
      }

      const focusable = Array.from(
        content.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === active)

      if (focusable.length === 0) {
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      // Only wrap at the boundaries; let Tab move freely in between.
      if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (active && !content.contains(active)) {
        // Focus escaped the dialog entirely (and isn't in a popper) — pull it back.
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown, true)
    return () => document.removeEventListener("keydown", handleKeyDown, true)
  }, [open, contentRef])
}
