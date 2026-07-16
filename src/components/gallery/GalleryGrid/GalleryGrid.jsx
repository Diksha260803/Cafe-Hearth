import GalleryItem from "../GalleryItem/GalleryItem"
import styles from "./GalleryGrid.module.css"

function GalleryGrid({ items, onOpen }) {
  return (
    <div className={styles.grid}>
      {items.map((item, index) => (
        <GalleryItem key={item.id} item={item} onOpen={() => onOpen(index)} priority={index < 2} />
      ))}
    </div>
  )
}

export default GalleryGrid
