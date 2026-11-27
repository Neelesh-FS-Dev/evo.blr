import { useEffect } from 'react'

const OG_IMAGE_PATH = '/media/img/og-evo-1200.webp'

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Per-route title, description, Open Graph and canonical URL. Runs after each route change.
 * The canonical URL uses the current origin, so it is correct wherever the site is hosted.
 */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const fullTitle = title === 'EVO Bengaluru' ? title : `${title} · EVO Bengaluru`
    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:image', `${window.location.origin}${OG_IMAGE_PATH}`)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${window.location.origin}${path}`
  }, [title, description, path])
}
