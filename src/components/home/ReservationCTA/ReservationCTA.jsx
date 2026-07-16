import Container from "../../common/Container/Container"
import Button from "../../common/Button/Button"
import styles from "../HomeSections.module.css"

function ReservationCTA({ onReserve }) {
  return (
    <section className="section">
      <Container>
        <div className={styles.heroPanel}>
          <span className="eyebrow">Reserve Ahead</span>
          <h2>Your Table Is Waiting</h2>
          <p>Join us for coffee, a relaxed meal, or an evening with friends.</p>
          <div className={styles.heroActions}>
            <Button onClick={onReserve}>Reserve a Table</Button>
            <Button to="/contact" variant="secondary">Get Directions</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ReservationCTA
