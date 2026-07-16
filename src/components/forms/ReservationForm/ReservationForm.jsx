import { useState } from "react"
import Button from "../../common/Button/Button"
import InputField from "../InputField/InputField"
import SelectField from "../SelectField/SelectField"
import TextAreaField from "../TextAreaField/TextAreaField"
import { validateReservationForm } from "../../../utils/validateForm"
import styles from "../Form.module.css"

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  guests: "",
  date: "",
  time: "",
  message: ""
}

const guestOptions = [
  { value: "", label: "Select guests" },
  { value: "2", label: "2 guests" },
  { value: "4", label: "4 guests" },
  { value: "6", label: "6 guests" },
  { value: "8+", label: "8+ guests" }
]

function ReservationForm({ onSuccess }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle")

  const handleChange = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateReservationForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setStatus("loading")
    await new Promise((resolve) => setTimeout(resolve, 900))
    setStatus("success")
    setValues(initialValues)
    onSuccess?.()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <InputField label="Full name" name="fullName" value={values.fullName} onChange={handleChange} error={errors.fullName} required />
        <InputField label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} required />
      </div>
      <div className={styles.row}>
        <InputField label="Phone" name="phone" value={values.phone} onChange={handleChange} error={errors.phone} required />
        <SelectField label="Guests" name="guests" value={values.guests} onChange={handleChange} options={guestOptions} error={errors.guests} required />
      </div>
      <div className={styles.row}>
        <InputField label="Date" name="date" type="date" value={values.date} onChange={handleChange} error={errors.date} required />
        <InputField label="Time" name="time" type="time" value={values.time} onChange={handleChange} error={errors.time} required />
      </div>
      <TextAreaField label="Message" name="message" rows="4" value={values.message} onChange={handleChange} />
      <div className={styles.status} aria-live="polite">
        {status === "success" ? <span className={styles.success}>Reservation request captured. Connect an API later to make it live.</span> : null}
      </div>
      <Button type="submit" disabled={status === "loading"}>{status === "loading" ? "Submitting..." : "Reserve a Table"}</Button>
    </form>
  )
}

export default ReservationForm
