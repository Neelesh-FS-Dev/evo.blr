import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../motion/useReducedMotion'

type Props = {
  mp4: string
  webm: string
  poster: string
  width: number
  height: number
  /** Accessible name for the film, read by screen readers with the play/pause control. */
  label: string
  className?: string
}

/**
 * Muted, looping film that:
 * - loads its sources only when it is near the viewport (preload is off until then),
 * - pauses when it leaves the viewport and when the visitor pauses it,
 * - never autoplays under reduced motion, and shows its poster instead.
 * The play/pause control satisfies WCAG 2.2.2 (moving content that starts automatically must be pausable).
 */
export function LazyVideo({ mp4, webm, poster, width, height, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const [inView, setInView] = useState(false)
  const [wantsPlay, setWantsPlay] = useState(() => !reduced)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '200px 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (inView && wantsPlay) {
      void video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }, [inView, wantsPlay])

  return (
    <div className={`lazy-video ${className ?? ''}`}>
      <video
        ref={ref}
        className="lazy-video__media"
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload={inView ? 'auto' : 'none'}
        aria-label={label}
      >
        {inView && <source src={webm} type="video/webm" />}
        {inView && <source src={mp4} type="video/mp4" />}
        <track kind="captions" src="/captions/craft.vtt" srcLang="en" label="Description" default />
      </video>
      <button type="button" className="lazy-video__toggle" onClick={() => setWantsPlay((p) => !p)}>
        {wantsPlay ? 'Pause film' : 'Play film'}
      </button>
    </div>
  )
}
