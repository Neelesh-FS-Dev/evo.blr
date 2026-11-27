# PERFORMANCE_REPORT: EVO

Measured on 27 November 2026 against the production build (`npm run build`, served by `scripts/serve-dist.mjs`). All numbers are **lab measurements** from Lighthouse with simulated throttling. No field data was collected, and none is reported here. Raw JSON is in `qa/lighthouse/` (git-ignored). Regenerate with `npm run lighthouse`.

## Environment

| Item | Value |
|---|---|
| Lighthouse | 13.6.0 |
| Browser | HeadlessChrome 158.0.0.0 (Google Chrome 158.0.8127.89 installed locally) |
| Desktop profile | 10 Mb/s, 40 ms RTT, no CPU slowdown |
| Mobile profile | 1.6 Mb/s down, 150 ms RTT, 4x CPU slowdown (Lighthouse default mobile emulation) |
| Node | 26.13.1 |
| Build tool | Vite 8.4.0, React 19.3.1, GSAP 3.15.1, Lenis 1.3.29 |

## Lighthouse results (final build)

| Run | Performance | Accessibility | Best practices | SEO | FCP (s) | LCP (s) | CLS | TBT (ms) | Speed index (s) | Transfer (KB) |
|---|---|---|---|---|---|---|---|---|---|---|
| desktop: home | 99 | 100 | 100 | 69 | 0.24 | 0.92 | 0.001 | 0 | 0.51 | 1818 |
| desktop: menu | 100 | 100 | 100 | 69 | 0.24 | 0.24 | 0.000 | 0 | 0.25 | 607 |
| desktop: experience | 99 | 100 | 100 | 69 | 0.25 | 0.99 | 0.000 | 0 | 0.29 | 788 |
| desktop: gallery | 97 | 100 | 100 | 69 | 0.24 | 1.22 | 0.000 | 0 | 0.62 | 1123 |
| desktop: visit | 100 | 100 | 100 | 69 | 0.24 | 0.24 | 0.000 | 0 | 0.42 | 607 |
| mobile: home | 84 | 100 | 100 | 69 | 0.90 | 4.65 | 0.000 | 0 | 1.10 | 688 |
| mobile: menu | 100 | 100 | 100 | 69 | 0.90 | 0.90 | 0.001 | 0 | 1.76 | 607 |
| mobile: experience | 81 | 100 | 100 | 69 | 0.90 | 5.18 | 0.027 | 0 | 2.14 | 788 |
| mobile: gallery | 81 | 100 | 100 | 69 | 0.90 | 5.10 | 0.000 | 0 | 2.26 | 911 |
| mobile: visit | 100 | 100 | 100 | 69 | 0.90 | 0.90 | 0.011 | 0 | 1.74 | 607 |

### Against the brief's targets

| Target | Result | Status |
|---|---|---|
| Lighthouse Performance 90+ | Desktop 97 to 100. Mobile 81 to 100: home 84, experience 81, gallery 81 | **Met on desktop. Not met on mobile for home, experience and gallery.** |
| Accessibility 95+ | 100 on all ten runs | Met |
| Best Practices 95+ | 100 on all ten runs | Met |
| SEO 95+ | 69 on all ten runs | **Not met, by design.** The site is `noindex` until EVO authorises publication. The 31-point gap is the robots directive. |
| LCP 2.5 s or less | Desktop 0.24 to 1.22 s. Mobile 0.90 s on menu and visit, but 4.65 to 5.18 s on home, experience and gallery | **Met on desktop. Not met on mobile for three routes.** |
| CLS 0.1 or less | 0.000 to 0.027 on all runs | Met |
| Field INP 200 ms or less | Not measured (lab only). TBT is 0 ms on all runs. | Not measured |

Earlier builds showed CLS 0.4 on four routes, caused by the footer moving after a lazy route chunk rendered. Static route imports fixed it (see QA_REPORT.md).

## Why the mobile home, experience and gallery runs miss

