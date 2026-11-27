import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { business } from '../content/business'
import { brand } from '../content/media'
import { nextFocusInside } from '../lib/focusTrap'
import { useSmoothScroll } from '../motion/SmoothScroll'
import { ReserveLink } from './ReserveLinks'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/#the-food', label: 'The Food', end: false },
  { to: '/menu', label: 'Menu', end: false },
  { to: '/experience', label: 'Experience', end: false },
  { to: '/visit', label: 'Visit', end: false },
] as const

const MOBILE_ID = 'mobile-navigation'

type NavItem = (typeof NAV)[number]

/** Route links get an active state. Hash links to a homepage section do not, since the path is shared. */
function renderLink(item: NavItem, className: string) {
  if (item.to.includes('#')) {
    return (
      <Link to={item.to} className={className}>
        {item.label}
      </Link>
    )
  }
  return (
    <NavLink to={item.to} end={item.end} className={className}>
      {item.label}
    </NavLink>
  )
}

export function SiteHeader({ overHero }: { overHero: boolean }) {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const smooth = useSmoothScroll()

  // Close the mobile menu when the route changes. Adjusting state during render avoids an extra render pass.
  const [lastPath, setLastPath] = useState(location.pathname + location.hash)
  const currentPath = location.pathname + location.hash
  if (currentPath !== lastPath) {
    setLastPath(currentPath)
    setMenuOpen(false)
  }

  // Solid background after the first screen. State only changes at the threshold, not every frame.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Dialog behaviour while the mobile menu is open: lock scroll, make the page inert, move focus in,
  // trap Tab inside, close on Escape, and restore focus to the toggle when closed.
  useEffect(() => {
    if (!menuOpen) return
    const toggle = toggleRef.current
    const panel = panelRef.current
    const main = document.getElementById('main')
    const footer = document.getElementById('site-footer')

    smooth.stop()
    document.documentElement.classList.add('scroll-locked')
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')
    panel?.querySelector<HTMLElement>('a, button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const target = nextFocusInside(panel, document.activeElement, event.shiftKey)
      if (target) {
        event.preventDefault()
        target.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      smooth.start()
      document.documentElement.classList.remove('scroll-locked')
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      toggle?.focus()
    }
  }, [menuOpen, smooth])

  const isSolid = solid || !overHero || menuOpen
  return (
    <header className={`site-header ${isSolid ? 'is-solid' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header__inner container">
        <Link to="/" className="brand" aria-label="EVO Bengaluru, home">
          <img src={brand.logoIvory.src} width={brand.logoIvory.width / 3} height={brand.logoIvory.height / 3} alt="" />
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.label}>{renderLink(item, 'primary-nav__link')}</li>
            ))}
          </ul>
        </nav>

        <ReserveLink className="btn btn--primary btn--compact header-reserve" />

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls={MOBILE_ID}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle__bars" aria-hidden="true" />
          <span className="menu-toggle__label">{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <div id={MOBILE_ID} ref={panelRef} className="mobile-nav" role="dialog" aria-modal="true" aria-label="Site navigation" hidden={!menuOpen}>
        <nav aria-label="Mobile">
          <ul className="mobile-nav__list">
            {NAV.map((item) => (
              <li key={item.label}>{renderLink(item, 'mobile-nav__link')}</li>
            ))}
          </ul>
        </nav>
        <div className="mobile-nav__footer">
          <ReserveLink className="btn btn--primary btn--block" />
          <a className="btn btn--ghost btn--block" href={business.phone.href}>
            Call {business.phone.display}
          </a>
        </div>
      </div>
    </header>
  )
}
