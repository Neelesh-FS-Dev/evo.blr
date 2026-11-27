# QA_REPORT: EVO website concept

Date: 27 November 2026. Final results are in the table below. Everything listed under "Executed" was run in this session. Anything not run is listed under "Not run" with the reason.

## 1. Summary

| Check | Command | Result |
|---|---|---|
| TypeScript project check | `npm run typecheck` | Passed, 0 errors |
| ESLint, with React Hooks and jsx-a11y rules | `npm run lint` | Passed, 0 problems |
| Unit tests (scroll maths, content honesty, media manifest) | `npm run test` | Passed, 15 of 15 |
| Production build | `npm run build` | Passed |
| End-to-end, desktop 1440 px, tablet 820 px, mobile 390 px | `npx playwright test` | 103 passed, 20 skipped by design, 0 failed, 0 flaky |
| Axe WCAG 2.2 AA (serious and critical) on all five routes, in all three projects | part of the e2e run | 0 serious or critical violations |
| Horizontal overflow at 14 widths (320 to 2560 px) on all five routes | part of the e2e run | 0 overflows |
| Repeated route navigation heap growth | part of the e2e run | 0.78 MB over 24 route changes (limit 8 MB) |
| Lighthouse, five routes, desktop and mobile | `npm run lighthouse` | Accessibility and Best Practices 100 on all ten; performance and LCP gaps on mobile, see PERFORMANCE_REPORT.md |

Skips by design: 20 tests are scoped to one viewport each. For example, the pinned sequence runs only on desktop, and touch checks run only on mobile. The count of skips is therefore expected, not a sign of missing coverage.

## 2. Bugs found and fixed during QA

Each item below was reproduced, fixed, and covered by a test or a rerun.

| # | Problem | Cause | Fix | Covered by |
|---|---|---|---|---|
| 1 | **Navigating from the homepage to another page blanked the whole site** (`removeChild` error, React unmounted the root) | ScrollTrigger moved the pinned section into a spacer. React then removed the node from the wrong parent. | Pin teardown moved to a layout effect, so it reverts before React removes the node. Added `PageErrorBoundary` so any page-level failure shows a recovery panel with reservation and call links. | `navigation.spec.ts` "client-side navigation away from the pinned homepage keeps the app intact" |
| 2 | The mobile menu panel covered its own **Close** button | The panel was positioned from the top of the viewport, over the header bar | Panel starts below the header bar | Verified by screenshot `mobile-390-mobile-nav-open.png`; focus-trap and Escape tests |
| 3 | The first Tab press skipped the skip link | Focus was moved to `<main>` on first page load | Focus moves only on real route changes | "keyboard users can skip to the main content" |
| 4 | Clicking "Desserts" in the menu stopped at 242 px, not at the section | Lenis anchor handling computed its target at click time, while the browser also jumped to the fragment | Lenis anchor handling turned off. The browser's fragment navigation and `RouteScrollManager` handle it. | "menu: categories link to sections" |
| 5 | The footer jumped down after load on experience, gallery, menu and visit (**CLS 0.4**) | Secondary routes were lazy chunks, so `<main>` was empty at first and grew after load | Secondary pages imported statically (a few kB each) | Lighthouse: CLS 0.000 to 0.027 on all routes |
| 6 | The hero image was discoverable only after JavaScript ran | Image set in React only | Hero preloaded from `index.html` with the same srcset | Lighthouse LCP discovery checklist now passes |
| 7 | The play/pause button failed contrast | No styles for the film controls, so the browser default was used | Styled ivory on ink (15:1) | axe `color-contrast` |
| 8 | The explorer text failed contrast on the tablet homepage | The panel faded in on first render, and axe scanned it mid-fade | Fade runs only after a visitor changes dish | axe on `/` at 820 px |
| 9 | The header logo sat on a dark rectangle | The global image rule gave every image a background | Logo images transparent | Screenshot review |
| 10 | Gallery tiles had hard-coded 640x640 intrinsic size (layout shift risk) | Placeholder dimensions | Each tile uses its real image size | Layout check |
| 11 | The first sequence frame stayed blank at 0% | ScrollTrigger reports the exact start as inactive, so the ticker skipped the draw | Draw at progress 0 as well | Screenshot `desktop-1440-evolution-0.png` |
| 12 | The sequence's last frames showed the logo end card | The 25 s clip ends on a white logo card | Frames taken from the first 20 s only | Frame contact sheet review |
| 13 | Two table photographs were paired with the wrong file | Index mismatch in the media script | Corrected mapping; crops re-checked on contact sheets | Media review |
| 14 | The pizza film was a stacked three-shot collage | Source review | Rejected; the Flamma Pizza still was used | Media review |
| 15 | Earlier Lighthouse runs failed with `chrome-error` | Keep-alive sockets on the preview server | Lighthouse uses a dedicated static server that closes each connection (`scripts/serve-dist.mjs`) | Ten successful Lighthouse runs |
| 16 | Playwright runs failed with `ERR_CONNECTION_REFUSED` partway through | Port 4173 belongs to another local project (`alt_by_syah`), and server reuse was on. The likely failure mode is that Playwright's readiness check passed against a server that then stopped. This is inferred, not proven. | This project uses ports 4273 (tests) and 4283 (Lighthouse). Server reuse is off, so every run starts its own server. The other project's process was not touched. | Clean full runs |
| 17 | A test expected the wrong element to receive focus, and one checked wording that is on another page | Test error | Test corrected | Passing after correction |

