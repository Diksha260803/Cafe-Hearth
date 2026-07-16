import { useState } from "react"
import Button from "../../common/Button/Button"
import InputField from "../InputField/InputField"
import TextAreaField from "../TextAreaField/TextAreaField"
import { validateContactForm } from "../../../utils/validateForm"
import styles from "../Form.module.css"

const initialValues = { fullName: "", email: "", phone: "", message: "" }

function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle")

  const handleChange = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setStatus("loading")
    await new Promise((resolve) => setTimeout(resolve, 800))
    // Integrate your API request here when the backend becomes available.
    setStatus("success")
    setValues(initialValues)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <InputField label="Full name" name="fullName" value={values.fullName} onChange={handleChange} error={errors.fullName} required />
        <InputField label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} required />
      </div>
      <InputField label="Phone" name="phone" value={values.phone} onChange={handleChange} />
      <TextAreaField label="Message" name="message" rows="5" value={values.message} onChange={handleChange} error={errors.message} required />
      <div className={styles.status} aria-live="polite">
        {status === "success" ? <span className={styles.success}>Thanks, your message has been captured on the frontend.</span> : null}
      </div>
      <Button className={styles.submit} type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  )
}

export default ContactForm
