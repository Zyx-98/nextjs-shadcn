"use client"

import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  ZodFieldError,
  type ZodFieldErrorProps,
} from "@/components/common/forms/ZodFieldError"
import { useFieldIds } from "@/components/common/forms/field-utils"

export type ComboboxOption = {
  label: string
  value: string
}

export type ComboboxFieldProps = {
  label?: string
  value: string
  onChange: (value: string) => void
  options: ComboboxOption[]
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  error?: ZodFieldErrorProps["error"]
  className?: string
  id?: string
}

/**
 * Searchable single-select built on Popover + Command. Portal/scroll fixes are
 * applied so it behaves correctly when rendered inside a (modal={false}) Dialog.
 */
export function ComboboxField({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  searchPlaceholder = "Search…",
  emptyMessage = "No results found.",
  error,
  className,
  id,
}: ComboboxFieldProps) {
  const { fieldId, errorId } = useFieldIds(id)
  const [open, setOpen] = React.useState(false)
  const hasError = Boolean(error)
  const selected = options.find((option) => option.value === value)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? <Label htmlFor={fieldId}>{label}</Label> : null}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={fieldId}
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? errorId : undefined}
            className="w-full justify-between font-normal"
          >
            <span className={cn(!selected && "text-muted-foreground")}>
              {selected ? selected.label : placeholder}
            </span>
            <ChevronsUpDownIcon className="opacity-50" />
          </Button>
        </PopoverTrigger>
        {/*
          z-[1000] keeps the popover above the Dialog; preventing auto-focus on
          open/close avoids the focus-trap fight that closes a modal={false}
          Dialog when the Combobox opens.
        */}
        <PopoverContent
          className="w-(--radix-popover-trigger-width) z-[1000] p-0"
          align="start"
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            {/* Independent scroll container so the list doesn't fight the Dialog scroll lock. */}
            <CommandList className="max-h-[200px] overflow-y-auto overscroll-contain">
              <CommandEmpty>{emptyMessage}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => {
                      onChange(option.value === value ? "" : option.value)
                      setOpen(false)
                    }}
                  >
                    <CheckIcon
                      className={cn(
                        "mr-2 size-4",
                        option.value === value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <ZodFieldError id={errorId} error={error} />
    </div>
  )
}
