import { useEffect, useState } from 'react'
import { menuCategories } from '../content/menu'
import { ReserveLink, CallLink } from '../components/ReserveLinks'
import { usePageMeta } from '../lib/usePageMeta'

const DISTRICT_LISTING = 'https://www.district.in/dining/bangalore/evo-jayanagar-bangalore'

/**
 * Menu: names and descriptions as EVO published them, with the source of each entry.
 * No prices, no dietary labels, no invented items. Those await owner-provided menu data.
 */
export function MenuPage() {
  usePageMeta(
    'Menu',
    'EVO menu highlights: Korean-style veg ramen, exotic veg curry, pani puri, pizza, desserts and drinks, as published by EVO. Prices to be confirmed by the restaurant.',
    '/menu',
  )
  const [active, setActive] = useState(menuCategories[0].id)

  // Highlight the category nearest the top third of the viewport while scrolling.
  useEffect(() => {
    const sections = menuCategories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id as (typeof menuCategories)[number]['id'])
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="page page--menu">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Menu</p>
          <h1 className="display">Menu</h1>
          <div className="notice" role="note">
            <p>
              <strong>What is confirmed here.</strong> Names and descriptions come from EVO’s own Instagram posts and
              graphics. EVO has not yet published prices, the full menu or dietary details, so none are shown. Vegetarian is
              EVO’s own positioning. Nothing here is labelled vegan, gluten-free or allergen-free.
            </p>
            <p>
              The District listing for EVO includes menu pages, but they are a third-party listing and were not verified for
              this concept.{' '}
              <a className="text-link" href={DISTRICT_LISTING} target="_blank" rel="noopener noreferrer">
                Open the District listing
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </p>
            <div className="notice__actions">
              <ReserveLink className="btn btn--primary btn--compact" />
              <CallLink className="btn btn--ghost btn--compact" label="Ask about prices and dietary details" />
            </div>
          </div>
        </header>

        <div className="menu-layout">
          <nav className="menu-nav" aria-label="Menu categories">
            <ul>
              {menuCategories.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} aria-current={active === c.id ? 'true' : undefined}>
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-content">
            {menuCategories.map((category) => (
              <section key={category.id} id={category.id} className="menu-section" aria-labelledby={`${category.id}-title`}>
                <h2 id={`${category.id}-title`} className="menu-section__title display">
                  {category.title}
                </h2>
                <p className="menu-section__intro">{category.intro}</p>
                <ul className="menu-items">
                  {category.items.map((item) => (
                    <li key={item.name} className="menu-item">
                      <h3 className="menu-item__name">{item.name}</h3>
                      {item.description && <p className="menu-item__description">{item.description}</p>}
                      <p className="menu-item__source">Source: {item.source}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
