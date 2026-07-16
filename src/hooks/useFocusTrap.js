import { useEffect } from "react"

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export const useFocusTrap = (ref, active) => {
  useEffect(() => {
    if (!active || !ref.current) return undefined

    const element = ref.current
    const items = Array.from(element.querySelectorAll(FOCUSABLE))
    const first = items[0]
    const last = items[items.length - 1]
    first?.focus()

    const handleKeyDown = (event) => {
      if (event.key !== "Tab" || items.length === 0) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    element.addEventListener("keydown", handleKeyDown)
    return () => element.removeEventListener("keydown", handleKeyDown)
  }, [active, ref])
}
