import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { business } from '../../content/business'
import { media } from '../../content/media'
import { ResponsiveImage } from '../../components/ResponsiveImage'
import { CallLink, ReserveLink } from '../../components/ReserveLinks'
import { useReducedMotion } from '../../motion/useReducedMotion'
import { useMediaQuery } from '../../motion/useMediaQuery'

/**
 * Hero: "Vegetarian. Reimagined." over EVO's own Korean-Style Veg Ramen photograph.
 * The dish is a two-layer photograph (2.5D), not a 3D model. A pointer response tilts it at most
 * about 4 to 6 degrees, with damped motion. It is disabled for touch devices and reduced motion.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const dishRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')

  useEffect(() => {
    const section = ref.current
    const dish = dishRef.current
    if (!section || !dish || reduced || !finePointer) return

    const setRotX = gsap.quickTo(dish, 'rotationX', { duration: 0.9, ease: 'power3.out' })
    const setRotY = gsap.quickTo(dish, 'rotationY', { duration: 0.9, ease: 'power3.out' })
    const setX = gsap.quickTo(dish, 'x', { duration: 0.9, ease: 'power3.out' })
    const setY = gsap.quickTo(dish, 'y', { duration: 0.9, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      setRotY(px * 6)
      setRotX(-py * 4)
      setX(px * 12)
      setY(py * 10)
    }
    const onLeave = () => {
      setRotX(0)
      setRotY(0)
      setX(0)
      setY(0)
    }
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf(dish)
      gsap.set(dish, { clearProps: 'transform' })
    }
  }, [reduced, finePointer])

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow">{business.tagline}</p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-line">Vegetarian.</span>
            <span className="hero__title-line">Reimagined.</span>
          </h1>
          <p className="hero__lede">Beyond the ordinary. Beyond the plate.</p>
          <div className="hero__actions">
            <ReserveLink />
            <Link className="btn btn--ghost" to="/menu">
              Explore the menu
            </Link>
          </div>
          <div className="hero__secondary">
            <CallLink className="text-link" label={`Call ${business.phone.display}`} />
            <span className="hero__place">Jayanagar, Bengaluru</span>
          </div>
        </div>

        <figure className="hero__media">
          <div ref={dishRef} className="hero__dish">
            <ResponsiveImage
              image={media.hero}
              priority
              sizes="(min-width: 1024px) 44vw, (min-width: 640px) 70vw, 92vw"
              alt="Korean-style vegetarian ramen in a white bowl with chopsticks, tofu and greens in a red broth."
            />
          </div>
          <figcaption className="hero__caption">Korean-Style Veg Ramen, from EVO’s own photography.</figcaption>
        </figure>
      </div>

      <a className="hero__scroll" href="#evolution">
        <span className="hero__scroll-line" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  )
}
