"use client"

import * as React from "react"

/**
 * Selectors identifying an *open* Radix popup layer (Select menu, Popover /
 * Combobox content). These portals live at the document body, outside the
 * dialog, and are only present while open.
 */
const OPEN_POPUP_SELECTOR = [
  "[data-radix-popper-content-wrapper]",
  "[data-slot='select-content'][data-state='open']",
  "[data-slot='popover-content'][data-state='open']",
].join(",")

/** Window (ms) after a popup closes during which an outside-click is still
 * treated as "dismiss the popup" rather than "close the dialog". Covers the
 * race where Radix begins closing the Select before the dialog's
 * interact-outside handler runs. */
const GRACE_MS = 120

export type PopupOpenTracker = {
  /** True while a Select/Popover popup is open. */
  isOpen: () => boolean
  /**
   * True if a popup is open now OR closed within the last GRACE_MS — i.e. this
   * outside-interaction is most likely dismissing the popup, not the dialog.
   */
  wasRecentlyOpen: () => boolean
}

/**
 * Tracks whether any Radix Select/Popover popup is open, via a MutationObserver
 * on document.body (portals mount/unmount there). Returns imperative getters so
 * event handlers can read the state synchronously without re-render churn.
 */
export function useRadixPopoverOpen(active: boolean): PopupOpenTracker {
  const openRef = React.useRef(false)
  const lastOpenAtRef = React.useRef(0)

  React.useEffect(() => {
    if (!active) {
      openRef.current = false
      return
    }

    const check = () => {
      const isOpen = document.querySelector(OPEN_POPUP_SELECTOR) !== null
      openRef.current = isOpen
      if (isOpen) {
        lastOpenAtRef.current = Date.now()
      }
    }

    check()
    const observer = new MutationObserver(check)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-state"],
    })

    return () => observer.disconnect()
  }, [active])

  return React.useMemo(
    () => ({
      isOpen: () => openRef.current,
      wasRecentlyOpen: () =>
        openRef.current || Date.now() - lastOpenAtRef.current < GRACE_MS,
    }),
    []
  )
}
