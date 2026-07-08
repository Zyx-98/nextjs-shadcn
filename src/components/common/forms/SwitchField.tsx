"use client"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  ZodFieldError,
  type ZodFieldErrorProps,
} from "@/components/common/forms/ZodFieldError"
import { useFieldIds } from "@/components/common/forms/field-utils"

export type SwitchFieldProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  description?: string
  error?: ZodFieldErrorProps["error"]
  className?: string
  id?: string
}

/** Boolean toggle with inline label, optional description, and error. */
export function SwitchField({
  label,
  checked,
  onChange,
  description,
  error,
  className,
  id,
}: SwitchFieldProps) {
  const { fieldId, errorId } = useFieldIds(id)
  const descriptionId = `${fieldId}-description`
  const hasError = Boolean(error)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center gap-2">
        <Switch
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
