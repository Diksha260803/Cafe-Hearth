import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import ResponsiveImage from "../../media/ResponsiveImage/ResponsiveImage"
import { getImageAsset } from "../../../utils/media"
import styles from "../HomeSections.module.css"

const pourImage = getImageAsset("coffee-pour.jpg")
const stats = [
  "Freshly prepared daily",
  "Quality ingredients",
  "Friendly service",
  "Comfortable seating"
]

function CoffeeStory() {
  return (
    <section className="section">
      <Container className={styles.grid2}>
        <div className={styles.contentBlock}>
          <SectionHeading
            eyebrow="Coffee Story"
            title="Freshly Poured, Thoughtfully Made"
            description="Drinks are prepared fresh, paced with care, and served in a setting designed to help people settle in."
          />
          <div className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat} className={styles.statCard}>
                <strong>{stat}</strong>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveImage
          src={pourImage}
          alt="Coffee being poured carefully into a glass."
          ratio="4 / 4.5"
          caption="Replace with coffee-pour.jpg"
        />
      </Container>
    </section>
  )
}

export default CoffeeStory
