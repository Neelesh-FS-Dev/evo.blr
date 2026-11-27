import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type SmoothScrollApi = {
  /** Stop smooth scrolling while a dialog or menu is open. */
  stop: () => void
  start: () => void
  /** Jump to the top of the page, used after route changes. Works with or without Lenis. */
  scrollToTop: () => void
  /** True when Lenis is running (not under reduced motion). */
  isSmooth: boolean
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null)

/**
 * One Lenis instance, driven by GSAP's ticker so there is a single requestAnimationFrame loop.
 * ScrollTrigger updates on every Lenis scroll event. Under reduced motion, Lenis is not created
 * and the browser's native scrolling is used.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reduced) {
      ScrollTrigger.refresh()
      return
    }
    // Anchor links are handled by the browser plus RouteScrollManager, so the hash target and the
    // scroll agree. Lenis's own anchor handler would scroll to a position computed at click time.
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: false })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    void document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  const api = useMemo<SmoothScrollApi>(
    () => ({
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
      scrollToTop: () => {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      },
      isSmooth: !reduced,
    }),
    [reduced],
  )

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>
}

export function useSmoothScroll(): SmoothScrollApi {
  const api = useContext(SmoothScrollContext)
  if (!api) throw new Error('useSmoothScroll must be used inside SmoothScrollProvider')
  return api
}
