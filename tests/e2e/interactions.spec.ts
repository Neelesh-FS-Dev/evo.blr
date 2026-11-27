import { expect, test } from '@playwright/test'

test('dish explorer: arrow keys, Home and End move the selection and focus', async ({ page }) => {
  await page.goto('/')
  const tabs = page.getByRole('tab')
  await expect(tabs).toHaveCount(5)
  await tabs.first().focus()
  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(1)).toBeFocused()
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel').getByRole('heading', { level: 3 })).toHaveText('Exotic Veg Curry')
  await page.keyboard.press('End')
  await expect(page.getByRole('tabpanel').getByRole('heading', { level: 3 })).toHaveText('Lotus Biscoff Milk Cake')
  await page.keyboard.press('Home')
  await expect(page.getByRole('tabpanel').getByRole('heading', { level: 3 })).toHaveText('Korean-Style Veg Ramen')
})

test('dish explorer: clicking a dish shows its verified description and source', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('tab', { name: 'Quinoa Masala Pani Puri' }).click()
  await expect(page.getByRole('tabpanel')).toContainText('Crispy puchkas filled with wholesome quinoa')
  await expect(page.getByRole('tabpanel')).toContainText('Source: EVO Instagram')
})

test('gallery: filter, open the lightbox, step with arrows, close and restore focus', async ({ page }) => {
  await page.goto('/gallery')
  await expect(page.locator('.gallery-tile').first()).toBeVisible()
  await page.getByRole('button', { name: 'Desserts', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Desserts', exact: true })).toHaveAttribute('aria-pressed', 'true')
  const tiles = page.locator('.gallery-tile')
  await expect(tiles).toHaveCount(2)

  await tiles.first().click()
  const dialog = page.locator('dialog.lightbox')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('1 of 2')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog.getByText('2 of 2')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(tiles.first()).toBeFocused()
})

test('gallery: every tile has an accessible name', async ({ page }) => {
  await page.goto('/gallery')
  await expect(page.locator('.gallery-tile').first()).toBeVisible()
  const tiles = page.locator('.gallery-tile')
  const count = await tiles.count()
  expect(count).toBeGreaterThan(10)
  for (let i = 0; i < count; i++) {
    await expect(tiles.nth(i)).toHaveAccessibleName(/^Open .+/)
  }
})

test('visit: the map loads only after the visitor asks for it', async ({ page }) => {
  await page.goto('/visit')
  await expect(page.getByRole('heading', { level: 1, name: 'Visit EVO.' })).toBeVisible()
  await expect(page.locator('.visit-map iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Show the map' }).click()
  await expect(page.locator('.visit-map iframe')).toHaveAttribute('title', /EVO/)
})

test('menu: categories link to sections and the active category follows scroll', async ({ page }) => {
  await page.goto('/menu')
  await expect(page.locator('#desserts')).toBeAttached()
  await page.getByRole('link', { name: 'Desserts' }).click()
  await expect(page.locator('#desserts')).toBeInViewport({ ratio: 0.1 })
  await expect(page.getByRole('link', { name: 'Desserts' })).toHaveAttribute('aria-current', 'true')
})

test('menu shows no prices or dietary claims', async ({ page }) => {
  await page.goto('/menu')
  await expect(page.getByRole('heading', { level: 1, name: 'Menu' })).toBeVisible()
  const text = await page.locator('main').innerText()
  expect(text).not.toMatch(/₹|Rs\.? ?\d/)
  expect(text).toMatch(/not yet published prices/i)
})
