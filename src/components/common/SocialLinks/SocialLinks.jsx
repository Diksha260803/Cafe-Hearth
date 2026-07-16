import { Camera, MessageCircle, Music2 } from "lucide-react"
import { cafeInfo } from "../../../data/cafeInfo"
import styles from "./SocialLinks.module.css"

function SocialLinks() {
  return (
    <div className={styles.links}>
      <a href={cafeInfo.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
        <Camera size={18} />
      </a>
      <a href={cafeInfo.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
        <MessageCircle size={18} />
      </a>
      <a href={cafeInfo.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">
        <Music2 size={18} />
      </a>
    </div>
  )
}

export default SocialLinks
