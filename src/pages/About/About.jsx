import Container from "../../components/common/Container/Container"
import PageHero from "../../components/common/PageHero/PageHero"
import SectionHeading from "../../components/common/SectionHeading/SectionHeading"
import Button from "../../components/common/Button/Button"
import ResponsiveImage from "../../components/media/ResponsiveImage/ResponsiveImage"
import { getImageAsset } from "../../utils/media"
import { useDocumentMeta } from "../../hooks/useDocumentMeta"
import styles from "./About.module.css"

const interiorImage = getImageAsset("cafe-interior.jpg")
const pourImage = getImageAsset("coffee-pour.jpg")

function About() {
  useDocumentMeta({
    title: "About | Hearth Cafe",
    description: "Learn about the story, values, and service philosophy behind Hearth Cafe.",
    path: "/about"
  })

  return (
    <>
      <PageHero eyebrow="Our Story" title="A neighborhood cafe shaped by comfort, care, and good pacing." description="Hearth Cafe is imagined as a warm, modern destination for coffee, conversation, and meals that feel quietly special." />
      <section className="section">
        <Container className={styles.grid}>
          <div>
            <SectionHeading
              eyebrow="Brand Story"
              title="Built to feel warm, modern, and welcoming."
              description="The space is designed around everyday rituals: easy breakfasts, afternoon pauses, and evenings that invite people to stay a little longer."
            />
            <div className={styles.cards}>
              <article className={styles.card}><h3>Mission</h3><p>Serve quality coffee and satisfying meals in a setting that feels open, calm, and approachable.</p></article>
              <article className={styles.card}><h3>Values</h3><p>Fresh preparation, thoughtful hospitality, and spaces that support both quiet mornings and shared evenings.</p></article>
              <article className={styles.card}><h3>Service Philosophy</h3><p>Friendly, attentive, and steady. Never rushed, never overdone.</p></article>
            </div>
          </div>
          <ResponsiveImage src={interiorImage} alt="Interior setting at Hearth Cafe." ratio="4 / 4.4" caption="Replace with cafe-interior.jpg" />
        </Container>
      </section>
      <section className="section">
        <Container className={styles.grid}>
          <ResponsiveImage src={pourImage} alt="Coffee being poured at Hearth Cafe." ratio="4 / 4.2" caption="Replace with coffee-pour.jpg" />
          <div>
            <SectionHeading eyebrow="Story Highlights" title="The day unfolds through coffee, comfort, and conversation." />
            <div className={styles.timeline}>
              <div className={styles.card}><strong>Morning Rhythm</strong><p>Breakfast, first coffees, and easy starts to the day.</p></div>
              <div className={styles.card}><strong>Afternoon Gatherings</strong><p>Casual meetings, light meals, and comfortable seating.</p></div>
              <div className={styles.card}><strong>Evening Warmth</strong><p>Shared plates, cool drinks, and slow conversations.</p></div>
            </div>
            <Button to="/contact">Plan Your Visit</Button>
          </div>
        </Container>
      </section>
    </>
  )
}

export default About
