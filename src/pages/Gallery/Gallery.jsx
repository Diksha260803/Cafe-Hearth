import { useMemo, useState } from "react"
import Container from "../../components/common/Container/Container"
import PageHero from "../../components/common/PageHero/PageHero"
import GalleryGrid from "../../components/gallery/GalleryGrid/GalleryGrid"
import Lightbox from "../../components/gallery/Lightbox/Lightbox"
import { galleryItems } from "../../data/galleryData"
import { useDocumentMeta } from "../../hooks/useDocumentMeta"
import styles from "./Gallery.module.css"

const filters = ["All", "Coffee", "Food", "Interior", "Moments"]

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [activeIndex, setActiveIndex] = useState(-1)
  useDocumentMeta({
    title: "Gallery | Hearth Cafe",
    description: "Explore coffee, food, interior, and atmosphere images from Hearth Cafe.",
    path: "/gallery"
  })

  const filteredItems = useMemo(() => (
    activeFilter === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter)
  ), [activeFilter])

  return (
    <>
      <PageHero eyebrow="Gallery" title="A balanced gallery with filters, captions, and keyboard-friendly lightbox controls." description="The layout uses CSS Grid rather than brittle masonry so it stays dependable across device sizes." />
      <section className="section">
        <Container className={styles.page}>
          <div className={styles.filters}>
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? styles.active : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <GalleryGrid items={filteredItems} onOpen={setActiveIndex} />
          <Lightbox items={filteredItems} activeIndex={activeIndex} onClose={() => setActiveIndex(-1)} onChange={setActiveIndex} />
        </Container>
      </section>
    </>
  )
}

export default Gallery
