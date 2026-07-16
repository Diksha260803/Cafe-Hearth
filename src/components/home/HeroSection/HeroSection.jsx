import { motion } from "framer-motion"
import { ArrowRight, Clock3, Star } from "lucide-react"
import Container from "../../common/Container/Container"
import Button from "../../common/Button/Button"
import ResponsiveImage from "../../media/ResponsiveImage/ResponsiveImage"
import { getImageAsset } from "../../../utils/media"
import styles from "../HomeSections.module.css"

const heroImage = getImageAsset("iced-coffee-pastry.jpg")

function HeroSection() {
  return (
    <section className="section">
      <Container className={styles.splitHero}>
        <motion.div
          className={styles.heroPanel}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="eyebrow">Welcome to Hearth Cafe</span>
          <h1>Good Food, Great Coffee, and a Place That Feels Like Home.</h1>
          <p>
            Discover handcrafted drinks, comforting meals, and a warm space made for conversations,
            celebrations, and everyday moments.
          </p>
          <div className={styles.heroActions}>
            <Button to="/menu">
              Explore Our Menu
              <ArrowRight size={18} />
            </Button>
            <Button to="/contact" variant="secondary">Visit the Cafe</Button>
          </div>
          <div className={styles.heroMetrics}>
            <div className={styles.heroMetric}>
              <Clock3 size={18} />
              <strong>Open Daily</strong>
              <p>Fresh brews and all-day meals from morning to evening.</p>
            </div>
            <div className={styles.heroMetric}>
              <Star size={18} />
              <strong>Customer Loved</strong>
              <p>Comfort, quality, and warm service built into every visit.</p>
            </div>
          </div>
        </motion.div>
        <ResponsiveImage
          src={heroImage}
          alt="Iced coffee and pastry on a welcoming cafe table."
          ratio="4 / 4.5"
          priority
          caption="Replace with iced-coffee-pastry.jpg"
        />
      </Container>
    </section>
  )
}

export default HeroSection
