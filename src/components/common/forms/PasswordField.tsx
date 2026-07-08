"use client"

import * as React from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ZodFieldError,
  type ZodFieldErrorProps,
} from "@/components/common/forms/ZodFieldError"
import { useFieldIds } from "@/components/common/forms/field-utils"

export type PasswordFieldProps = {
  label?: string
  value: string
  onChange: (value: string) => void
  error?: ZodFieldErrorProps["error"]
  className?: string
} & Omit<
  React.ComponentProps<"input">,
  "value" | "onChange" | "className" | "id" | "type"
> & { id?: string }

/** Password input with a show/hide toggle, matching the TextField prop shape. */
export function PasswordField({
  label,
  value,
  onChange,
  error,
  className,
  id,
  ...inputProps
}: PasswordFieldProps) {
  const { fieldId, errorId } = useFieldIds(id)
  const [visible, setVisible] = React.useState(false)
  const hasError = Boolean(error)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? <Label htmlFor={fieldId}>{label}</Label> : null}
      <div className="relative">
        <Input
          id={fieldId}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : undefined}
          className="pr-10"
          {...inputProps}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute top-1/2 right-1 -translate-y-1/2"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      </div>
      <ZodFieldError id={errorId} error={error} />
    </div>
  )
}
