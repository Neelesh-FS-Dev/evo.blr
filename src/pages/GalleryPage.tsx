import { useEffect, useRef, useState } from 'react'
import { media, video } from '../content/media'
import type { MediaImage } from '../types/content'
import { usePageMeta } from '../lib/usePageMeta'

type Category = 'All' | 'Food' | 'Drinks' | 'Desserts' | 'The Space' | 'People'

type GalleryItem =
  | { kind: 'image'; id: string; category: Exclude<Category, 'All'>; image: MediaImage; alt: string; caption: string }
  | { kind: 'video'; id: string; category: Exclude<Category, 'All'>; label: string; caption: string }

const ITEMS: readonly GalleryItem[] = [
  { kind: 'image', id: 'ramen', category: 'Food', image: media.dish.ramen, alt: 'Korean-style vegetarian ramen in a white bowl with chopsticks.', caption: 'Korean-Style Veg Ramen' },
  { kind: 'image', id: 'curry', category: 'Food', image: media.dish.curry, alt: 'Exotic vegetable curry in a blue-rimmed bowl.', caption: 'Exotic Veg Curry' },
  { kind: 'image', id: 'pani-puri', category: 'Food', image: media.dish.paniPuri, alt: 'Quinoa masala pani puri on a wooden board.', caption: 'Quinoa Masala Pani Puri' },
  { kind: 'image', id: 'broccolini', category: 'Food', image: media.dish.broccolini, alt: 'Tandoori broccolini with harissa sauce on a blue-rimmed plate.', caption: 'Tandoori Broccolini' },
  { kind: 'image', id: 'twirl', category: 'Food', image: media.food.twirl, alt: 'Tomato-based spaghetti finished with parmesan and fresh basil.', caption: 'Tomato-kissed spaghetti' },
  { kind: 'image', id: 'pizza', category: 'Food', image: media.food.pizza, alt: 'A flame-fired pizza with a slice being lifted away.', caption: 'Flamma Pizza' },
  { kind: 'video', id: 'craft', category: 'Food', label: 'Film from EVO’s kitchen, shown without sound.', caption: 'Kitchen film, no sound' },
  { kind: 'image', id: 'drink', category: 'Drinks', image: media.people.night, alt: 'A guest holding a tall iced drink with a lemon wedge, in warm light.', caption: 'A tall iced drink' },
  { kind: 'image', id: 'biscoff', category: 'Desserts', image: media.dish.biscoff, alt: 'A slice of Lotus Biscoff milk cake with a biscuit garnish.', caption: 'Lotus Biscoff Milk Cake' },
  { kind: 'image', id: 'dome', category: 'Desserts', image: media.dessert.dome, alt: 'A glossy chocolate dome dessert with a cream pour.', caption: 'A beautiful ending' },
  { kind: 'image', id: 'interior', category: 'The Space', image: media.space.interior, alt: 'A table with teal chairs and glasses set near a bright window.', caption: 'Teal seating, set table' },
  { kind: 'image', id: 'mural', category: 'The Space', image: media.space.mural, alt: 'A painted mural of vegetables and fruit on a dark blue wall.', caption: 'Mural' },
  { kind: 'image', id: 'date', category: 'People', image: media.people.date, alt: 'Two guests sharing a meal at a table by a window.', caption: 'A shared table' },
  { kind: 'image', id: 'family', category: 'People', image: media.people.family, alt: 'A group of guests around a round table, sharing food.', caption: 'Around the table' },
]

const CATEGORIES: readonly Category[] = ['All', 'Food', 'Drinks', 'Desserts', 'The Space', 'People']

/** Image or film in the lightbox. Native controls for film, original aspect ratio preserved. */
function LightboxMedia({ item }: { item: GalleryItem }) {
  if (item.kind === 'video') {
    return (
      <video
        key={item.id}
        className="lightbox__media"
        src={video.craft.mp4}
        poster={video.craft.poster}
        controls
        playsInline
        preload="metadata"
        aria-label={item.label}
        width={video.craft.width}
        height={video.craft.height}
      >
        <track kind="captions" src="/captions/craft.vtt" srcLang="en" label="Description" default />
      </video>
    )
  }
  const widest = item.image.widths[item.image.widths.length - 1]
  return (
    <img
      key={item.id}
      className="lightbox__media"
      src={`/media/img/${item.image.base}-${widest}.webp`}
      width={item.image.width}
      height={item.image.height}
      alt={item.alt}
      decoding="async"
    />
  )
}

