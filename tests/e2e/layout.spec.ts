import { expect, test } from '@playwright/test'
import { ROUTES } from './helpers'

const WIDTHS = [320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1440, 1920, 2560]

test('no route has horizontal page overflow at any tested width', async ({ page }) => {
  test.setTimeout(240_000)
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of ROUTES) {
      await page.goto(route)
      await page.waitForLoadState('load')
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `${route} overflows by ${overflow}px at ${width}px`).toBeLessThanOrEqual(0)
    }
  }
})
