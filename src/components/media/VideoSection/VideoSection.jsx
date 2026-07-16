import ResponsiveImage from "../ResponsiveImage/ResponsiveImage"
import { useReducedMotion } from "../../../hooks/useReducedMotion"
import styles from "./VideoSection.module.css"

function VideoSection({ title, description, videoSrc, posterSrc, posterAlt }) {
  const reducedMotion = useReducedMotion()

  return (
    <div className={styles.wrap}>
      {videoSrc && !reducedMotion ? (
        <video
          className={styles.media}
          src={videoSrc}
          poster={posterSrc || ""}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      ) : (
        <div className={styles.media}>
          <ResponsiveImage src={posterSrc} alt={posterAlt} ratio="16 / 9" caption="Cafe ambience poster" />
        </div>
      )}
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className="eyebrow">Cafe Experience</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default VideoSection
