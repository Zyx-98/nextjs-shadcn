import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ConfirmDialog } from "@/components/common/overlays/ConfirmDialog"

function renderDialog(
  props: Partial<React.ComponentProps<typeof ConfirmDialog>> = {}
) {
  const onOpenChange = vi.fn()
  const onConfirm = vi.fn()
  render(
    <ConfirmDialog
      open
      onOpenChange={onOpenChange}
      title="Delete item?"
      description="This cannot be undone."
      onConfirm={onConfirm}
      {...props}
    />
  )
  return { onOpenChange, onConfirm }
}

describe("ConfirmDialog", () => {
  it("renders title and description", () => {
    renderDialog()
    expect(screen.getByText("Delete item?")).toBeInTheDocument()
    expect(screen.getByText("This cannot be undone.")).toBeInTheDocument()
  })

  it("uses default confirm/cancel labels", () => {
    renderDialog()
    expect(screen.getByRole("button", { name: "Confirm" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument()
  })

  it("calls onConfirm when confirm is clicked", async () => {
    const { onConfirm } = renderDialog({ confirmLabel: "Delete" })
    await userEvent.click(screen.getByRole("button", { name: "Delete" }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it("calls onOpenChange(false) when cancel is clicked", async () => {
    const { onOpenChange } = renderDialog()
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("applies the destructive variant to the confirm button", () => {
    renderDialog({ variant: "destructive", confirmLabel: "Delete" })
    expect(screen.getByRole("button", { name: "Delete" })).toHaveAttribute(
      "data-variant",
      "destructive"
    )
  })

  it("disables buttons while confirming", () => {
    renderDialog({ isConfirming: true })
    expect(screen.getByRole("button", { name: "Confirm" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled()
  })
})
