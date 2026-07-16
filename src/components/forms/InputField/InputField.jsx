import styles from "./InputField.module.css"

function InputField({ label, name, required = false, error, ...props }) {
  return (
    <label className={styles.field}>
      <span>{label}{required ? " *" : ""}</span>
      <input name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} {...props} />
      {error ? <span id={`${name}-error`} className={styles.error}>{error}</span> : null}
    </label>
  )
}

export default InputField
