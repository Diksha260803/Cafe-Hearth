import styles from "./SectionHeading.module.css"

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={styles.header} style={{ textAlign: align }}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  )
}

export default SectionHeading
