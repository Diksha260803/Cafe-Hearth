import Container from "../Container/Container"
import styles from "./PageHero.module.css"

function PageHero({ eyebrow, title, description }) {
  return (
    <header className={styles.hero}>
      <Container>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        <p>{description}</p>
      </Container>
    </header>
  )
}

export default PageHero
