"use client"

import { useEffect } from "react"

/**
 * Works around a known Radix UI bug where `document.body.style.pointerEvents`
 * can get stuck at "none" after closing a Select nested inside a
 * `modal={false}` Dialog, leaving the whole page unclickable.
 *
 * Polls every 300ms and clears the stuck value. Call once, high in the tree
 * (e.g. in AppShell).
 */
export function useFixRadixPointerEventsBug(): void {
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.body.style.pointerEvents === "none") {
        document.body.style.pointerEvents = ""
      }
    }, 300)

    return () => clearInterval(interval)
  }, [])
}
