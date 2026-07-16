import styles from "./MenuFilters.module.css"

function MenuFilters({ popularOnly, vegetarianOnly, onPopularChange, onVegetarianChange }) {
  return (
    <div className={styles.filters}>
      <label>
        <input type="checkbox" checked={popularOnly} onChange={(event) => onPopularChange(event.target.checked)} />
        Popular only
      </label>
      <label>
        <input type="checkbox" checked={vegetarianOnly} onChange={(event) => onVegetarianChange(event.target.checked)} />
        Vegetarian only
      </label>
    </div>
  )
}

export default MenuFilters
