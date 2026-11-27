# EVO Bengaluru: website concept

An independent, immersive website concept for **EVO**, an elevated vegetarian restaurant in Jayanagar, Bengaluru. Built by Codevirel Studio as a proposal. **This is not an official EVO website and has not been approved by EVO.** The site is marked `noindex` and stays private until EVO authorises publication.

Stack: React 19, TypeScript, Vite, React Router, GSAP with ScrollTrigger, Lenis, self-hosted fonts. There is no backend and no analytics.

## Quick start

```bash
npm install
npm run media      # builds web media from the original files at the repo root (needs ffmpeg and cwebp)
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run media` | Regenerates `public/media` from the original Instagram files. Idempotent. |
| `npm run typecheck` | TypeScript project check |
| `npm run lint` | ESLint, with React Hooks and jsx-a11y rules |
| `npm run test` | Vitest unit tests (scroll mapping, content integrity, manifest) |
| `npm run build` | Typecheck, then production build to `dist/` |
| `npm run preview` | Serves `dist/` on port 4273 |
| `npm run test:e2e` | Playwright, against the production build. Three projects: 1440, 820 and 390 px. Uses the installed Chrome. |
| `npm run lighthouse` | Builds, then runs Lighthouse on every route, desktop and mobile. Reports go to `qa/lighthouse/`. |
| `npm run qa` | Typecheck, lint, unit tests, build, then end-to-end tests |

## Repository layout

```
index.html                 document shell, noindex, hero preload, restaurant JSON-LD
src/
  App.tsx                  routes, shell, route scroll manager, error boundary
  main.tsx                 fonts and global styles
  content/                 typed content: business facts, dishes and menu, media manifest
  components/              header, footer, responsive image, film player, reservation links
  motion/                  smooth scroll, reduced motion, media queries
  lib/                     scroll maths, focus trap, page metadata
  pages/                   home, menu, experience, gallery, visit, not found
  pages/home/              hero, evolution of flavour, explorer, chapters
  styles/                  tokens, base, layout, home, pages
scripts/
  process-media.sh         media pipeline (ffmpeg, cwebp)
  lighthouse.sh            Lighthouse runner
tests/unit/                Vitest
tests/e2e/                 Playwright, axe, layout, motion, resources
public/                    favicon, robots.txt (disallows all), captions (VTT), media (generated, git-ignored)
```

Original media lives at the repository root and is git-ignored, along with `public/media/`, screenshots and Lighthouse output.

## Documentation

| File | Contents |
|---|---|
| `BUSINESS_RESEARCH.md` | Verified facts, third-party values not shown on the site, open gaps |
| `DESIGN_RESEARCH.md` | Reference access log, section-by-section adaptation, component decisions |
| `DESIGN_DIRECTION.md` | Concept, three directions compared, chapter plan |
| `DESIGN_SYSTEM.md` | Tokens, contrast ratios, type scale, motion, z-index |
| `MEDIA_INVENTORY.md` | All 90 supplied files with metadata, use, and permissions |
| `3D_ASSET_PIPELINE.md` | 3D feasibility audit and decision (no 3D shipped) |
| `MOTION_SYSTEM.md` | Motion levels, the sequence mapping, fallbacks, cleanup |
| `PERFORMANCE_REPORT.md` | Measured bundle sizes, payloads and Lighthouse results |
| `QA_REPORT.md` | Test results, screenshots, accessibility and browser coverage |

## Content rules

- Names and descriptions come only from EVO's own posts. Each item shows its source.
- No prices, ratings, opening hours, dietary labels, testimonials or awards are shown. Hours and prices appear only on third-party listings and are not confirmed by EVO.
- Campaign lines are marked as EVO's own. Lines written for the concept are marked as proposed.
- Reservations use the verified District destination. Booking was not tested, as the brief requires.

## Deployment notes

- Static hosting with an SPA fallback: every unknown path must serve `index.html`.
- Before a public launch: get EVO's written approval, guest-photo releases, the owner's menu data and the vector logo; remove `noindex` from `index.html` and `public/robots.txt`; add the production origin to a sitemap. Canonical URLs use the current origin automatically.
- `npm run media` must run on a machine that has the original files. A fresh clone can build the site, but the images will be missing until the media step runs.

## Limitations

- No real-time 3D. The hero is a 2.5D photograph. See `3D_ASSET_PIPELINE.md`.
- The page content renders after JavaScript runs. A pre-rendered or server-rendered build would improve first paint further.
- Firefox and WebKit were not run in this session. See `QA_REPORT.md`.
