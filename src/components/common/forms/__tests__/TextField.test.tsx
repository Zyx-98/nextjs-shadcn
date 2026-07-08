import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { TextField } from "@/components/common/forms/TextField"

describe("TextField", () => {
  it("renders the label associated with the input", () => {
    render(<TextField label="Name" value="" onChange={() => {}} />)
    expect(screen.getByLabelText("Name")).toBeInTheDocument()
  })

  it("reflects the controlled value", () => {
    render(<TextField label="Name" value="Ada" onChange={() => {}} />)
    expect(screen.getByLabelText("Name")).toHaveValue("Ada")
  })

  it("calls onChange with the typed character", async () => {
    const onChange = vi.fn()
    render(<TextField label="Name" value="" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText("Name"), "x")
    expect(onChange).toHaveBeenCalledWith("x")
  })

  it("renders an error message and marks the input invalid", () => {
    render(
      <TextField label="Name" value="" onChange={() => {}} error="Required" />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Required")
    expect(screen.getByLabelText("Name")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })

  it("accepts an array of zod issues for the error", () => {
    render(
      <TextField
        label="Name"
        value=""
        onChange={() => {}}
        error={[{ message: "Too short" }]}
      />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Too short")
  })

  it("forwards native input props like placeholder", () => {
    render(
      <TextField
        label="Name"
        value=""
        onChange={() => {}}
        placeholder="Your name"
      />
    )
    expect(screen.getByPlaceholderText("Your name")).toBeInTheDocument()
  })
})
