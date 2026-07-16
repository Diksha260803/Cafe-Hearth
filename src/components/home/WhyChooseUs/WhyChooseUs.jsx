import { Armchair, ChefHat, HeartHandshake, Sparkles } from "lucide-react"
import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import { whyChooseUs } from "../../../utils/constants"
import styles from "../HomeSections.module.css"

const iconMap = {
  ChefHat,
  Armchair,
  HeartHandshake,
  Sparkles
}

function WhyChooseUs() {
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Why Choose Us" title="A warm, polished cafe experience without the fuss." />
        <div className={styles.featureGrid}>
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <article key={item.title} className={styles.featureCard}>
                <Icon size={24} color="var(--color-caramel)" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseUs
