import { NavLink } from "react-router-dom"
import Container from "../../common/Container/Container"
import SocialLinks from "../../common/SocialLinks/SocialLinks"
import OpeningHours from "../../common/OpeningHours/OpeningHours"
import { cafeInfo } from "../../../data/cafeInfo"
import { navigationLinks } from "../../../data/navigationData"
import styles from "./Footer.module.css"

function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h3>Hearth Cafe</h3>
            <p>{cafeInfo.description}</p>
            <SocialLinks />
          </div>
          <div className={styles.links}>
            <h3>Explore</h3>
            {navigationLinks.map((link) => (
              <NavLink key={link.path} to={link.path}>{link.label}</NavLink>
            ))}
          </div>
          <div className={styles.links}>
            <h3>Visit</h3>
            <p>{cafeInfo.address}</p>
            <p>{cafeInfo.phone}</p>
            <p>{cafeInfo.email}</p>
          </div>
          <div className={styles.links}>
            <h3>Hours</h3>
            <OpeningHours />
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Hearth Cafe. All rights reserved.</p>
          <div>
            <a href="/">Privacy</a> <span>·</span> <a href="/">Accessibility</a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
