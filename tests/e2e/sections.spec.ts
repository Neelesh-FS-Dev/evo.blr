import { test } from '@playwright/test'

/**
 * Captures each homepage chapter as its own image. Scrolls the page first so lazy images load,
 * which a plain full-page screenshot does not do. Output is git-ignored (qa/screenshots).
 */
const SECTIONS = [
  '.hero',
  '#evolution',
  '.chapter--options',
  '.explorer',
  '.chapter--craft',
  '.chapter--pizza',
  '.chapter--dining',
  '.chapter--drinks',
  '.dessert',
  '.chapter--space',
  '.chapter--final',
  '.site-footer',
]

test('capture homepage chapters after lazy images load', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('desktop'), 'desktop section review')
  await page.goto('/')
  await page.waitForLoadState('load')
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y)
    await page.waitForTimeout(120)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(400)
  for (const selector of SECTIONS) {
    const el = page.locator(selector).first()
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(250)
    const name = selector.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')
    await el.screenshot({ path: `qa/screenshots/section-${name}.png` })
  }
})
