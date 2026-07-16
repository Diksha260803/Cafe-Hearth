import { useState } from "react"
import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import { galleryItems } from "../../../data/galleryData"
import GalleryGrid from "../../gallery/GalleryGrid/GalleryGrid"
import Lightbox from "../../gallery/Lightbox/Lightbox"

function GalleryPreview() {
  const [activeIndex, setActiveIndex] = useState(-1)

  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="Gallery Preview"
          title="Spaces, pours, and plates with a clear role in the story."
          description="Each supplied image is mapped to a purposeful section, then surfaced again in the gallery with captions."
        />
        <GalleryGrid items={galleryItems} onOpen={setActiveIndex} />
        <Lightbox items={galleryItems} activeIndex={activeIndex} onClose={() => setActiveIndex(-1)} onChange={setActiveIndex} />
      </Container>
    </section>
  )
}

export default GalleryPreview
