import { CakeSlice, Coffee, Croissant, GlassWater, Leaf, Moon, Sandwich, UtensilsCrossed } from "lucide-react"
import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import Button from "../../common/Button/Button"
import { featuredCategoryCards } from "../../../data/categoryData"
import styles from "./FeaturedCategories.module.css"

const iconMap = {
  Coffee,
  Croissant,
  UtensilsCrossed,
  GlassWater,
  CakeSlice,
  Leaf,
  Sandwich,
  Moon
}

function FeaturedCategories() {
  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="What We Serve"
          title="Thoughtful flavors for slow mornings and lively evenings."
          description="From polished coffee classics to easy sharing plates, the menu stays warm, familiar, and fresh."
        />
        <div className={styles.grid}>
          {featuredCategoryCards.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <article key={item.title} className={styles.card}>
                <span className={styles.iconWrap} aria-hidden="true">
                  <Icon size={18} />
                </span>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
                <Button to="/menu" variant="ghost" className={styles.cta} aria-label={`Browse menu items from ${item.title}`}>
                  Browse Menu
                </Button>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default FeaturedCategories
