"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ZodFieldError,
  type ZodFieldErrorProps,
} from "@/components/common/forms/ZodFieldError"
import { useFieldIds } from "@/components/common/forms/field-utils"

export type TextareaFieldProps = {
  label?: string
  value: string
  onChange: (value: string) => void
  error?: ZodFieldErrorProps["error"]
  rows?: number
  className?: string
} & Omit<
  React.ComponentProps<"textarea">,
  "value" | "onChange" | "className" | "id" | "rows"
> & { id?: string }

/** Multiline text input mirroring the TextField prop shape, with a `rows` prop. */
export function TextareaField({
  label,
  value,
  onChange,
  error,
  rows = 4,
  className,
  id,
  ...textareaProps
}: TextareaFieldProps) {
  const { fieldId, errorId } = useFieldIds(id)
  const hasError = Boolean(error)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? <Label htmlFor={fieldId}>{label}</Label> : null}
      <Textarea
        id={fieldId}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? errorId : undefined}
        {...textareaProps}
      />
      <ZodFieldError id={errorId} error={error} />
    </div>
  )
}
