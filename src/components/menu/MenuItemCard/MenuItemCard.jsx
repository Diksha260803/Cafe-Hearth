import { Leaf, Sparkles } from "lucide-react"
import { formatPrice } from "../../../utils/formatPrice"
import styles from "./MenuItemCard.module.css"

function MenuItemCard({ item }) {
  return (
    <article className={styles.card}>
      <div className={styles.meta}>
        <div>
          <p className="eyebrow">{item.category}</p>
          <h3>{item.name}</h3>
        </div>
        <strong>{formatPrice(item.price)}</strong>
      </div>
      <p>{item.description}</p>
      <div className={styles.badges}>
        {item.badge ? <span className={styles.badge}>{item.badge}</span> : null}
        {item.popular ? <span className={styles.badge}><Sparkles size={14} /> Popular</span> : null}
        {item.vegetarian ? <span className={styles.badge}><Leaf size={14} /> Vegetarian</span> : null}
      </div>
    </article>
  )
}

export default MenuItemCard
