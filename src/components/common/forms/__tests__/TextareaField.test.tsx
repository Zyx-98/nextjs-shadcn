import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { TextareaField } from "@/components/common/forms/TextareaField"

describe("TextareaField", () => {
  it("renders the label associated with the textarea", () => {
    render(<TextareaField label="Bio" value="" onChange={() => {}} />)
    expect(screen.getByLabelText("Bio")).toBeInTheDocument()
  })

  it("defaults to 4 rows and honours a custom rows prop", () => {
    const { rerender } = render(
      <TextareaField label="Bio" value="" onChange={() => {}} />
    )
    expect(screen.getByLabelText("Bio")).toHaveAttribute("rows", "4")

    rerender(<TextareaField label="Bio" value="" onChange={() => {}} rows={8} />)
    expect(screen.getByLabelText("Bio")).toHaveAttribute("rows", "8")
  })

  it("reflects the controlled value and calls onChange", async () => {
    const onChange = vi.fn()
    render(<TextareaField label="Bio" value="hi" onChange={onChange} />)
    const textarea = screen.getByLabelText("Bio")
    expect(textarea).toHaveValue("hi")

    await userEvent.type(textarea, "!")
    expect(onChange).toHaveBeenCalledWith("hi!")
  })

  it("renders an error and marks the field invalid", () => {
    render(
      <TextareaField label="Bio" value="" onChange={() => {}} error="Required" />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Required")
    expect(screen.getByLabelText("Bio")).toHaveAttribute("aria-invalid", "true")
  })
})
