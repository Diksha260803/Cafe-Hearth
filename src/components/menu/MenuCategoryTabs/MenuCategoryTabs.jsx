import styles from "./MenuCategoryTabs.module.css"

function MenuCategoryTabs({ categories, activeCategory, onChange }) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Menu categories">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={activeCategory === category}
          className={`${styles.tab} ${activeCategory === category ? styles.active : ""}`.trim()}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default MenuCategoryTabs
