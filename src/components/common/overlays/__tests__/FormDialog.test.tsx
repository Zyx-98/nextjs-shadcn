import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { SelectField } from "@/components/common/forms/SelectField"
import { FormDialog } from "@/components/common/overlays/FormDialog"

function renderDialog(props: Partial<React.ComponentProps<typeof FormDialog>> = {}) {
  const onOpenChange = vi.fn()
  const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault())
  render(
    <FormDialog
      open
      onOpenChange={onOpenChange}
      title="Edit item"
      onSubmit={onSubmit}
      {...props}
    >
      <input aria-label="Name" />
    </FormDialog>
  )
  return { onOpenChange, onSubmit }
}

describe("FormDialog", () => {
  it("renders title, description and children when open", () => {
    renderDialog({ description: "Update the details" })
    expect(screen.getByText("Edit item")).toBeInTheDocument()
    expect(screen.getByText("Update the details")).toBeInTheDocument()
    expect(screen.getByLabelText("Name")).toBeInTheDocument()
  })

  it("uses default submit/cancel labels", () => {
    renderDialog()
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument()
  })

  it("honours custom labels", () => {
    renderDialog({ submitLabel: "Create", cancelLabel: "Dismiss" })
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeInTheDocument()
  })

  it("calls onSubmit when the form is submitted", async () => {
    const { onSubmit } = renderDialog()
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it("calls onOpenChange(false) when cancel is clicked", async () => {
    const { onOpenChange } = renderDialog()
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("disables the buttons while submitting", () => {
    renderDialog({ isSubmitting: true })
    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled()
  })

  it("does not render content when closed", () => {
    render(
      <FormDialog
        open={false}
        onOpenChange={() => {}}
        title="Edit item"
        onSubmit={() => {}}
      >
        <input aria-label="Name" />
      </FormDialog>
    )
    expect(screen.queryByText("Edit item")).not.toBeInTheDocument()
  })

  describe("fake modal", () => {
    const backdrop = () =>
      document.querySelector('[data-slot="form-dialog-backdrop"]')

    it("renders a blocking backdrop by default", () => {
      renderDialog()
      expect(backdrop()).toBeInTheDocument()
    })

    it("closes the dialog when the backdrop is clicked", async () => {
      const { onOpenChange } = renderDialog()
      const el = backdrop()
      expect(el).toBeInTheDocument()
      await userEvent.click(el as Element)
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })

    it("does not render a backdrop when fakeModal is false", () => {
      renderDialog({ fakeModal: false })
      expect(backdrop()).not.toBeInTheDocument()
    })

    it("keeps the dialog open when a nested Select menu is used", async () => {
      const onOpenChange = vi.fn()
      let value = ""
      const onChange = vi.fn((next: string) => {
        value = next
      })

      const { rerender } = render(
        <FormDialog
          open
          onOpenChange={onOpenChange}
          title="Edit item"
          onSubmit={(e) => e.preventDefault()}
        >
          <SelectField
            label="Role"
            value={value}
            onChange={onChange}
            options={[
              { label: "Admin", value: "admin" },
              { label: "Member", value: "member" },
            ]}
          />
        </FormDialog>
      )

      // Open the Select (portalled outside DialogContent) and pick an option.
      await userEvent.click(screen.getByRole("combobox", { name: /role/i }))
      await userEvent.click(await screen.findByRole("option", { name: "Admin" }))

      // The selection itself must fire, but the dialog must NOT be closed by the
      // Select's outside-interaction (that was the bug).
      expect(onChange).toHaveBeenCalledWith("admin")
      expect(onOpenChange).not.toHaveBeenCalledWith(false)

      rerender(
        <FormDialog
          open
          onOpenChange={onOpenChange}
          title="Edit item"
          onSubmit={(e) => e.preventDefault()}
        >
          <SelectField
            label="Role"
            value={value}
            onChange={onChange}
            options={[
              { label: "Admin", value: "admin" },
              { label: "Member", value: "member" },
            ]}
          />
        </FormDialog>
      )
      expect(screen.getByText("Edit item")).toBeInTheDocument()
    })

    it("locks background scroll while open and restores it on close", () => {
      const { rerender } = render(
        <FormDialog
          open
          onOpenChange={() => {}}
          title="Edit item"
          onSubmit={(e) => e.preventDefault()}
        >
          <input aria-label="Name" />
        </FormDialog>
      )
      expect(document.body.style.overflow).toBe("hidden")

      rerender(
        <FormDialog
          open={false}
          onOpenChange={() => {}}
          title="Edit item"
          onSubmit={(e) => e.preventDefault()}
        >
          <input aria-label="Name" />
        </FormDialog>
      )
      expect(document.body.style.overflow).not.toBe("hidden")
    })
  })
})
