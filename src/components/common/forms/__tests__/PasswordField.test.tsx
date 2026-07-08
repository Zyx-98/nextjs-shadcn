import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { PasswordField } from "@/components/common/forms/PasswordField"

describe("PasswordField", () => {
  it("renders the label and masks the value by default", () => {
    render(<PasswordField label="Password" value="secret" onChange={() => {}} />)
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password"
    )
  })

  it("toggles visibility when the show/hide button is clicked", async () => {
    render(<PasswordField label="Password" value="secret" onChange={() => {}} />)
    const input = screen.getByLabelText("Password")
    expect(input).toHaveAttribute("type", "password")

    await userEvent.click(screen.getByRole("button", { name: "Show password" }))
    expect(input).toHaveAttribute("type", "text")

    await userEvent.click(screen.getByRole("button", { name: "Hide password" }))
    expect(input).toHaveAttribute("type", "password")
  })

  it("calls onChange when typing", async () => {
    const onChange = vi.fn()
    render(<PasswordField label="Password" value="" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText("Password"), "a")
    expect(onChange).toHaveBeenCalledWith("a")
  })

  it("renders an error message", () => {
    render(
      <PasswordField
        label="Password"
        value=""
        onChange={() => {}}
        error="Required"
      />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Required")
  })
})
