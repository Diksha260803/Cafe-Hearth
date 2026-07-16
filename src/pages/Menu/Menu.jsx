import { useMemo, useState } from "react"
import Container from "../../components/common/Container/Container"
import PageHero from "../../components/common/PageHero/PageHero"
import MenuItemCard from "../../components/menu/MenuItemCard/MenuItemCard"
import MenuCategoryTabs from "../../components/menu/MenuCategoryTabs/MenuCategoryTabs"
import MenuSearch from "../../components/menu/MenuSearch/MenuSearch"
import MenuFilters from "../../components/menu/MenuFilters/MenuFilters"
import { menuCategories, menuItems } from "../../data/menuData"
import { useDocumentMeta } from "../../hooks/useDocumentMeta"
import styles from "./Menu.module.css"

function Menu() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [popularOnly, setPopularOnly] = useState(false)
  const [vegetarianOnly, setVegetarianOnly] = useState(false)

  useDocumentMeta({
    title: "Menu | Hearth Cafe",
    description: "Browse coffee, breakfast, mains, snacks, cold drinks, and desserts at Hearth Cafe.",
    path: "/menu"
  })

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory
      const matchesSearch = `${item.name} ${item.description}`.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPopular = !popularOnly || item.popular
      const matchesVegetarian = !vegetarianOnly || item.vegetarian
      return matchesCategory && matchesSearch && matchesPopular && matchesVegetarian
    })
  }, [activeCategory, popularOnly, searchTerm, vegetarianOnly])

  return (
    <>
      <PageHero eyebrow="Hearth Menu" title="A complete menu built for editing as your offerings grow." description="Prices, categories, and dietary tags live in shared data files for quick content updates." />
      <section className="section">
        <Container className={styles.controls}>
          <MenuCategoryTabs categories={menuCategories} activeCategory={activeCategory} onChange={setActiveCategory} />
          <div className={styles.filterRow}>
            <MenuSearch value={searchTerm} onChange={setSearchTerm} />
            <MenuFilters
              popularOnly={popularOnly}
              vegetarianOnly={vegetarianOnly}
              onPopularChange={setPopularOnly}
              onVegetarianChange={setVegetarianOnly}
            />
          </div>
          {filteredItems.length ? (
            <div className={styles.grid}>
              {filteredItems.map((item) => <MenuItemCard key={item.id} item={item} />)}
            </div>
          ) : (
            <div className={styles.empty}>
              <h2>No menu items matched that search.</h2>
              <p>Try a broader keyword or clear one of the filters.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}

export default Menu
