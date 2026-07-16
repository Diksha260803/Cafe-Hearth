import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import Button from "../../common/Button/Button"
import { menuItems } from "../../../data/menuData"
import MenuItemCard from "../../menu/MenuItemCard/MenuItemCard"
import styles from "../HomeSections.module.css"

function FeaturedMenu() {
  const items = menuItems.slice(0, 8)
  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="Featured Menu"
          title="Favorite orders that move from coffee breaks to shared dinners."
          description="Prices live in a separate data file so your team can update the menu without touching the presentation layer."
        />
        <div className={styles.menuGrid}>
          {items.map((item) => <MenuItemCard key={item.id} item={item} />)}
        </div>
        <div style={{ marginTop: "1.5rem" }}>
          <Button to="/menu" variant="ghost">View Full Menu</Button>
        </div>
      </Container>
    </section>
  )
}

export default FeaturedMenu
