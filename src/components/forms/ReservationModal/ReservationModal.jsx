import { X } from "lucide-react"
import { useEffect, useRef } from "react"
import ReservationForm from "../ReservationForm/ReservationForm"
import { useBodyScrollLock } from "../../../hooks/useBodyScrollLock"
import { useOutsideClick } from "../../../hooks/useOutsideClick"
import { useFocusTrap } from "../../../hooks/useFocusTrap"
import styles from "./ReservationModal.module.css"

function ReservationModal({ isOpen, onClose }) {
  const ref = useRef(null)
  useBodyScrollLock(isOpen)
  useOutsideClick(ref, onClose, isOpen)
  useFocusTrap(ref, isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className={styles.overlay} role="presentation">
      <div ref={ref} className={styles.panel} role="dialog" aria-modal="true" aria-label="Reserve a table">
        <div className={styles.header}>
          <div>
            <span className="eyebrow">Reservation</span>
            <h2>Your Table Is Waiting</h2>
            <p>Join us for coffee, a relaxed meal, or an evening with friends.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close reservation form">
            <X size={18} />
          </button>
        </div>
        <ReservationForm />
      </div>
    </div>
  )
}

export default ReservationModal
