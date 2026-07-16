import Container from "../../components/common/Container/Container"
import PageHero from "../../components/common/PageHero/PageHero"
import ContactForm from "../../components/forms/ContactForm/ContactForm"
import ReservationForm from "../../components/forms/ReservationForm/ReservationForm"
import OpeningHours from "../../components/common/OpeningHours/OpeningHours"
import SocialLinks from "../../components/common/SocialLinks/SocialLinks"
import { cafeInfo } from "../../data/cafeInfo"
import { useDocumentMeta } from "../../hooks/useDocumentMeta"
import styles from "./Contact.module.css"

function Contact() {
  useDocumentMeta({
    title: "Contact | Hearth Cafe",
    description: "Contact Hearth Cafe, review opening hours, and submit a reservation request.",
    path: "/contact"
  })

  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch, plan a visit, or hold a table." description="Reach out for a reservation, a casual meet-up, or a coffee stop that turns into a longer stay." />
      <section className="section">
        <Container className={styles.grid}>
          <div className={styles.card}>
            <span className="eyebrow">Visit Hearth</span>
            <h2>Contact Information</h2>
            <p>{cafeInfo.address}</p>
            <p>{cafeInfo.phone}</p>
            <p>{cafeInfo.email}</p>
            <OpeningHours />
            <SocialLinks />
            <div className={styles.map}>Map and directions placeholder. Update with your live embed or location visual.</div>
          </div>
          <div className={styles.stack}>
            <div className={styles.card}>
              <span className="eyebrow">Say Hello</span>
              <h2>Send a Message</h2>
              <ContactForm />
            </div>
            <div className={styles.card}>
              <span className="eyebrow">Reserve Ahead</span>
              <h2>Reserve a Table</h2>
              <ReservationForm />
            </div>
            <div className={styles.card}>
              <span className="eyebrow">Plan Your Visit</span>
              <h2>Frequently Asked Questions</h2>
              <div className={styles.faq}>
                <div><strong>Do you take same-day reservations?</strong><p>Yes. The reservation form is structured to support quick same-day requests and future live booking integration.</p></div>
                <div><strong>Can groups reserve tables?</strong><p>Absolutely. Use the guest count field for larger parties, casual gatherings, or weekend catch-ups.</p></div>
                <div><strong>Is the cafe family friendly?</strong><p>The atmosphere is intentionally comfortable for friends, families, students, and relaxed meetings.</p></div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

export default Contact
