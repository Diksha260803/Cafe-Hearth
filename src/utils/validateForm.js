const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validateContactForm = (values) => {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = "Please enter your name."
  if (!emailPattern.test(values.email)) errors.email = "Enter a valid email address."
  if (!values.message.trim()) errors.message = "Share a few details so we can help."
  return errors
}

export const validateReservationForm = (values) => {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name."
  if (!emailPattern.test(values.email)) errors.email = "Enter a valid email address."
  if (!values.phone.trim()) errors.phone = "Please enter a phone number."
  if (!values.guests) errors.guests = "Choose the number of guests."
  if (!values.date) errors.date = "Select a reservation date."
  if (!values.time) errors.time = "Select a reservation time."
  return errors
}
