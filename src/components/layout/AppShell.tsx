"use client"

import * as React from "react"

import { useFixRadixPointerEventsBug } from "@/hooks/useFixRadixPointerEventsBug"

export type AppShellProps = {
  children: React.ReactNode
}

/**
 * Top-level client shell. Hosts app-wide side effects that must run once for
 * the whole tree.
 */
export function AppShell({ children }: AppShellProps) {
  // Guards against the stuck body pointer-events:none Radix bug (see hook).
  useFixRadixPointerEventsBug()

  return <div className="min-h-screen">{children}</div>
}