## 3. Executed checks

### 3.1 Functional (Playwright, Chromium)

| Area | What was checked | Result |
|---|---|---|
| Routes | `/`, `/menu`, `/experience`, `/gallery`, `/visit`, unknown path. One h1, title, status 200, no page errors. | Passed |
| Reservation | CTA targets the verified District URL, opens in a new tab, `rel` has `noopener` | Passed (booking not submitted) |
| Telephone | Visit page tel link `tel:+918792063399` | Passed |
| Opening hours | Visit page shows no hours; states they are not published | Passed |
| Footer | Independent-concept notice present | Passed |
| Navigation | Desktop and tablet show the primary nav; mobile collapses it | Passed |
| Mobile menu | `aria-expanded`, focus moves in, Tab trapped across 12 presses, Escape closes, focus restored, scroll locked, page inert | Passed |
| Route change | Mobile menu closes; focus lands on `<main>` | Passed |
| Dish explorer | Arrow Down and Up move the selection and focus; Home and End; click shows source | Passed |
| Gallery | Filter (pressed state), open lightbox, Arrow Right updates the count, Escape closes, focus returns to the tile; every tile has an accessible name | Passed |
| Visit map | Map loads only after the visitor asks | Passed |
| Menu | Category link scrolls to the section; active category updates; no prices or dietary claims in the text | Passed |
| Pinned sequence | Stage text advances forward, and returns when scrolled back | Passed |
| Reduced motion | No canvas, static stage list shown, hero scroll cue visible | Passed |
| Touch | Hero tilt disabled where the fine-pointer media query does not match | Passed |
| Navigation regression | Client-side route changes from the pinned homepage keep the app intact | Passed |
| Skip link | Off-screen until focused | Passed |

### 3.2 Accessibility

