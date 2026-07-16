import { Link } from "react-router-dom"
import styles from "./Button.module.css"

function Button({ children, to, href, variant = "primary", className = "", ...props }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`.trim()
  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
