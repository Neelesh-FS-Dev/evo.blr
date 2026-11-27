import { expect, test } from '@playwright/test'
import { DISTRICT_URL, ROUTES, collectErrors } from './helpers'

for (const route of ROUTES) {
  test(`route ${route} renders a single h1, a title and no runtime errors`, async ({ page }) => {
    const errors = collectErrors(page)
    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('main')).toBeVisible()
    await expect(page).toHaveTitle(/EVO/)
    await page.waitForLoadState('networkidle')
    expect(errors, errors.join('\n')).toEqual([])
  })
}

test('reservation CTA points at the verified District destination in a new tab', async ({ page }) => {
  await page.goto('/')
  const cta = page.locator('a', { hasText: 'Reserve a Table' }).first()
  await expect(cta).toHaveAttribute('href', DISTRICT_URL)
  await expect(cta).toHaveAttribute('target', '_blank')
  await expect(cta).toHaveAttribute('rel', /noopener/)
})

test('visit page exposes the confirmed telephone link and no opening hours', async ({ page }) => {
  await page.goto('/visit')
  await expect(page.locator('.visit-details a[href="tel:+918792063399"]')).toBeVisible()
  await expect(page.getByText(/has not published opening hours/i)).toBeVisible()
  await expect(page.getByText(/12:00|11 ?pm|11:00/i)).toHaveCount(0)
})

test('unknown routes show the not-found page', async ({ page }) => {
  await page.goto('/no-such-page')
  await expect(page.getByRole('heading', { name: 'Page not found.' })).toBeVisible()
})

test('footer states the independent-concept status', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#site-footer')).toContainText('Independent website concept by Codevirel Studio')
  await expect(page.locator('#site-footer')).toContainText('not an official EVO website')
})
