import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { CheckboxField } from "@/components/common/forms/CheckboxField"

describe("CheckboxField", () => {
  it("renders the label and reflects the checked state", () => {
    render(
      <CheckboxField label="Accept terms" checked onChange={() => {}} />
    )
    expect(screen.getByLabelText("Accept terms")).toBeChecked()
  })

  it("calls onChange with the toggled boolean", async () => {
    const onChange = vi.fn()
    render(
      <CheckboxField
        label="Accept terms"
        checked={false}
        onChange={onChange}
      />
    )
    await userEvent.click(screen.getByLabelText("Accept terms"))
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it("renders an optional description", () => {
    render(
      <CheckboxField
        label="Accept terms"
        checked={false}
        onChange={() => {}}
        description="You must accept to continue"
      />
    )
    expect(
      screen.getByText("You must accept to continue")
    ).toBeInTheDocument()
  })

  it("renders an error message", () => {
    render(
      <CheckboxField
        label="Accept terms"
        checked={false}
        onChange={() => {}}
        error="Required"
      />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Required")
  })
})
