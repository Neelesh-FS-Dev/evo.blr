import type { Page } from '@playwright/test'

export const ROUTES = ['/', '/menu', '/experience', '/gallery', '/visit'] as const

export const DISTRICT_URL = 'https://link.district.in/DSTRKT/haehohwx'

/** Fail the test if the page logs an error or an uncaught exception (except known third-party noise). */
export function collectErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text()
      // Map embed requests are blocked in automated runs and are not part of the site.
      if (/google\.com|maps\.|gstatic/.test(text)) return
      errors.push(`console: ${text}`)
    }
  })
  return errors
}

export function isMobileProject(testInfo: { project: { name: string } }): boolean {
  return testInfo.project.name.startsWith('mobile')
}
