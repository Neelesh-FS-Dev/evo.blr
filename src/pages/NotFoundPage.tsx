import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/usePageMeta'

export function NotFoundPage() {
  usePageMeta('Page not found', 'This page does not exist on the EVO Bengaluru concept site.', '/404')
  return (
    <div className="page page--notfound">
      <div className="container">
        <h1 className="display">Page not found.</h1>
        <p className="page-lede">The page you were looking for is not here. Try one of these instead.</p>
        <nav className="notfound__links" aria-label="Suggested pages">
          <Link className="btn btn--primary" to="/">
            Home
          </Link>
          <Link className="btn btn--ghost" to="/menu">
            Menu
          </Link>
          <Link className="btn btn--ghost" to="/visit">
            Visit
          </Link>
        </nav>
      </div>
    </div>
  )
}
