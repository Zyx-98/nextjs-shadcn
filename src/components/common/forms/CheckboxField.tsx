"use client"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  ZodFieldError,
  type ZodFieldErrorProps,
} from "@/components/common/forms/ZodFieldError"
import { useFieldIds } from "@/components/common/forms/field-utils"

export type CheckboxFieldProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  description?: string
  error?: ZodFieldErrorProps["error"]
  className?: string
  id?: string
}

/** Boolean checkbox with inline label, optional description, and error. */
export function CheckboxField({
  label,
  checked,
  onChange,
  description,
  error,
  className,
  id,
}: CheckboxFieldProps) {
  const { fieldId, errorId } = useFieldIds(id)
  const descriptionId = `${fieldId}-description`
  const hasError = Boolean(error)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center gap-2">
        <Checkbox
          id={fieldId}
          checked={checked}
          onCheckedChange={(next) => onChange(next === true)}
          aria-invalid={hasError || undefined}
          aria-describedby={
            description ? descriptionId : hasError ? errorId : undefined
          }
        />
        <Label htmlFor={fieldId} className="font-normal">
          {label}
        </Label>
      </div>
      {description ? (
        <p id={descriptionId} className="text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
      <ZodFieldError id={errorId} error={error} />
    </div>
  )
}
