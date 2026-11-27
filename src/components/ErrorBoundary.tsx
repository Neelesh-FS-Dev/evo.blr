import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = { children: ReactNode }
type State = { failed: boolean }

/**
 * Keeps a failing page from blanking the whole site. The header and footer stay usable, and the
 * visitor gets the reservation and call details, which must work without any page-level feature.
 */
export class PageErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Reported to the console only. No analytics or tracking is added (see SECURITY notes in QA_REPORT.md).
    console.error('Page error', error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="page page--error" role="alert">
        <div className="container">
          <h1 className="display">Something went wrong on this page.</h1>
          <p className="page-lede">Please try another page, or contact the restaurant directly to reserve.</p>
          <nav className="notfound__links" aria-label="Recovery options">
            <Link className="btn btn--primary" to="/">
              Home
            </Link>
            <a className="btn btn--ghost" href="https://link.district.in/DSTRKT/haehohwx" target="_blank" rel="noopener noreferrer">
              Reserve on District
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="btn btn--ghost" href="tel:+918792063399">
              Call +91 87920 63399
            </a>
          </nav>
        </div>
      </div>
    )
  }
}
