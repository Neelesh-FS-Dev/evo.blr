# MOTION_SYSTEM: EVO

## Principles

1. **Motion explains the food.** Every movement shows the dish, the making of it, or the table. Nothing moves for decoration.
2. **Reversible.** Scroll progress drives the sequence, so scrolling back returns to the earlier stage.
3. **Never hijacks scroll.** Lenis smooths the wheel. The browser keeps native scrolling for touch and keyboard.
4. **Static is a first-class experience.** Reduced motion, mobile and low-capability devices all receive the same story without pinning.
5. **Clean teardown.** Every timeline, trigger, listener and loop is removed on route change.

## Three motion levels

| Level | Examples | Behaviour |
|---|---|---|
| 1. Signature | Hero dish tilt (fine pointers only), Evolution of Flavour (desktop, pinned) | Scroll- or pointer-driven, damped |
| 2. Editorial | Chapter headlines, figure hover scale (1.02), explorer panel fade (450 ms) | One-shot, short, never repeated |
| 3. Functional | Buttons, menu, chips, lightbox controls, focus ring | 180 ms, colour and border only |

Suggested durations from the brief are honoured: functional controls 150 to 250 ms (180 ms used), editorial reveals 450 to 800 ms (450 ms used), cinematic transitions follow scroll progress.

## Stack

| Concern | Tool | Where |
|---|---|---|
| Scroll progress | GSAP ScrollTrigger (`pin`, `scrub: 0.6`) | `pages/home/EvolutionOfFlavour.tsx` |
| Smooth scrolling | Lenis, driven by GSAP's ticker (one RAF loop) | `motion/SmoothScroll.tsx` |
| Pointer tilt | `gsap.quickTo` (damped) | `pages/home/Hero.tsx` |
| Reduced motion | `prefers-reduced-motion` (CSS and JS) | `motion/useReducedMotion.ts` |
| Breakpoints | `matchMedia` subscription | `motion/useMediaQuery.ts` |

No second animation library is installed. The brief asks against it.

## The Evolution of Flavour

- **Length.** The pin lasts 250% of the viewport height, so the section spans about 350 vh with the pinned stage.
- **Frames.** 60 WebP frames from the first 20 seconds of the noodle-preparation film. The film's final logo card (about 22.8 s onward) is excluded.
- **Mapping.** `frameIndexForProgress(progress, 60)` picks the frame. `stageForProgress(progress, 5)` picks the stage text.
- **Loading.** Frames load in order, at most three in flight. Frames load before any are needed, and the rest stream in behind.
- **Drawing.** A `gsap.ticker` callback draws only while the pinned section is active, and only when the frame index changes. The canvas is sized by device pixel ratio, capped at 1.5.
- **State.** React state changes only when the stage changes (five times per pass), not on every frame.

| Stage | Range | Copy | Origin |
|---|---|---|---|
| 1 | 0 to 20% | "From first heat." | Proposed, describes the opening frames |
| 2 | 20 to 40% | "To the final plate." | Proposed, describes the plating frames |
| 3 | 40 to 60% | "Arrive beautifully." | EVO campaign line |
| 4 | 60 to 80% | "Set gently. Admired briefly." | EVO campaign line |
| 5 | 80 to 100% | "Enjoyed completely." | EVO campaign line |

Ingredient labels were **not** added to the sequence. The brief allows them only where verified. They appear in the explorer's curry panel, from EVO's own ingredient graphic.

## Fallbacks

| Condition | Result |
|---|---|
| Reduced motion | No pin, no canvas. A poster frame and five stage titles in a static list. |
| Viewport below 900 px | Same static layout. No scroll-scrubbed media on mobile. |
| Canvas 2D context unavailable | The poster frame is shown with the same alt text. |
| A frame fails to load | The nearest loaded frame before it is drawn. The canvas is never left black. |

## Film playback (LazyVideo)

- Sources load only within 200 px of the viewport (`preload="none"` until then).
- The film pauses when it leaves the viewport and when the visitor presses Pause.
- Autoplay is off under reduced motion, and the poster is shown.
- A WebVTT caption track states that the films are silent.

## Cleanup and resource rules

- The sequence effect returns a teardown that kills the ScrollTrigger, removes the ticker callback and the resize listener, and stops frame loading. It runs as a layout effect, so the pin is reverted before React removes the node.
- The `PageErrorBoundary` contains any page-level failure, so the header and footer stay reachable.
- Lenis is created once and destroyed on unmount. Its anchor handling is off, because the browser's fragment navigation with `RouteScrollManager` gives a correct result.
- Measured: a 24-route-change run grew the JavaScript heap by 0.78 MB (limit 8 MB). See `PERFORMANCE_REPORT.md`.

## Timing budget

| Item | Value |
|---|---|
| Pin distance | 250 vh |
| Scrub smoothing | 0.6 s |
| Stage transition | 450 ms, ease-out |
| Pointer tilt response | 0.9 s, power 3 ease-out, capped at about 6 degrees |
