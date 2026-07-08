import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { SelectField } from "@/components/common/forms/SelectField"

const options = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
]

describe("SelectField", () => {
  it("renders the label and placeholder", () => {
    render(
      <SelectField
        label="Fruit"
        value=""
        onChange={() => {}}
        options={options}
        placeholder="Pick one"
      />
    )
    expect(screen.getByText("Fruit")).toBeInTheDocument()
    expect(screen.getByText("Pick one")).toBeInTheDocument()
  })

  it("shows the selected option's label", () => {
    render(
      <SelectField
        label="Fruit"
        value="banana"
        onChange={() => {}}
        options={options}
      />
    )
    expect(screen.getByText("Banana")).toBeInTheDocument()
  })

  it("calls onChange when an option is selected", async () => {
    const onChange = vi.fn()
    render(
      <SelectField
        label="Fruit"
        value=""
        onChange={onChange}
        options={options}
      />
    )
    await userEvent.click(screen.getByRole("combobox"))
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }))
    expect(onChange).toHaveBeenCalledWith("apple")
  })

  it("renders an error message and marks the trigger invalid", () => {
    render(
      <SelectField
        label="Fruit"
        value=""
        onChange={() => {}}
        options={options}
        error="Required"
      />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Required")
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })
})
