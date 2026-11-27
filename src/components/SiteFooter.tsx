import { Link } from 'react-router-dom'
import { business } from '../content/business'
import { brand } from '../content/media'
import { CallLink, DirectionsLink, ReserveLink } from './ReserveLinks'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer id="site-footer" className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__wordmark">
          <img src={brand.logoIvory.src} width={brand.logoIvory.width / 2} height={brand.logoIvory.height / 2} alt="EVO, Elevated Vegetarian Options" />
          <p className="site-footer__tagline">{business.tagline}</p>
        </div>

        <div className="site-footer__visit">
          <h2 className="eyebrow">Visit</h2>
          <address>
            {business.address.lines.map((line) => (
              <span key={line} className="site-footer__line">
                {line}
              </span>
            ))}
          </address>
          <p>
            <a className="text-link" href={business.phone.href}>
              {business.phone.display}
            </a>
          </p>
          <div className="site-footer__actions">
            <ReserveLink className="btn btn--primary" />
            <DirectionsLink />
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          <ul>
            <li>
              <Link to="/menu">Menu</Link>
            </li>
            <li>
              <Link to="/experience">Experience</Link>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
            <li>
              <Link to="/visit">Visit</Link>
            </li>
            <li>
              <a href={business.instagram.href} target="_blank" rel="noopener noreferrer">
                Instagram {business.instagram.handle}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <CallLink className="text-link" label="Call to reserve" />
        </nav>
      </div>

      <div className="container site-footer__legal">
        <p>
          Independent website concept by {business.studio}. This is not an official EVO website and has not been approved by
          EVO. Prototype: not yet authorised for publication.
        </p>
        <p>© {year} {business.studio} concept work. Restaurant imagery and names belong to EVO.</p>
      </div>
    </footer>
  )
}
