import { Component } from "react"
import Container from "../Container/Container"
import Button from "../Button/Button"

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <Container as="section" className="section">
          <h1>Something went off-script.</h1>
          <p>Please refresh the page to try again.</p>
          {import.meta.env.DEV && this.state.error ? <p><code>{this.state.error.message}</code></p> : null}
          <Button onClick={() => window.location.reload()}>Refresh page</Button>
        </Container>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
