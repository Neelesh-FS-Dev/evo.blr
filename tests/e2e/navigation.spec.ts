import { expect, test } from '@playwright/test'
import { isMobileProject } from './helpers'

test('primary navigation is visible on desktop and tablet, collapsed on mobile', async ({ page }, testInfo) => {
  await page.goto('/')
  if (isMobileProject(testInfo)) {
    await expect(page.locator('.primary-nav')).toBeHidden()
    await expect(page.locator('.menu-toggle')).toBeVisible()
  } else {
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()
    await expect(page.locator('.menu-toggle')).toBeHidden()
  }
})

test('mobile menu: focus moves in, Tab is trapped, Escape closes and focus is restored', async ({ page }, testInfo) => {
  test.skip(!isMobileProject(testInfo), 'mobile only')
  await page.goto('/')
  const toggle = page.locator('.menu-toggle')
  await toggle.click()
  const dialog = page.getByRole('dialog', { name: 'Site navigation' })
  await expect(dialog).toBeVisible()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('html')).toHaveClass(/scroll-locked/)
  await expect(page.locator('#main')).toHaveAttribute('inert', '')

  // Focus is inside the dialog, and repeated Tab presses never leave it.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab')
    const insideDialog = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))
    expect(insideDialog).toBe(true)
  }

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()
  await expect(page.locator('html')).not.toHaveClass(/scroll-locked/)
  await expect(page.locator('#main')).not.toHaveAttribute('inert', '')
})

test('mobile menu closes on route change', async ({ page }, testInfo) => {
  test.skip(!isMobileProject(testInfo), 'mobile only')
  await page.goto('/')
  await page.locator('.menu-toggle').click()
  await page.getByRole('dialog', { name: 'Site navigation' }).getByRole('link', { name: 'Menu' }).click()
  await expect(page).toHaveURL(/\/menu$/)
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toBeHidden()
  await expect(page.locator('#main')).toBeFocused()
})

test('keyboard users can skip to the main content', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip-link')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
})

test('the skip link stays off-screen until it receives focus', async ({ page }) => {
  await page.goto('/')
  const box = await page.locator('.skip-link').boundingBox()
  expect(box).not.toBeNull()
  expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(0)
})

test('client-side navigation away from the pinned homepage keeps the app intact', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop pinned sequence only')
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(err.message))
  await page.goto('/')
  for (const label of ['Menu', 'Experience', 'Visit', 'Home']) {
    await page.locator('.primary-nav').getByRole('link', { name: label, exact: true }).click()
    await expect(page.locator('.primary-nav')).toBeVisible()
    await expect(page.locator('main h1, main h2').first()).toBeVisible()
  }
  expect(errors).toEqual([])
})
