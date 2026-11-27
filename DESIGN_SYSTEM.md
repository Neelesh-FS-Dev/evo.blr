# DESIGN_SYSTEM: EVO

The single source of truth is `src/styles/tokens.css`. Components use semantic names only. Raw palette values appear only in that file.

## Colour

| Token | Value | Role |
|---|---|---|
| `--emerald` | `#062D29` | Surface: hero, explorer, evolution section |
| `--teal` | `#006C63` | Accent surface and link colour on ivory |
| `--midnight` | `#071B18` | Page background, footer, drinks |
| `--ivory` | `#F1EBDD` | Text on dark, light surface (dessert) |
| `--chilli` | `#A32629` | Pizza chapter surface |
| `--champagne` | `#C6AC79` | Eyebrows, active states, focus ring, hairlines |
| `--ink-1` | `#101917` | Text on light surfaces |
| `--ink-2` | `#142421` | Raised surfaces, lightbox |

Semantic aliases: `--bg-page`, `--bg-surface`, `--bg-raised`, `--bg-light`, `--bg-accent`, `--bg-teal`, `--text-on-dark`, `--text-muted-on-dark` (ivory at 80%), `--text-accent-on-dark`, `--text-on-light`, `--border-hairline` (champagne at 45%), `--border-on-light`, `--focus-ring`, `--scrim`.

### Contrast (WCAG 2.2, computed 27 Nov 2026)

| Foreground on background | Ratio | AA text (4.5:1) |
|---|---|---|
| Ivory on midnight | 14.99 | Pass |
| Ivory on emerald | 12.48 | Pass |
| Champagne on emerald | 6.77 | Pass |
| Champagne on midnight | 8.12 | Pass |
| Ivory on teal | 5.31 | Pass |
| Ivory on chilli | 6.16 | Pass |
| Ink on ivory | 15.06 | Pass |
| Emerald on ivory | 12.48 | Pass |
| Teal on ivory | 5.31 | Pass |
| Chilli on ivory | 6.16 | Pass |
| Ivory on ink-2 | 13.55 | Pass |
| **Champagne on ivory** | **1.84** | **Fail. Never used for text on light surfaces.** |

Muted text (ivory at 80% over midnight) was checked with axe in the browser. It passes. Source captions use ivory at 62%, which is for tertiary metadata only and is not used for required information.

## Typography

| Role | Family | Use |
|---|---|---|
| Display | Instrument Serif (self-hosted, Latin, regular and italic) | Headlines, dish names, stage titles |
| Body | DM Sans (self-hosted, Latin, 400, 500, 600) | Body, navigation, controls, captions |

| Token | Value | Notes |
|---|---|---|
| `--fs-hero` | `clamp(3rem, 2rem + 6vw, 9.5rem)` | 48 px at 390 px, about 118 px at 1440 px |
| `--fs-section` | `clamp(2.25rem, 1.4rem + 3.2vw, 5.5rem)` | 36 to 88 px |
| `--fs-sub` | `clamp(1.75rem, 1.3rem + 1.4vw, 2.5rem)` | 28 to 40 px |
| `--fs-body` | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` | 16 to 18 px |
| `--fs-small` | 0.875rem | Captions, sources |
| `--fs-eyebrow` | 0.75rem, uppercase, 0.16em tracking | Chapter labels |

Line height: display 0.95 (hero 0.92), body 1.55. Headlines use `text-wrap: balance`. Body uses `text-wrap: pretty`.

## Layout

- Desktop: 12-column grid (`.grid-12`). Breakpoints: 768 px (tablet nav), 900 px (pinned sequence), 1024 px (desktop chapter spans), 1100 px (nav gap).
- Gutters: `--gutter: clamp(1.25rem, 0.5rem + 4vw, 6rem)`. That is about 66 px at 1440, 41 px at 820, 24 px at 390.
- Max content width 1440 px. Container padding is the gutter.
- Chapters use asymmetric spans (5 + 6 + offset), not card grids. Figures keep their photograph's aspect ratio.

## Spacing and shape

`--space-1` (4 px) to `--space-10` (128 px). Corners are square (`--radius-sm: 2px`). The brief asks to avoid pill badges, so there are none.

## Motion

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 180 ms | Controls, hover |
| `--dur-base` | 450 ms | Reveals, stage text |
| `--dur-slow` | 800 ms | Image hover, long reveals |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Default |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Ambient loops |

Reduced motion: a global CSS rule sets animation and transition durations to 0.01 ms. JavaScript checks the same preference (`useReducedMotion`).

## Z-index

| Token | Value | Layer |
|---|---|---|
| `--z-base` | 0 | Background media |
| `--z-canvas` | 1 | Sequence canvas (decorative) |
| `--z-content` | 2 | Page content |
| `--z-header` | 50 | Site header |
| `--z-skip` | 60 | Skip link |
| `--z-dialog` | 100 | Mobile navigation |

The 3D canvas (none is used) would sit below navigation. The sequence canvas sits in the page flow, and it never intercepts navigation because the header is a separate fixed layer above it.

## Focus and touch

- Focus: 2 px champagne outline, 3 px offset, on every interactive element (`:focus-visible`).
- Touch targets: 44 px minimum (`.btn`, `.text-link`, `.menu-toggle`, nav links, chips).

## Components (class reference)

| Component | Source | Notes |
|---|---|---|
| Site header with skip link and mobile dialog | `components/SiteHeader.tsx` | Focus trap, scroll lock, Escape, focus restore |
| Footer | `components/SiteFooter.tsx` | Lockup, verified contact, independent-concept notice |
| Responsive image | `components/ResponsiveImage.tsx` | srcset, sizes, intrinsic size |
| Film with pause | `components/LazyVideo.tsx` | Loads when near view, pauses off screen, captions |
| Reservation links | `components/ReserveLinks.tsx` | District, tel, directions |
| Error boundary | `components/ErrorBoundary.tsx` | Keeps reservation and call details reachable |

## Brand assets

| Asset | Path | Use |
|---|---|---|
| Lockup, ivory | `public/media/brand/evo-logo-ivory.png` | Dark surfaces: header, footer, hero |
| Lockup, teal | `public/media/brand/evo-logo-teal.png` | Light surfaces (none used at launch) |

The lockup is EVO's own. It is not redrawn. Its wordmark, accent square and tagline are kept whole, and only the background is removed. Request the vector master from EVO.
