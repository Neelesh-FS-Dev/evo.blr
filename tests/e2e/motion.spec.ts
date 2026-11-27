import { expect, test } from '@playwright/test'

test('reduced motion: the signature sequence is static and shows the full story', async ({ page, browserName }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop check')
  void browserName
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.evolution--static')).toBeAttached()
  await expect(page.locator('canvas.evolution__canvas')).toHaveCount(0)
  await expect(page.locator('.evolution__static-stages li')).toHaveCount(5)
  await expect(page.locator('.hero__scroll-line')).toBeVisible()
})

test('pinned sequence: stages advance forward and return when scrolled back', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile') || testInfo.project.name.startsWith('tablet'), 'desktop pinned sequence only')
  await page.goto('/')
  await page.waitForLoadState('load')
  const section = page.locator('#evolution')
  await expect(section).toHaveClass(/evolution--pinned/)
  await expect(page.locator('canvas.evolution__canvas')).toBeVisible()

  const activeTitle = () => page.locator('.evolution__stage-text.is-active .evolution__stage-title').innerText()
  const sectionTop = await section.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  const pinDistance = await page.evaluate(() => window.innerHeight * 2.5)

  await expect.poll(async () => {
    await page.evaluate((y) => window.scrollTo(0, y), sectionTop)
    return activeTitle()
  }).toBe('From first heat.')

  await page.evaluate((y) => window.scrollTo(0, y), sectionTop + pinDistance * 0.85)
  await expect.poll(activeTitle).toBe('Enjoyed completely.')

  // Reversible: scrolling back up returns to the first stage.
  await page.evaluate((y) => window.scrollTo(0, y), sectionTop + pinDistance * 0.1)
  await expect.poll(activeTitle).toBe('From first heat.')
})

test('the hero dish has no pointer tilt on touch devices', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'touch only')
  await page.goto('/')
  // The tilt is only wired for fine pointers. On touch devices that media query does not match,
  // so the dish keeps its resting transform.
  const finePointer = await page.evaluate(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  expect(finePointer).toBe(false)
  const transform = await page.locator('.hero__dish').evaluate((el) => getComputedStyle(el).transform)
  expect(transform === 'none' || transform === 'matrix(1, 0, 0, 1, 0, 0)').toBe(true)
})
