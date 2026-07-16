import styles from "./ResponsiveImage.module.css"

function ResponsiveImage({ src, alt, ratio = "4 / 5", priority = false, caption, className = "" }) {
  return (
    <div className={`${styles.frame} ${className}`.trim()} style={{ aspectRatio: ratio }}>
      {src ? (
        <img
          className={styles.image}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      ) : (
        <div className={styles.fallback} aria-label={alt}>
          <div>
            <strong>{caption || "Add your local media file here"}</strong>
            <p>{alt}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ResponsiveImage
