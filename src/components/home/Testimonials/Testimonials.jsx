import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import TestimonialCard from "../../common/TestimonialCard/TestimonialCard"
import { testimonials } from "../../../data/testimonialsData"
import styles from "../HomeSections.module.css"

function Testimonials() {
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="Realistic sample guest impressions, ready to edit later." />
        <div className={styles.testimonialGrid}>
          {testimonials.map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} />)}
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
