"use client"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ZodFieldError,
  type ZodFieldErrorProps,
} from "@/components/common/forms/ZodFieldError"
import { useFieldIds } from "@/components/common/forms/field-utils"

export type SelectOption = {
  label: string
  value: string
}

export type SelectFieldProps = {
  label?: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  error?: ZodFieldErrorProps["error"]
  className?: string
  id?: string
}

/**
 * Native-style select built on the Radix Select primitive. Uses popper
 * positioning + z-[1000] + suppressed close-autofocus so it renders correctly
 * inside a (modal={false}) Dialog without stealing focus or portal conflicts.
 */
export function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  error,
  className,
  id,
}: SelectFieldProps) {
  const { fieldId, errorId } = useFieldIds(id)
  const hasError = Boolean(error)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? <Label htmlFor={fieldId}>{label}</Label> : null}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={fieldId}
          className="w-full"
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent
          position="popper"
          className="z-[1000]"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <ZodFieldError id={errorId} error={error} />
    </div>
  )
}
