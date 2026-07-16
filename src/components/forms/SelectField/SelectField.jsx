import styles from "../InputField/InputField.module.css"

function SelectField({ label, name, options, required = false, error, ...props }) {
  return (
    <label className={styles.field}>
      <span>{label}{required ? " *" : ""}</span>
      <select name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {error ? <span id={`${name}-error`} className={styles.error}>{error}</span> : null}
    </label>
  )
}

export default SelectField
