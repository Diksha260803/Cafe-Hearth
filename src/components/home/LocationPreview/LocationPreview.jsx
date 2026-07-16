import { Mail, MapPin, Phone } from "lucide-react"
import Container from "../../common/Container/Container"
import SectionHeading from "../../common/SectionHeading/SectionHeading"
import OpeningHours from "../../common/OpeningHours/OpeningHours"
import SocialLinks from "../../common/SocialLinks/SocialLinks"
import Button from "../../common/Button/Button"
import { cafeInfo } from "../../../data/cafeInfo"
import styles from "./LocationPreview.module.css"

function LocationPreview() {
  return (
    <section className="section">
      <Container className={styles.layout}>
        <div className={styles.content}>
          <div className={styles.intro}>
            <SectionHeading
              eyebrow="Visit Us"
              title="Your favorite table is waiting in Pune."
              description="Find us in the heart of Pune for freshly brewed coffee, comforting food, and relaxed moments throughout the day."
            />
          </div>
          <div className={styles.detailsCard}>
            <div className={styles.detailRows}>
              <div className={styles.detailRow}>
                <MapPin size={18} />
                <span>{cafeInfo.address}</span>
              </div>
              <div className={styles.detailRow}>
                <Phone size={18} />
                <a href={`tel:${cafeInfo.phone.replace(/\s+/g, "")}`}>{cafeInfo.phone}</a>
              </div>
              <div className={styles.detailRow}>
                <Mail size={18} />
                <a href={`mailto:${cafeInfo.email}`}>{cafeInfo.email}</a>
              </div>
            </div>
            <OpeningHours />
            <SocialLinks />
          </div>
        </div>
        <div className={styles.mapCard}>
          <iframe
            className={styles.map}
            src={cafeInfo.mapEmbedUrl}
            title="Hearth Cafe location in Pune, Maharashtra"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <Button
            href={cafeInfo.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapAction}
          >
            Open in Google Maps
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default LocationPreview
