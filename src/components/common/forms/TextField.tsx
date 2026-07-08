"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ZodFieldError,
  type ZodFieldErrorProps,
} from "@/components/common/forms/ZodFieldError"
import { useFieldIds } from "@/components/common/forms/field-utils"

export type TextFieldProps = {
  label?: string
  value: string
  onChange: (value: string) => void
  error?: ZodFieldErrorProps["error"]
  className?: string
} & Omit<
  React.ComponentProps<"input">,
  "value" | "onChange" | "className" | "id"
> & { id?: string }

/**
 * Single-line text input wired to a controlled `value` / `onChange(string)`
 * pair. Establishes the prop shape shared by the other field wrappers.
 */
export function TextField({
  label,
  value,
  onChange,
  error,
  className,
  id,
  ...inputProps
}: TextFieldProps) {
  const { fieldId, errorId } = useFieldIds(id)
  const hasError = Boolean(error)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? <Label htmlFor={fieldId}>{label}</Label> : null}
      <Input
        id={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? errorId : undefined}
        {...inputProps}
      />
      <ZodFieldError id={errorId} error={error} />
    </div>
  )
}
