import { expect, test } from '@playwright/test'

/**
 * Repeated route navigation must not leak JavaScript heap: timelines, ScrollTrigger instances,
 * the GSAP ticker, Lenis and frame images should all be released on route change.
 * Measured with Chrome DevTools Protocol after forced garbage collection (Chromium only).
 */
test('repeated route navigation does not grow the JavaScript heap', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('desktop'), 'desktop heap check')
  test.setTimeout(180_000)
  const client = await page.context().newCDPSession(page)
  await client.send('HeapProfiler.enable')
  const usedHeap = async () => {
    await client.send('HeapProfiler.collectGarbage')
    const usage = await client.send('Runtime.getHeapUsage')
    return usage.usedSize
  }

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const cycle = async () => {
    for (const label of ['Menu', 'Experience', 'Visit', 'Home']) {
      await page.locator('.primary-nav').getByRole('link', { name: label, exact: true }).click()
      await page.waitForTimeout(250)
    }
  }

  // Warm up once so one-off caches (fonts, code-split chunks) are not counted as growth.
  await cycle()
  const warm = await usedHeap()
  for (let i = 0; i < 6; i++) await cycle()
  const after = await usedHeap()
  const growthMb = (after - warm) / (1024 * 1024)
  test.info().annotations.push({ type: 'heap-growth-mb', description: growthMb.toFixed(2) })
  expect(growthMb, `heap grew by ${growthMb.toFixed(2)} MB over 24 route changes`).toBeLessThan(8)
})
