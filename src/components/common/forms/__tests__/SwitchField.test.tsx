import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { SwitchField } from "@/components/common/forms/SwitchField"

describe("SwitchField", () => {
  it("renders the label and reflects the checked state", () => {
    render(
      <SwitchField label="Enable notifications" checked onChange={() => {}} />
    )
    expect(screen.getByRole("switch", { name: "Enable notifications" })).toBeChecked()
  })

  it("calls onChange with the toggled boolean", async () => {
    const onChange = vi.fn()
    render(
      <SwitchField
        label="Enable notifications"
        checked={false}
        onChange={onChange}
      />
    )
    await userEvent.click(
      screen.getByRole("switch", { name: "Enable notifications" })
    )
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it("renders an optional description", () => {
    render(
      <SwitchField
        label="Enable notifications"
        checked={false}
        onChange={() => {}}
        description="We'll email you updates"
      />
    )
    expect(screen.getByText("We'll email you updates")).toBeInTheDocument()
  })

  it("renders an error message", () => {
    render(
      <SwitchField
        label="Enable notifications"
        checked={false}
        onChange={() => {}}
        error="Required"
      />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Required")
  })
})
