import ResponsiveImage from "../../media/ResponsiveImage/ResponsiveImage"
import styles from "./GalleryItem.module.css"

function GalleryItem({ item, onOpen, priority = false }) {
  return (
    <button type="button" className={styles.card} onClick={onOpen} aria-label={`View ${item.title}`}>
      <ResponsiveImage src={item.image} alt={item.alt} ratio="4 / 3.2" priority={priority} caption={`Replace with ${item.fileName}`} />
      <div className={styles.overlay}>
        <p className="eyebrow">{item.category}</p>
        <h3>{item.title}</h3>
        <span>View Gallery</span>
      </div>
    </button>
  )
}

export default GalleryItem