The largest element on these pages is an image: the hero dish, the interior photograph, or the first gallery row. The browser can already discover and prioritise the image (`fetchpriority="high"`, the hero is also preloaded from `index.html`, and no image above the fold uses `loading="lazy"`). The image cannot paint until **React renders it**, and React runs only after the JavaScript bundle is downloaded, parsed and executed.

Under the mobile profile, which combines a 1.6 Mb/s link with a 4x slower CPU, that JavaScript cost dominates:

- The entry bundle is 444 kB raw, or 144 kB gzipped. Lighthouse estimates that about 240 KiB of it is unused on the mobile home page, so code splitting by route would help.
- The menu and visit pages are text-first, so their LCP is text that paints at 0.90 s. That is the same first paint for every route, and it confirms that the delay is in React rendering, not in the network.

Changes already made that did **not** close the gap, and were kept because they are correct:

| Change | Effect on mobile LCP |
|---|---|
| Hero image preloaded from `index.html` with the same srcset | Discovery check now passes. LCP unchanged (4.65 s). |
| Experience and gallery first images loaded eagerly with high priority | LCP unchanged (5.1 to 5.2 s). The image was not the bottleneck. |

## What would close the gap (not implemented in this pass)

1. **Pre-render the public routes at build time** (`react-dom/server` for `/`, `/menu`, `/experience`, `/gallery`, `/visit`) and hydrate on the client. The hero, the headings and the first image would then be in the HTML before any JavaScript runs. This is the change with the largest expected effect, and it is the one the mobile numbers point to. **The effect is not measured yet.**
2. **Move GSAP and Lenis out of the first route bundle.** They are needed only on the homepage, and on desktop. Load them after first paint, or from the home chunk. This would cut the JavaScript that the secondary pages download.
3. Keep the sequence's 60 frames behind the desktop pin (already true for mobile, where a single poster is shown).

Each of these is a real code change that needs its own verification run. None is claimed here.

## Payload budget

| Item | Size | Notes |
|---|---|---|
| JavaScript (entry, one file) | 444,424 B raw, 143,836 B gzip | React, React Router, GSAP with ScrollTrigger, Lenis, site code |
| Stylesheet | 28,555 B raw, 6,109 B gzip | |
| Fonts (self-hosted, Latin subsets) | 5 files, 85,808 B | Instrument Serif and DM Sans, woff2 |
| Hero and dish stills (WebP, 720 and 1080) | 28 files, 1,739,314 B total | Only a subset loads on any one page |
| Evolution frames (WebP, 540x960) | 60 files, 1,199,506 B | Loaded on desktop only, in order, three at a time |
| Craft film (MP4 H.264 / WebM VP9) | 137,132 B / 151,201 B | Loads only when near the viewport |
| Craft poster | 30,444 B | |
| Logo (PNG with alpha) | 26,106 B (ivory), 60,465 B (teal) | Teal is not used at launch |
| Hero 3D model, texture payload, deferred 3D bundle | 0 | No 3D shipped. See 3D_ASSET_PIPELINE.md. |

The desktop home run transfers 1,818 kB because the sequence loads all 60 frames after the page is ready. Mobile home transfers 688 kB, because it shows one poster frame and does not run the pin.

## Memory and resource cleanup

Measured with Chrome DevTools Protocol after forced garbage collection (`tests/e2e/resources.spec.ts`):

| Test | Result | Limit |
|---|---|---|
| JavaScript heap growth over 24 client-side route changes (after one warm-up cycle) | **0.78 MB** | 8 MB |

This covers the ScrollTrigger pin, the GSAP ticker, Lenis and the frame images across route changes. A separate navigation test found a regression that blanked the whole page on a client-side route change from the homepage (a `removeChild` error). It is fixed and covered by a permanent test in `tests/e2e/navigation.spec.ts`.

## Not measured

- Frame rate during the sequence (no headless FPS measurement was taken).
- Real-device runs on mid-range Android or iOS. The mobile numbers are emulation only.
- Field data (CrUX or RUM). None is collected, and none is reported.
- Firefox and WebKit performance. Only Chromium was run.
