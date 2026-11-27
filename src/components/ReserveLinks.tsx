import { business } from '../content/business'

type LinkProps = { className?: string; label?: string }

/** Real external reservation destination (District). Opens in a new tab with safe rel attributes. */
export function ReserveLink({ className = 'btn btn--primary', label = business.reservation.label }: LinkProps) {
  return (
    <a className={className} href={business.reservation.href} target="_blank" rel="noopener noreferrer">
      {label}
      <span className="visually-hidden"> (opens District in a new tab)</span>
    </a>
  )
}

/** Telephone link using the number confirmed on EVO's Instagram and listing pages. */
export function CallLink({ className = 'btn btn--ghost', label }: LinkProps) {
  return (
    <a className={className} href={business.phone.href}>
      {label ?? `Call ${business.phone.display}`}
    </a>
  )
}

/** Directions by address. Avoids embedding third-party coordinates as the destination. */
export function DirectionsLink({ className = 'text-link', label = 'Get directions' }: LinkProps) {
  const query = encodeURIComponent(business.address.mapQuery)
  return (
    <a className={className} href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer">
      {label}
      <span className="visually-hidden"> (opens Google Maps in a new tab)</span>
    </a>
  )
}
