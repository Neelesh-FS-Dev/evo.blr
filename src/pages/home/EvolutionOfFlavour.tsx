import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { sequence } from '../../content/media'
import { frameIndexForProgress, stageForProgress } from '../../lib/scrollMath'
import { useReducedMotion } from '../../motion/useReducedMotion'
import { useMediaQuery } from '../../motion/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

/**
 * Five stages across the pinned scroll. Copy is either EVO's own campaign wording (marked official)
 * or proposed copy that describes only what the frames show (marked proposed). See MOTION_SYSTEM.md.
 */
const STAGES = [
  { range: '0–20%', title: 'From first heat.', origin: 'Proposed, describes the opening frames' },
  { range: '20–40%', title: 'To the final plate.', origin: 'Proposed, describes the plating frames' },
  { range: '40–60%', title: 'Arrive beautifully.', origin: 'EVO campaign line' },
  { range: '60–80%', title: 'Set gently. Admired briefly.', origin: 'EVO campaign line' },
  { range: '80–100%', title: 'Enjoyed completely.', origin: 'EVO campaign line' },
] as const

const PIN_DISTANCE_VH = 250
const FRAME_LABEL = 'Noodles being prepared in a pan and then plated, shown frame by frame as you scroll.'

/**
 * Load frames in order with bounded concurrency (at most three in flight). The first frames load
 * first, so the opening of the sequence is ready before the rest of the memory budget is spent.
 */
function loadFrames(count: number, onLoad: (index: number, img: HTMLImageElement) => void, isCancelled: () => boolean) {
  const queue: number[] = Array.from({ length: count }, (_, i) => i)
  let active = 0
  const MAX_CONCURRENT = 3

  const pump = () => {
    while (!isCancelled() && active < MAX_CONCURRENT && queue.length > 0) {
      const index = queue.shift()!
      active += 1
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        active -= 1
        onLoad(index, img)
        pump()
      }
      img.onerror = () => {
        active -= 1
        pump()
      }
      img.src = sequence.path(index)
    }
  }
  pump()
}

export function EvolutionOfFlavour() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 900px)')
  const pinned = desktop && !reduced
  const [stage, setStage] = useState(0)
  const [failed, setFailed] = useState(false)

  // Layout effect: ScrollTrigger moves the pinned section into a spacer. Its teardown must finish
  // before React removes the node on route change, or React throws removeChild and unmounts the app.
  useLayoutEffect(() => {
      const section = sectionRef.current
      const canvas = canvasRef.current
      if (!pinned || !section || !canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        setFailed(true)
        return
      }

      const frames: (HTMLImageElement | undefined)[] = new Array(sequence.count)
      let cancelled = false
      let progress = 0
      let drawn = -1
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

      const size = () => {
        const rect = canvas.getBoundingClientRect()
        canvas.width = Math.round(rect.width * dpr)
        canvas.height = Math.round(rect.height * dpr)
        drawn = -1
      }

      // Draw the frame with object-fit: cover. Falls back to the nearest loaded frame before it.
      const draw = (index: number) => {
        let img = frames[index]
        let i = index
        while (!img && i > 0) {
          i -= 1
          img = frames[i]
        }
        if (!img || i === drawn) return
        drawn = i
        const cw = canvas.width
        const ch = canvas.height
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
        const dw = img.naturalWidth * scale
        const dh = img.naturalHeight * scale
        ctx.clearRect(0, 0, cw, ch)
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh)
      }

      size()
      window.addEventListener('resize', size)

      loadFrames(
        sequence.count,
        (index, img) => {
          frames[index] = img
        },
        () => cancelled,
      )

      // The ticker draws only while the pinned section is active, and only when the frame index changes.
      const tick = () => {
        // Draw while pinned, and at progress 0: ScrollTrigger reports the exact start as inactive, so the first frame would stay blank.
        if (trigger.isActive || progress === 0) draw(frameIndexForProgress(progress, sequence.count))
      }
      gsap.ticker.add(tick)

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${window.innerHeight * (PIN_DISTANCE_VH / 100)}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress = self.progress
          // State changes only when the stage changes, so React does not re-render every frame.
          setStage(stageForProgress(self.progress, STAGES.length))
        },
      })

      return () => {
        cancelled = true
        gsap.ticker.remove(tick)
        window.removeEventListener('resize', size)
        trigger.kill()
      }
  }, [pinned])

  if (!pinned) {
    return (
      <section id="evolution" ref={sectionRef} className="evolution evolution--static" aria-labelledby="evolution-title">
        <div className="container evolution__static">
          <header className="evolution__intro">
            <p className="eyebrow">02 · The Evolution of Flavour</p>
            <h2 id="evolution-title" className="display">
              One dish, five moments.
            </h2>
          </header>
          <img
            className="evolution__poster"
            src={sequence.path(39)}
            width={sequence.width}
            height={sequence.height}
            alt={FRAME_LABEL}
            loading="lazy"
            decoding="async"
          />
          <ol className="evolution__static-stages">
            {STAGES.map((item) => (
              <li key={item.title}>
                <p className="evolution__range">{item.range}</p>
                <p className="evolution__static-title">{item.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section id="evolution" ref={sectionRef} className="evolution evolution--pinned" aria-labelledby="evolution-title">
      <div className="evolution__stage container">
        <div className="evolution__visual">
          {failed ? (
            <img
              className="evolution__poster"
              src={sequence.path(39)}
              width={sequence.width}
              height={sequence.height}
              alt={FRAME_LABEL}
            />
          ) : (
            <canvas ref={canvasRef} className="evolution__canvas" role="img" aria-label={FRAME_LABEL} />
          )}
        </div>
        <div className="evolution__copy">
          <p className="eyebrow">02 · The Evolution of Flavour</p>
          <h2 id="evolution-title" className="display">
            One dish, five moments.
          </h2>
          <div className="evolution__stages">
            {STAGES.map((item, index) => (
              <p key={item.title} className={`evolution__stage-text ${index === stage ? 'is-active' : ''}`} aria-hidden={index !== stage}>
                <span className="evolution__stage-title">{item.title}</span>
                <span className="evolution__origin">{item.origin}</span>
              </p>
            ))}
          </div>
          <ol className="evolution__rail" aria-label="Scroll progress through the sequence">
            {STAGES.map((item, index) => (
              <li key={item.range} className={index <= stage ? 'is-passed' : ''} aria-current={index === stage ? 'step' : undefined}>
                <span className="visually-hidden">{item.range}: </span>
                <span aria-hidden="true">{item.range}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
