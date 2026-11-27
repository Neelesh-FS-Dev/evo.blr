import { useState } from 'react'
import { business } from '../content/business'
import { CallLink, DirectionsLink, ReserveLink } from '../components/ReserveLinks'
import { usePageMeta } from '../lib/usePageMeta'

/**
 * Visit: verified address, phone, reservation destination and directions. Opening hours are not
 * shown because EVO has not confirmed them. Third-party listings disagree with each other on times.
 */
export function VisitPage() {
  usePageMeta(
    'Visit',
    'Visit EVO in Jayanagar, Bengaluru: address, phone, reservations through District, and directions.',
    '/visit',
  )
  const [mapRequested, setMapRequested] = useState(false)
  const mapQuery = encodeURIComponent(business.address.mapQuery)

  return (
    <div className="page page--visit">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Visit</p>
          <h1 className="display">Visit EVO.</h1>
        </header>

        <div className="visit-layout">
          <section className="visit-details" aria-labelledby="visit-address">
            <h2 id="visit-address" className="eyebrow">
              Address
            </h2>
            <address className="visit-address">
              <strong>{business.name}</strong>
              {business.address.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <DirectionsLink className="btn btn--ghost" label="Get directions" />

            <h2 className="eyebrow visit-subhead">Reservations</h2>
            <p>Book a table through District. The link opens EVO’s listing. Availability is shown there, not on this site.</p>
            <div className="visit-actions">
              <ReserveLink />
            </div>

            <h2 className="eyebrow visit-subhead">Call</h2>
            <p>For bookings, questions and current opening hours.</p>
            <div className="visit-actions">
              <CallLink label={`Call ${business.phone.display}`} className="btn btn--ghost" />
            </div>

            <h2 className="eyebrow visit-subhead">Hours and access</h2>
            <p>
              EVO has not published opening hours, parking or accessibility details yet, so none are shown here. Please call
              to check them before you visit.
            </p>

            <h2 className="eyebrow visit-subhead">Instagram</h2>
            <p>
              <a className="text-link" href={business.instagram.href} target="_blank" rel="noopener noreferrer">
                {business.instagram.handle}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </p>
          </section>

          <section className="visit-map" aria-labelledby="visit-map-title">
            <h2 id="visit-map-title" className="visually-hidden">
              Map
            </h2>
            {mapRequested ? (
              <iframe
                title={`Map showing ${business.name}, ${business.address.lines[0]}, Jayanagar, Bengaluru`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen={false}
              />
            ) : (
              <div className="visit-map__placeholder">
                <p>The map loads only when you ask for it. Loading it sends a request to Google.</p>
                <button type="button" className="btn btn--primary" onClick={() => setMapRequested(true)}>
                  Show the map
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
