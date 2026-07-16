import styles from "../InputField/InputField.module.css"

function TextAreaField({ label, name, required = false, error, ...props }) {
  return (
    <label className={styles.field}>
      <span>{label}{required ? " *" : ""}</span>
      <textarea name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} {...props} />
      {error ? <span id={`${name}-error`} className={styles.error}>{error}</span> : null}
    </label>
  )
}

export default TextAreaField