/** Gallery: filterable, intentionally composed grid. Each tile keeps its photograph's own aspect ratio. */
export function GalleryPage() {
  usePageMeta('Gallery', 'Food, drinks, desserts, the space and guests at EVO, Jayanagar, Bengaluru, from EVO’s own photographs and films.', '/gallery')
  const [category, setCategory] = useState<Category>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const visible = category === 'All' ? ITEMS : ITEMS.filter((item) => item.category === category)
  const current = openIndex !== null ? visible[openIndex] : null

  function open(index: number, trigger: HTMLElement) {
    openerRef.current = trigger
    setOpenIndex(index)
    dialogRef.current?.showModal()
  }

  function close() {
    dialogRef.current?.close()
  }

  function step(delta: number) {
    setOpenIndex((index) => (index === null ? null : (index + delta + visible.length) % visible.length))
  }

  // Arrow keys move through the lightbox while it is open. Escape closes it natively.
  // Attached to the element, not as a JSX prop, and re-bound only when the list length changes.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        const delta = event.key === 'ArrowRight' ? 1 : -1
        setOpenIndex((index) => (index === null ? null : (index + delta + visibleLength) % visibleLength))
      }
    }
    const visibleLength = visible.length
    dialog.addEventListener('keydown', onKey)
    return () => dialog.removeEventListener('keydown', onKey)
  }, [visible.length])

  return (
    <div className="page page--gallery">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Gallery</p>
          <h1 className="display">Gallery</h1>
          <p className="page-lede">Food, drinks, desserts, the space and guests, from EVO’s own photographs and films.</p>
        </header>

        <div className="gallery-filters" role="group" aria-label="Filter the gallery">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        <ul className="gallery-grid">
          {visible.map((item, index) => {
            const dims = item.kind === 'image' ? item.image : video.craft
            const thumb = item.kind === 'image' ? `/media/img/${item.image.base}-${item.image.widths[0]}.webp` : video.craft.poster
            return (
              <li key={item.id} className="gallery-grid__item">
                <button
                  type="button"
                  className="gallery-tile"
                  style={{ aspectRatio: `${dims.width} / ${dims.height}` }}
                  onClick={(event) => open(index, event.currentTarget)}
                  aria-label={`Open ${item.caption}${item.kind === 'video' ? ' film' : ''}`}
                >
                  {/* The first row is above the fold, so it loads eagerly. Later tiles load lazily. */}
                  <img
                    src={thumb}
                    alt=""
                    width={dims.width}
                    height={dims.height}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                  {item.kind === 'video' && <span className="gallery-tile__badge">Film</span>}
                </button>
                <p className="gallery-grid__caption">{item.caption}</p>
              </li>
            )
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.caption : 'Gallery item'}
        onClose={() => {
          setOpenIndex(null)
          openerRef.current?.focus()
        }}
      >
        {current && (
          <div className="lightbox__inner">
            <div className="lightbox__bar">
              <button type="button" className="btn btn--ghost btn--compact" onClick={() => step(-1)}>
                Previous
              </button>
              <p className="lightbox__count" aria-live="polite">
                {(openIndex ?? 0) + 1} of {visible.length}
              </p>
              <button type="button" className="btn btn--ghost btn--compact" onClick={() => step(1)}>
                Next
              </button>
              <button type="button" className="btn btn--primary btn--compact" onClick={close}>
                Close
              </button>
            </div>
            <figure className="lightbox__figure">
              <LightboxMedia item={current} />
              <figcaption>{current.caption}</figcaption>
            </figure>
          </div>
        )}
      </dialog>
    </div>
  )
}
