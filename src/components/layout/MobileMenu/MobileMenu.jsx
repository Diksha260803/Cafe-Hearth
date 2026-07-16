import { X } from "lucide-react"
import { NavLink } from "react-router-dom"
import { useRef } from "react"
import { motion } from "framer-motion"
import { navigationLinks } from "../../../data/navigationData"
import { useBodyScrollLock } from "../../../hooks/useBodyScrollLock"
import { useOutsideClick } from "../../../hooks/useOutsideClick"
import { useFocusTrap } from "../../../hooks/useFocusTrap"
import Button from "../../common/Button/Button"
import styles from "./MobileMenu.module.css"

function MobileMenu({ isOpen, onClose, onReserve }) {
  const ref = useRef(null)
  useBodyScrollLock(isOpen)
  useOutsideClick(ref, onClose, isOpen)
  useFocusTrap(ref, isOpen)

  if (!isOpen) return null

  return (
    <div className={styles.panel} role="presentation">
      <motion.div
        ref={ref}
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        initial={{ x: 24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 24, opacity: 0 }}
      >
        <div className={styles.header}>
          <strong>Hearth Cafe</strong>
          <button type="button" onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className={styles.links}>
          {navigationLinks.map((item) => (
            <NavLink key={item.path} to={item.path} onClick={onClose}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Button onClick={() => { onReserve(); onClose() }}>Reserve a Table</Button>
      </motion.div>
    </div>
  )
}

export default MobileMenu
