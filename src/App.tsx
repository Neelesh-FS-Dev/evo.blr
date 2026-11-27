import { useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { PageErrorBoundary } from './components/ErrorBoundary'
import { SmoothScrollProvider, useSmoothScroll } from './motion/SmoothScroll'
import { HomePage } from './pages/HomePage'

// Secondary pages are small (a few kB each), so they are imported statically. Lazy loading them
// rendered an empty <main> first and pushed the footer down after load (CLS 0.4 in Lighthouse).
import { MenuPage } from './pages/MenuPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { GalleryPage } from './pages/GalleryPage'
import { VisitPage } from './pages/VisitPage'
import { NotFoundPage } from './pages/NotFoundPage'

/** On every route change: jump to the top (or to a hash target) and move focus to the page landmark. */
function RouteScrollManager() {
  const { pathname, hash } = useLocation()
  const smooth = useSmoothScroll()
  // The first render is a page load, not a navigation: do not move focus, so Tab starts at the skip link.
  const firstRender = useRef(true)

  useEffect(() => {
    const isNavigation = !firstRender.current
    firstRender.current = false
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
    }
    smooth.scrollToTop()
    if (isNavigation) document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash, smooth])

  return null
}

function Shell() {
  const { pathname } = useLocation()
  return (
    <>
      <SiteHeader overHero={pathname === '/'} />
      <main id="main" tabIndex={-1}>
        <PageErrorBoundary>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/visit" element={<VisitPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </PageErrorBoundary>
      </main>
      <SiteFooter />
    </>
  )
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <BrowserRouter>
        <RouteScrollManager />
        <Shell />
      </BrowserRouter>
    </SmoothScrollProvider>
  )
}
