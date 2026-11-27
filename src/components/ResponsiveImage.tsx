import type { MediaImage } from '../types/content'

type Props = {
  image: MediaImage
  alt: string
  /** Describes the rendered width at each breakpoint, so the browser picks the smallest adequate file. */
  sizes: string
  className?: string
  eager?: boolean
  priority?: boolean
  objectPosition?: string
}

/**
 * WebP image with srcset, explicit intrinsic size (prevents layout shift) and lazy loading.
 * Use `priority` only for the one image that is the largest contentful paint on a page.
 */
export function ResponsiveImage({ image, alt, sizes, className, eager, priority, objectPosition }: Props) {
  const srcSet = image.widths.map((w) => `/media/img/${image.base}-${w}.webp ${w}w`).join(', ')
  const fallback = `/media/img/${image.base}-${image.widths[image.widths.length - 1]}.webp`
  return (
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      className={className}
      loading={eager || priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      style={objectPosition ? { objectPosition } : undefined}
    />
  )
}
