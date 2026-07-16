import Container from "../../common/Container/Container"
import { cafeInfo } from "../../../data/cafeInfo"
import styles from "./AnnouncementBar.module.css"

function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <Container className={styles.inner}>
        <p>{cafeInfo.announcement}</p>
        <span>{cafeInfo.tagline}</span>
      </Container>
    </div>
  )
}

export default AnnouncementBar
