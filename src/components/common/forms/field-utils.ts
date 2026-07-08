import { useId } from "react"

/**
 * Produces stable ids for a field's control and its error message so the two
 * can be wired together with aria-describedby. Callers may pass an explicit id.
 */
export function useFieldIds(explicitId?: string) {
  const generated = useId()
  const fieldId = explicitId ?? generated
  return { fieldId, errorId: `${fieldId}-error` }
}
