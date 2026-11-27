import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { business } from '../../src/content/business'
import { explorerDishes, menuCategories } from '../../src/content/menu'
import { media, sequence, video, brand } from '../../src/content/media'

const ROOT = join(__dirname, '..', '..')

describe('business facts', () => {
  it('uses the phone number from the brief, as a tel link', () => {
    expect(business.phone.display).toBe('+91 87920 63399')
    expect(business.phone.href).toBe('tel:+918792063399')
  })

  it('points the reservation CTA at the verified HTTPS District destination', () => {
    expect(business.reservation.href).toBe('https://link.district.in/DSTRKT/haehohwx')
  })

  it('keeps the verified postal code and locality', () => {
    expect(business.address.lines.join(' ')).toContain('560070')
    expect(business.address.lines.join(' ')).toContain('Jayanagar')
  })
})

describe('menu content honesty', () => {
  const allItems = [
    ...menuCategories.flatMap((c) => c.items),
    ...explorerDishes.map((d) => ({ name: d.name, description: d.description, source: d.source })),
  ]

  it('gives every dish and menu item a recorded source', () => {
    for (const item of allItems) {
      expect(item.source, `missing source for ${item.name}`).toBeTruthy()
    }
  })

  it('contains no prices, currency symbols or dietary labels', () => {
    // Comments document the rules and may name the forbidden terms; only code and data are checked.
    const text = readFileSync(join(ROOT, 'src', 'content', 'menu.ts'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    expect(text).not.toMatch(/₹|Rs\.?\s?\d|\$\s?\d/)
    expect(text).not.toMatch(/\bvegan\b|gluten[- ]free|allergen[- ]free/i)
  })

  it('has unique menu category ids so hash links resolve', () => {
    const ids = menuCategories.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('media manifest', () => {
  const images = [
    ...Object.values(media.dish),
    ...Object.values(media.food),
    ...Object.values(media.dessert),
    ...Object.values(media.people),
    ...Object.values(media.space),
    media.og,
  ]

  it('declares sizes and widths for every image', () => {
    for (const img of images) {
      expect(img.width).toBeGreaterThan(0)
      expect(img.height).toBeGreaterThan(0)
      expect(img.widths.length).toBeGreaterThan(0)
    }
  })

  it('only references generated files (run `npm run media` first)', () => {
    for (const img of images) {
      for (const w of img.widths) {
        const file = join(ROOT, 'public', 'media', 'img', `${img.base}-${w}.webp`)
        expect(existsSync(file), `missing ${file}`).toBe(true)
      }
    }
    expect(existsSync(join(ROOT, 'public', 'media', 'img', 'og-evo.webp'))).toBe(true)
    expect(existsSync(join(ROOT, 'public', brand.logoIvory.src))).toBe(true)
    expect(existsSync(join(ROOT, 'public', video.craft.mp4))).toBe(true)
    expect(existsSync(join(ROOT, 'public', video.craft.webm))).toBe(true)
    expect(existsSync(join(ROOT, 'public', video.craft.poster))).toBe(true)
  })

  it('has one frame file for every sequence index', () => {
    for (let i = 0; i < sequence.count; i++) {
      expect(existsSync(join(ROOT, 'public', sequence.path(i))), `missing ${sequence.path(i)}`).toBe(true)
    }
  })
})
