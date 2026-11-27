import type { MediaImage } from '../types/content'

/**
 * Asset manifest for public/media. Dimensions are the pixel sizes of the largest generated
 * variant, read with ffprobe after scripts/process-media.sh, so layouts reserve the right
 * aspect ratio before the image loads (prevents layout shift).
 */
const image = (base: string, widths: readonly number[], width: number, height: number): MediaImage => ({
  base,
  widths,
  width,
  height,
})

export const media = {
  hero: image('dish-ramen', [720, 1080], 1080, 918),
  dish: {
    ramen: image('dish-ramen', [720, 1080], 1080, 918),
    curry: image('dish-curry', [720, 1080], 1080, 972),
    paniPuri: image('dish-pani-puri', [720, 1080], 1080, 944),
    broccolini: image('dish-broccolini', [720, 1080], 1080, 1052),
    biscoff: image('dish-biscoff', [720, 1080], 1080, 972),
  },
  food: {
    twirl: image('food-twirl', [720, 1080], 1080, 1052),
    pizza: image('pizza-flamma', [720, 1080], 1080, 662),
  },
  dessert: {
    dome: image('dessert-dome', [720, 1080], 1080, 1863),
  },
  people: {
    night: image('people-night', [720, 1080], 1080, 946),
    date: image('people-date', [800, 1600], 1600, 1065),
    family: image('people-family', [800, 1600], 1600, 1065),
  },
  space: {
    interior: image('interior-table', [800, 1600], 1600, 1480),
    mural: image('fruit-mural', [800, 1600], 1600, 1065),
  },
  og: image('og-evo', [1200], 1200, 630),
} as const

/** Frames for the signature scroll sequence: /media/frames/f001.webp to f060.webp. */
export const sequence = {
  count: 60,
  width: 540,
  height: 960,
  /** Frames loaded before the sequence is shown; the rest stream in the background. */
  eager: 12,
  path: (index: number) => `/media/frames/f${String(index + 1).padStart(3, '0')}.webp`,
} as const

export const video = {
  craft: {
    mp4: '/media/video/craft.mp4',
    webm: '/media/video/craft.webm',
    poster: '/media/video/craft-poster.webp',
    width: 960,
    height: 388,
  },
} as const

export const brand = {
  logoIvory: { src: '/media/brand/evo-logo-ivory.png', width: 440, height: 330 },
  logoTeal: { src: '/media/brand/evo-logo-teal.png', width: 440, height: 330 },
} as const
