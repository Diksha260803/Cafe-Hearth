import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useEffect, useRef } from "react"
import ResponsiveImage from "../../media/ResponsiveImage/ResponsiveImage"
import { useBodyScrollLock } from "../../../hooks/useBodyScrollLock"
import { useFocusTrap } from "../../../hooks/useFocusTrap"
import styles from "./Lightbox.module.css"

function Lightbox({ items, activeIndex, onClose, onChange }) {
  const ref = useRef(null)
  const isOpen = activeIndex >= 0
  const item = items[activeIndex]
  useBodyScrollLock(isOpen)
  useFocusTrap(ref, isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowRight") onChange((activeIndex + 1) % items.length)
      if (event.key === "ArrowLeft") onChange((activeIndex - 1 + items.length) % items.length)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [activeIndex, isOpen, items.length, onChange, onClose])

  if (!isOpen || !item) return null

  return (
    <div className={styles.overlay} role="presentation">
      <div ref={ref} className={styles.panel} role="dialog" aria-modal="true" aria-label={item.title}>
        <div className={styles.toolbar}>
          <div>
            <p className="eyebrow">{item.category}</p>
            <h3>{item.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close lightbox">
            <X size={18} />
          </button>
        </div>
        <ResponsiveImage src={item.image} alt={item.alt} ratio="16 / 10" caption={`Replace with ${item.fileName}`} />
        <p>{item.caption}</p>
        <div className={styles.controls}>
          <button type="button" onClick={() => onChange((activeIndex - 1 + items.length) % items.length)}>
            <ChevronLeft size={18} /> Previous
          </button>
          <button type="button" onClick={() => onChange((activeIndex + 1) % items.length)}>
            Next <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Lightbox
