import { test } from '@playwright/test'

/** Captures screenshots for QA_REPORT.md. Output is git-ignored (qa/screenshots). */
const PAGES = [
  { name: 'home-hero', path: '/' },
  { name: 'menu', path: '/menu' },
  { name: 'experience', path: '/experience' },
  { name: 'gallery', path: '/gallery' },
  { name: 'visit', path: '/visit' },
]

for (const page of PAGES) {
  test(`capture ${page.name}`, async ({ page: p }, testInfo) => {
    await p.goto(page.path)
    await p.waitForLoadState('load')
    await p.waitForTimeout(700)
    const tag = testInfo.project.name
    await p.screenshot({ path: `qa/screenshots/${tag}-${page.name}.png`, fullPage: false })
    if (page.name === 'home-hero') {
      // Full-page capture of the homepage, for layout review of every chapter.
      await p.screenshot({ path: `qa/screenshots/${tag}-home-full.png`, fullPage: true })
    }
  })
}

test('capture signature sequence at 0, 25, 50, 75, 100 percent and reverse', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('desktop'), 'pinned sequence is desktop only')
  await page.goto('/')
  await page.waitForLoadState('load')
  const top = await page.locator('#evolution').evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  const dist = await page.evaluate(() => window.innerHeight * 2.5)
  const steps: [string, number][] = [
    ['0', 0],
    ['25', 0.25],
    ['50', 0.5],
    ['75', 0.75],
    ['100', 1],
    ['reverse-50', 0.5],
  ]
  for (const [label, p] of steps) {
    await page.evaluate((y) => window.scrollTo(0, y), top + dist * p)
    await page.waitForTimeout(900)
    await page.screenshot({ path: `qa/screenshots/${testInfo.project.name}-evolution-${label}.png` })
  }
})

test('capture mobile navigation open state and footer', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'mobile only')
  await page.goto('/')
  await page.locator('.menu-toggle').click()
  await page.waitForTimeout(300)
  await page.screenshot({ path: `qa/screenshots/${testInfo.project.name}-mobile-nav-open.png` })
  await page.keyboard.press('Escape')
  await page.goto('/menu')
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(400)
  await page.screenshot({ path: `qa/screenshots/${testInfo.project.name}-footer.png` })
})

test('capture lightbox', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('desktop'), 'desktop only')
  await page.goto('/gallery')
  await page.locator('.gallery-tile').nth(1).click()
  await page.waitForTimeout(400)
  await page.screenshot({ path: `qa/screenshots/${testInfo.project.name}-lightbox.png` })
})
