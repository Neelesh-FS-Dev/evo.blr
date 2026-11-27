import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { explorerDishes } from '../../content/menu'
import { ResponsiveImage } from '../../components/ResponsiveImage'

/** Ingredients and descriptors from EVO's "Inside the Exotic Curry" graphic, 15 Nov 2026. */
const CURRY_INGREDIENTS = [
  { name: 'Baby corn', note: 'Tender and naturally sweet' },
  { name: 'Zucchini', note: 'Fresh and delicately crisp' },
  { name: 'Fresh mint', note: 'Cool and aromatic' },
  { name: 'Turmeric and kaffir lime', note: 'Earthy with a citrus kick' },
  { name: 'Lemongrass and galangal', note: 'Fragrant and distinctively Thai' },
  { name: 'Coconut milk', note: 'Creamy and rich' },
]

/**
 * Dish explorer: an accessible vertical tablist. Keyboard: Up/Down (or Left/Right), Home and End.
 * Selecting a dish never happens on hover, and nothing changes while the visitor is reading.
 */
export function DishExplorer() {
  const [index, setIndex] = useState(0)
  // The panel fades in only after a visitor changes dish, so the first paint is at full contrast.
  const [hasChanged, setHasChanged] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const dish = explorerDishes[index]
  const last = explorerDishes.length - 1

  // Move focus when the selection changes from the keyboard only.
  const focusOnChange = useRef(false)
  useEffect(() => {
    if (focusOnChange.current) tabRefs.current[index]?.focus()
    focusOnChange.current = false
  }, [index])

  function select(next: number, fromKeyboard: boolean) {
    focusOnChange.current = fromKeyboard
    setHasChanged(true)
    setIndex(next)
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault()
        select(index === last ? 0 : index + 1, true)
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault()
        select(index === 0 ? last : index - 1, true)
        break
      case 'Home':
        event.preventDefault()
        select(0, true)
        break
      case 'End':
        event.preventDefault()
        select(last, true)
        break
      default:
        break
    }
  }

  return (
    <section id="the-food" className="explorer" aria-labelledby="explorer-title">
      <div className="container">
        <header className="explorer__head">
          <p className="eyebrow">04 · Discover the Food</p>
          <h2 id="explorer-title" className="display">
            Discover the food.
          </h2>
        </header>

        <div className="explorer__body">
          <div className="explorer__list" role="tablist" aria-label="Dishes" aria-orientation="vertical">
            {explorerDishes.map((item, i) => (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`${baseId}-tab-${item.id}`}
                type="button"
                role="tab"
                className="explorer__tab"
                aria-selected={i === index}
                aria-controls={`${baseId}-panel`}
                tabIndex={i === index ? 0 : -1}
                onClick={() => select(i, false)}
                onKeyDown={onKeyDown}
              >
                <span className="explorer__tab-index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.name}
              </button>
            ))}
          </div>

          <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${dish.id}`} tabIndex={0} className={`explorer__panel ${hasChanged ? 'is-entering' : ''}`} key={dish.id}>
            <div className="explorer__media">
              <ResponsiveImage image={dish.image} alt={dish.alt} sizes="(min-width: 1024px) 46vw, 92vw" />
            </div>
            <div className="explorer__info">
              <h3 className="explorer__name">{dish.name}</h3>
              {dish.description && <p className="explorer__description">{dish.description}</p>}
              {dish.id === 'curry' && (
                <ul className="explorer__ingredients" aria-label="Ingredients named in EVO’s post">
                  {CURRY_INGREDIENTS.map((item) => (
                    <li key={item.name}>
                      <span className="explorer__ingredient">{item.name}</span>
                      <span className="explorer__note">{item.note}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="explorer__source">Source: {dish.source}.</p>
              <div className="explorer__actions">
                <Link className="text-link" to="/menu">
                  See the full menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
