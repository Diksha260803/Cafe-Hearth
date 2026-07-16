import { Menu } from "lucide-react"
import { NavLink } from "react-router-dom"
import { useEffect } from "react"
import Container from "../../common/Container/Container"
import Button from "../../common/Button/Button"
import { navigationLinks } from "../../../data/navigationData"
import { useScrollPosition } from "../../../hooks/useScrollPosition"
import styles from "./Navbar.module.css"

function Navbar({ onOpenMenu, onReserve, menuOpen }) {
  const scrollY = useScrollPosition()

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === "Escape" && menuOpen) onOpenMenu(false)
    }
    window.addEventListener("keydown", onEscape)
    return () => window.removeEventListener("keydown", onEscape)
  }, [menuOpen, onOpenMenu])

  return (
    <header className={`${styles.header} ${scrollY > 24 ? styles.solid : ""}`.trim()}>
      <Container className={styles.nav}>
        <NavLink className={styles.brand} to="/">
          Hearth Cafe
        </NavLink>
        <nav className={styles.links} aria-label="Primary">
          {navigationLinks.map((item) => (
            <NavLink key={item.path} to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.actions}>
          <Button className={styles.desktopButton} onClick={onReserve}>Reserve a Table</Button>
          <button
            type="button"
            className={styles.toggle}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => onOpenMenu(true)}
          >
            <Menu size={18} />
          </button>
        </div>
      </Container>
    </header>
  )
}

export default Navbar
