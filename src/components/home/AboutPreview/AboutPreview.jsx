import { Check } from "lucide-react"
import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import Button from "../../common/Button/Button"
import ResponsiveImage from "../../media/ResponsiveImage/ResponsiveImage"
import { getImageAsset } from "../../../utils/media"
import styles from "../HomeSections.module.css"

const interiorImage = getImageAsset("cafe-interior.jpg")
const highlights = ["Fresh ingredients", "Relaxed atmosphere", "Friendly service"]

function AboutPreview() {
  return (
    <section className="section">
      <Container className={styles.grid2}>
        <ResponsiveImage
          src={interiorImage}
          alt="Warm cafe interior with an inviting atmosphere."
          ratio="4 / 3.6"
          caption="Replace with cafe-interior.jpg"
        />
        <div className={styles.contentBlock}>
          <SectionHeading
            eyebrow="About Hearth"
            title="More Than a Cafe"
            description="Hearth Cafe is a welcoming space where carefully prepared food, quality coffee, and a comfortable atmosphere come together."
          />
          {highlights.map((item) => (
            <div className={styles.inlineInfo} key={item}>
              <Check size={18} color="var(--color-caramel)" />
              <span>{item}</span>
            </div>
          ))}
          <Button to="/about" variant="ghost">Our Story</Button>
        </div>
      </Container>
    </section>
  )
}

export default AboutPreview
