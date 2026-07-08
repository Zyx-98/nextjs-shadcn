import { cn } from "@/lib/utils"

export type ZodFieldErrorProps = {
  /**
   * The error to display. Accepts a plain string, or the array of issues that
   * TanStack Form surfaces from a Zod validator (each item may be a string or
   * an object with a `message`). Falsy / empty values render nothing.
   */
  error?: string | Array<string | { message?: string } | undefined> | null
  className?: string
  id?: string
}

/** Normalizes TanStack Form's error shape (string | issue[]) into one message. */
function resolveMessage(error: ZodFieldErrorProps["error"]): string | null {
  if (!error) {
    return null
  }
  if (typeof error === "string") {
    return error.trim() || null
  }
  for (const issue of error) {
    if (!issue) {
      continue
    }
    const message = typeof issue === "string" ? issue : issue.message
    if (message && message.trim()) {
      return message
    }
  }
  return null
}

/**
 * Renders a single validation message beneath a form field. Shared by every
 * field wrapper so error presentation stays consistent.
 */
export function ZodFieldError({ error, className, id }: ZodFieldErrorProps) {
  const message = resolveMessage(error)
  if (!message) {
    return null
  }
  return (
    <p
      id={id}
      role="alert"
      className={cn("text-sm text-destructive", className)}
    >
      {message}
    </p>
  )
}
