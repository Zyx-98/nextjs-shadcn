import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ComboboxField } from "@/components/common/forms/ComboboxField"

const options = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
]

describe("ComboboxField", () => {
  it("renders the label and placeholder", () => {
    render(
      <ComboboxField
        label="Fruit"
        value=""
        onChange={() => {}}
        options={options}
        placeholder="Pick a fruit"
      />
    )
    expect(screen.getByText("Fruit")).toBeInTheDocument()
    expect(screen.getByText("Pick a fruit")).toBeInTheDocument()
  })

  it("shows the selected option label on the trigger", () => {
    render(
      <ComboboxField
        label="Fruit"
        value="banana"
        onChange={() => {}}
        options={options}
      />
    )
    expect(
      screen.getByRole("combobox", { name: /fruit/i })
    ).toHaveTextContent("Banana")
  })

  it("opens and selects an option", async () => {
    const onChange = vi.fn()
    render(
      <ComboboxField
        label="Fruit"
        value=""
        onChange={onChange}
        options={options}
      />
    )
    await userEvent.click(screen.getByRole("combobox"))
    await userEvent.click(await screen.findByText("Apple"))
    expect(onChange).toHaveBeenCalledWith("apple")
  })

  it("renders an error message", () => {
    render(
      <ComboboxField
        label="Fruit"
        value=""
        onChange={() => {}}
        options={options}
        error="Required"
      />
    )
    expect(screen.getByRole("alert")).toHaveTextContent("Required")
  })
})
