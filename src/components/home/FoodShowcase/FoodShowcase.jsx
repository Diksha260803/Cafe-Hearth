import Container from "../../common/Container/Container"
import Button from "../../common/Button/Button"
import ResponsiveImage from "../../media/ResponsiveImage/ResponsiveImage"
import { getImageAsset } from "../../../utils/media"
import styles from "../HomeSections.module.css"

const foodImage = getImageAsset("food-and-drinks.jpg")

function FoodShowcase() {
  return (
    <section className="section">
      <Container className={styles.grid2}>
        <ResponsiveImage
          src={foodImage}
          alt="Cafe favorites including pizza, fries, burgers, and colorful drinks."
          ratio="4 / 3.5"
          caption="Replace with food-and-drinks.jpg"
        />
        <div className={styles.contentBlock}>
          <span className="eyebrow">Cafe Favorites</span>
          <h2>Sharing meals, casual dining, and drinks worth staying for.</h2>
          <p>
            The food program balances comfort and energy with plates that work for quick lunches,
            relaxed evenings, and group tables full of small moments.
          </p>
          <div className={styles.stats}>
            {["Sharing meals", "Refreshing beverages", "Comfort favorites", "Casual dining"].map((item) => (
              <div className={styles.statCard} key={item}>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
          <Button to="/menu">Discover Our Favorites</Button>
        </div>
      </Container>
    </section>
  )
}

export default FoodShowcase
