import { renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useFixRadixPointerEventsBug } from "@/hooks/useFixRadixPointerEventsBug"

describe("useFixRadixPointerEventsBug", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    document.body.style.pointerEvents = ""
  })

  it("clears a stuck pointer-events:none on the body", () => {
    document.body.style.pointerEvents = "none"
    renderHook(() => useFixRadixPointerEventsBug())

    vi.advanceTimersByTime(300)
    expect(document.body.style.pointerEvents).toBe("")
  })

  it("leaves other pointer-events values untouched", () => {
    document.body.style.pointerEvents = "auto"
    renderHook(() => useFixRadixPointerEventsBug())

    vi.advanceTimersByTime(300)
    expect(document.body.style.pointerEvents).toBe("auto")
  })

  it("stops polling after unmount", () => {
    const clearSpy = vi.spyOn(globalThis, "clearInterval")
    const { unmount } = renderHook(() => useFixRadixPointerEventsBug())
    unmount()
    expect(clearSpy).toHaveBeenCalled()
  })
})
