import Container from "../../components/common/Container/Container"
import Button from "../../components/common/Button/Button"
import { useDocumentMeta } from "../../hooks/useDocumentMeta"

function NotFound() {
  useDocumentMeta({
    title: "Page Not Found | Hearth Cafe",
    description: "The page you requested could not be found.",
    path: "/404"
  })

  return (
    <Container as="section" className="section">
      <span className="eyebrow">404</span>
      <h1>This page is not on the menu.</h1>
      <p>Try heading back home or jump into the menu to keep exploring Hearth Cafe.</p>
      <Button to="/">Back to Home</Button>
    </Container>
  )
}

export default NotFound
