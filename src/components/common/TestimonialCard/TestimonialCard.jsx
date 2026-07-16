import { Star } from "lucide-react"
import styles from "./TestimonialCard.module.css"

function TestimonialCard({ testimonial }) {
  return (
    <article className={styles.card}>
      <div className={styles.stars} aria-label={`${testimonial.rating} star rating`}>
        {Array.from({ length: testimonial.rating }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}
      </div>
      <p>"{testimonial.quote}"</p>
      <div>
        <strong>{testimonial.name}</strong>
        <p>{testimonial.type}</p>
      </div>
    </article>
  )
}

export default TestimonialCard
