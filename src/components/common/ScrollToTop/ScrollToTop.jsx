import { ArrowUp } from "lucide-react"
import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { useScrollPosition } from "../../../hooks/useScrollPosition"
import styles from "./ScrollToTop.module.css"

function ScrollToTop() {
  const location = useLocation()
  const scrollY = useScrollPosition()
  const isVisible = scrollY >= 300

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [location.pathname])

  return (
    <button
      type="button"
      className={`${styles.button} ${isVisible ? styles.visible : styles.hidden}`.trim()}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp size={21} strokeWidth={2.2} />
    </button>
  )
}

export default ScrollToTop