- **Axe WCAG 2.2 AA**, tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`. Run on all five routes in three viewports. The test asserts zero serious or critical violations. **Moderate and minor findings were not reviewed.**
- **Keyboard**: skip link, primary nav, dish tablist (roving tabindex), gallery filters and lightbox, mobile dialog trap, film pause control.
- **Focus**: 2 px champagne focus ring, 3 px offset, on every interactive element.
- **Targets**: 44 px minimum on buttons, links, chips, nav links and the menu toggle.
- **Alternatives**: every image has alt text describing what is visible, and decorative images have empty alt. Films have a WebVTT caption track that states they are silent.
- **Motion**: reduced-motion path tested. Films do not autoplay under reduced motion, and they have a visible pause control.
- **Contrast**: pairings listed in DESIGN_SYSTEM.md, all AA except champagne on ivory, which is never used for text.
- **Not run**: screen reader testing (NVDA, VoiceOver, TalkBack). Manual assistive-technology testing is still needed.

### 3.3 Layout

- No horizontal page overflow at 320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1440, 1920 and 2560 px, on all five routes.
- Screenshots reviewed at 1440 px (desktop), 820 px (tablet) and 390 px (mobile). Each is listed in section 4.

### 3.4 Resource cleanup

- JavaScript heap growth over 24 client-side route changes (after one warm-up cycle, forced garbage collection): **0.78 MB**. Limit: 8 MB.
- Timelines, ScrollTrigger, ticker callbacks, Lenis and frame images are released on unmount (verified by design and by the heap test).

### 3.5 Lighthouse

Ten runs. Full table in PERFORMANCE_REPORT.md. Accessibility and Best Practices were 100 on all ten. Performance was 97 to 100 on desktop, and 81 to 100 on mobile. The three mobile routes below 90 are the homepage, experience and gallery.

**Note on timing:** the final Lighthouse run started before the first-frame fix (item 11 above). That fix changes only one draw call at progress 0, and does not change resources loaded, so the numbers are still representative.

## 4. Screenshots

All are in `qa/screenshots/` (git-ignored). Reproduce with `npx playwright test`.

| File | What it shows | Reviewed |
|---|---|---|
| `desktop-1440-home-hero.png` | Hero at 1440 px | Yes |
| `desktop-1440-evolution-0.png` | Sequence at 0% after the first-frame fix | Yes |
| `desktop-1440-evolution-50.png` | Sequence at 50% | Yes |
| `desktop-1440-evolution-100.png` | Sequence at 100% | Yes |
| `desktop-1440-evolution-25.png`, `-75.png`, `-reverse-50.png` | Intermediate and reverse stages | Generated, not individually inspected |
| `section-chapter-options.png`, `section-explorer.png`, `section-chapter-pizza.png`, `section-dessert.png`, `section-chapter-drinks.png`, `section-chapter-final.png`, `section-site-footer.png` | Individual chapters, captured after lazy images load | Yes |
| `section-hero.png`, `section-evolution.png`, `section-chapter-craft.png`, `section-chapter-dining.png`, `section-chapter-space.png` | Other chapters | Generated, not individually inspected |
| `desktop-1440-home-full.png` | Full-page capture | Reviewed, and found misleading: lazy images do not load in a full-page capture. The section captures replace it. |
| `tablet-820-home-hero.png` | Tablet hero | Yes |
| `mobile-390-home-hero.png` | Mobile hero | Yes |
| `mobile-390-mobile-nav-open.png` | Mobile menu open, with Close visible | Yes |
| `desktop-1440-lightbox.png`, `*-menu.png`, `*-experience.png`, `*-gallery.png`, `*-visit.png`, `mobile-390-footer.png` | Secondary pages, lightbox and footer | Generated, not individually inspected |

**Visual findings from review:** the homepage uses only the brief's palette, has no card grids, and no decorative 3D. Issues found during review and fixed are items 9 and 11 in section 2.

**Outstanding visual issue (not fixed):** on mobile, the hero and experience images appear after React renders, so the first screen shows the headline before the photograph. This is the LCP gap in PERFORMANCE_REPORT.md.

## 5. Browser coverage

| Browser | Status |
|---|---|
| Chromium (HeadlessChrome 158 via Playwright `channel: chrome`) | Run, all three viewports |
| Mobile viewport emulation in Chromium, with touch | Run |
| Firefox | **Not run.** Playwright's Firefox build is not installed. The brief asks to avoid unnecessary global downloads. |
| WebKit / Safari / iOS Safari | **Not run.** Not installed. WebKit is the one most likely to differ for WebP, `dialog` and video. |
| Android Chrome, physical devices | **Not run.** |

## 6. Not run, and why

| Brief item | Status | Reason |
|---|---|---|
| WebGL unavailable | Not applicable, but checked | No WebGL is used. A code search found only comments. The site needs no WebGL to work. |
| WebGL context loss | Not applicable | No WebGL |
| Model download failure | Not applicable | No model |
| Slow network | Proxied | Lighthouse mobile profile (1.6 Mb/s, 150 ms RTT). No separate network-throttled e2e run. |
| Video playback failure | Not tested | The film has a poster and falls back to it. No test forces a failure. |
| Fast scrolling | Not tested | Lenis and ScrollTrigger were verified by the reverse-scroll test only |
| Device orientation change | Not tested | Layouts were checked at fixed sizes |
| Background tab behaviour | Not tested | The ticker stops when the document is hidden, as the browser does for `requestAnimationFrame`, but this was not checked in a run |
| Directions link | Present, not separately tested | Renders with the address query. Opens Google Maps in a new tab. |
| Frame rate during the sequence | Not measured | No headless FPS measurement |
| Real-device testing | Not done | Emulation only |

## 7. Security and privacy

- **No secrets, keys or credentials** are in the repository. No `.env` files.
- **No forms.** Nothing is collected or submitted by the site. Reservations go to District, and no booking was submitted during testing.
- **No analytics, tracking pixels or third-party scripts.** A search of `src/` and `index.html` found none.
- **External links** use `rel="noopener noreferrer"`. The map iframe loads only after a visitor asks, which sends a request to Google.
- **Fonts are self-hosted**, so no font request goes to a third party.
- **Error reporting** goes to the browser console only (`PageErrorBoundary`). No error data is sent anywhere.
- **Robots:** `noindex, nofollow` in `index.html`, and `Disallow: /` in `public/robots.txt`.
- **Personal data:** guests and staff appear in EVO's photographs. Releases are needed before public launch (see MEDIA_INVENTORY.md).
- **Not configured for production:** a Content Security Policy header, HSTS and other response headers. Add these at the hosting layer.
- **Dependencies:** `npm audit` was not run in this pass. Run it before launch.

## 8. Remaining limitations

1. Mobile LCP and performance miss the targets on the homepage, experience and gallery pages. The cause and the next steps are in PERFORMANCE_REPORT.md.
2. No screen reader testing, and no non-Chromium browser testing.
3. The menu is partial: names and descriptions only, with no prices or complete list. This is a gap in EVO's published information, not a build defect.
4. Opening hours, parking and accessibility details are not published by EVO, so they are not shown.
5. The hero is a 2.5D photograph, not 3D. See 3D_ASSET_PIPELINE.md.
6. The Evolution sequence needs JavaScript and a 2D canvas. Without them, the static fallback is shown.
7. The site is `noindex`. The SEO score of 69 reflects this and will change only when EVO authorises publication.

## 9. Reproduce

```bash
npm install
npm run media          # needs the original files at the repo root, plus ffmpeg and cwebp
npm run qa             # typecheck, lint, unit tests, build, end-to-end
npm run lighthouse     # ten Lighthouse runs into qa/lighthouse/
```
