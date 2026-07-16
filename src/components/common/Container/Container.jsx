import styles from "./Container.module.css"

function Container({ as: Tag = "div", className = "", children }) {
  return <Tag className={`${styles.container} ${className}`.trim()}>{children}</Tag>
}

export default Container
