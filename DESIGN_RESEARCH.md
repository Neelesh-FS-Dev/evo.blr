# DESIGN_RESEARCH: EVO

Research date: 27 November 2026. Method: page content, metadata and structured answers read through Firecrawl. **No reference was viewed in a real browser by eye.** Motion and layout conclusions rest on the descriptions the pages give, plus the case studies' own text. Where a page did not show what was needed, the entry says so.

## 1. Reference access log

| Reference | URL | Accessed? | What was learned | Limitation |
|---|---|---|---|---|
| MotionSites: scroll-animated website lesson | https://www.motionsites.ai/lesson/build-scroll-animated-website-with-ai | Yes (HTTP 200) | Process: pick a visual direction, prepare an animated background, use a detailed prompt | The page does not mention GSAP, ScrollTrigger or Lenis. Implementation detail is absent. |
| MotionSites: 3D scroll website lesson | https://www.motionsites.ai/lesson/build-3d-scroll-animated-website-with-ai | Yes (HTTP 200) | Seven steps: multi-view references, image-to-3D, GLB at 1 to 2K textures, Three.js, tone mapping, optimisation, scroll transforms | Lesson text only. No code. |
| MotionSites library | https://motionsites.ai/ | Yes (HTTP 200) | Restaurant examples listed: Noodle Twirl, Ice Monastery, Rooftop Dining | Each example was not opened. Free and paid status was not visible. |
| TÒPAS, live site | https://bar-topas.ch/ | Yes (HTTP 200) | French-language tapas bar site. Its homepage source did not show the 3D scene. | Used for context only. The 3D behaviour was studied from the prompt below. |
| TÒPAS, 3D prompt | https://www.tripo3d.ai/3d-prompts/topas-3d-restaurant-website-prompt | Yes | Five scroll assembly stages (bread, raclette, gherkin, pearl onion, bamboo pick). Active labels and a thin progress line. Reversible. Soft contact shadows. Three.js or R3F with GSAP ScrollTrigger. | A prompt description, not the built site. Its food models and brand must not be copied. |
| BAAN floating pad thai | https://motionsites.org/prompts/baan-pad-thai-spiral-restaurant-landing | Yes | Noodles spiral in the air, hairline labels name each ingredient, then settle onto a plate. | The reference includes shrimp, so only the motion principle is used. |
| EMBER | https://toankhontech.com/en/work/ember | Yes | Five vertical food scenes with an appearance transition (no zoom). A 3D burger separates into layers on scroll. Blender, Three.js, GSAP, Lenis. Content stays clear under reduced motion. Restaurant information follows the storytelling. | Case-study text, not the live site. |
| Awwwards restaurant nominees | https://www.awwwards.com/websites/restaurant/ | Yes (list only) | Qissa (a single cinematic scroll story), Ballena Fine Dining (gastronomy as cultural expression), Casa Momo, Délice, Son Daven, Tabela, Burrito Madre | Detail pages gave summaries only. The live sites were not inspected. |
| Curated | https://curated.design/ | Yes | Listing of live sites, including Brew & Bloom | Listing only. |
| Godly | https://godly.website/ | Redirected to recent.design | No restaurant entries on the page | Not useful. |
| Siteinspire | https://www.siteinspire.com/ | Yes | Hospitality entries: Husk, Chambres d'Amis | Not opened. |
| Lapa Ninja restaurant category | https://www.lapa.ninja/category/restaurant/ | **No: HTTP 404** | Nothing | Inaccessible at that URL. |
| React Bits, Circular Gallery | https://reactbits.dev/components/circular-gallery | Yes | Props: items, bend, itemSize, gap, wave, snap, autoScroll, grayscale, openOnClick and others. | Dependencies and licence not on the page. **Not used.** |
| React Bits, Scroll Stack | https://reactbits.dev/components/scroll-stack | Yes | Cards pin and stack, then dim as a deck. | Dependencies and licence not on the page. **Not used.** |
| React Bits, Scroll Float | https://reactbits.dev/text-animations/scroll-float | Yes | Text floats in on scroll. Depends on GSAP. | Licence not on the page. **Not used**, since the site already has GSAP and the effect was not needed. |
| React Bits, Chroma Grid | https://reactbits.dev/components/chroma-grid | Yes | Grayscale photo cards, with colour returning under a cursor spotlight. | Licence not on the page. **Not used**, since it is a card grid, which the brief forbids. |
| Aceternity, 3D Card Effect | https://ui.aceternity.com/components/3d-card-effect | Yes | CSS perspective tilt on hover, built with React and Tailwind. | Licence and pricing not on the page. **Not used.** The hero tilt was written directly. |
| shadcn/ui | https://ui.shadcn.com/ | Yes | Composable components on Radix primitives. | Licence not on the page. **Not used**, since the site needed only one dialog and one menu, which were written directly. |
| Codrops | https://tympanus.net/codrops/ | Yes | Tutorials on WebGL, shaders and scroll | The page carries `robots: noai, noimageai`. **Reference only. No demo code or assets reused.** |
| Behance, Dribbble, Designspiration, Land-book, 21st.dev, magicui, hover.dev, Webflow | Listed in the brief | **Not inspected** | | Time and the reference budget. Say so if these are needed. |

**Count against the brief's "at least six":** TÒPAS, BAAN, EMBER, the two MotionSites lessons, Qissa, Ballena and the Awwwards nominee list are named references. Of these, TÒPAS, BAAN and EMBER were read in full, and the rest at summary level.

## 2. Section-by-section adaptation

Each section records the reference it draws on, what was adapted, and the limitation.

| Section | Reference | Observed principle | Adaptation (original) | Implementation | Desktop / tablet / mobile | Accessibility | Performance | Limitation |
|---|---|---|---|---|---|---|---|---|
| Hero | TÒPAS (floating food), BAAN | Dimensional food with a clear headline | One EVO photograph with an editorial headline and a damped 4 to 6 degree tilt on fine pointers | Image, `gsap.quickTo`, CSS | Two columns / two columns, scaled / stacked | Headline is static text. Tilt is disabled for touch and reduced motion. | One LCP image at 1080 px, `fetchpriority="high"` | No real 3D (see 3D_ASSET_PIPELINE.md) |
| Signature scroll | TÒPAS, BAAN, MotionSites, EMBER | Scroll drives the food | Evolution of Flavour, five stages, 60 real frames | Canvas, ScrollTrigger pin and scrub | Pinned / pinned on large screens, static below 900 px / static | Canvas labelled. All stage text in a static list in the reduced-motion version. | Frames load in order, at most three in flight | No ingredient separation frames exist, so none are shown |
| Typography | Editorial culinary campaigns (EVO's own) | Large serif, short lines | Instrument Serif headlines, DM Sans body, clamp scales | CSS tokens | Scales with clamp | Contrast checked | Self-hosted fonts | None |
| Menu | Functional premium restaurant sites (not inspected in depth) | Clear categories, no dramatic motion | Anchor categories with active state, per-item source | React, IntersectionObserver | Two columns / one column with horizontal category strip / same | Lists, headings, `aria-current` | Text only, no images | Prices and full menu not available |
| Dish explorer | Brief section 29, React Bits concepts | Editorial split, no hover-only content | Vertical ARIA tablist, five dishes | React, keyboard handling | Split / stacked with horizontal tabs / stacked | Roving tabindex, arrow, Home, End | One image at a time | None |
| Culinary craft | EMBER (cinematic food imagery) | One dominant film | Cheese-pull film, paused off screen | `LazyVideo`, IntersectionObserver | Full width / full width / full width | Pause control, captions | Loads only when near view | Film carries no sound |
| Pizza | Brief section 32 | Colour contrast | Chilli-red surface, Flamma Pizza still | CSS | Split / stacked / stacked | Ivory on chilli, 6.16:1 | One still | None |
| Dining | Brief section 35 | Human-centred scenes | Two offset guest photographs | `ResponsiveImage` | Offset / stacked / stacked | Alt text describes scene, not people | Lazy | Releases needed |
| Drinks and dessert | Brief sections 33 and 34 | Two surfaces | Midnight drinks, ivory dessert | CSS | Split / stacked / stacked | Named drinks as text | Lazy | Drink images are from a person-with-drink still |
| Space | EMBER container motion (not used) | Wide plus small image | Wide interior and a small mural | CSS grid | Asymmetric / stacked / stacked | Alt text | Lazy | No virtual tour (none exists) |
| Gallery | Brief section 39, React Bits Circular Gallery (rejected) | Intentional grid, not masonry | Three-column grid, native dialog lightbox | `<dialog>`, arrow keys | Three / two / one column | Focus contained, Escape, labelled tiles | Thumbnails lazy | No WebGL gallery |
| Visit | Brief section 41 | Verified practical facts | Address, tel, District, directions, map on request | Links, click-to-load iframe | Two columns / one / one | Headings, labelled map | Map loads only on request | Opening hours not published |
| Final CTA | Brief section 42 | Illuminated evening photograph | Evening film frame with a dark scrim | CSS, image | Full / full / full | Reserve action first | One lazy image | None |
| Footer | Brief section 43 | Brand-led, not four columns | Lockup, verified contact, quick links, notice | CSS grid | Three columns / two / stacked | Landmark, labelled lists | None | None |
| Navigation | Brief section 18 | Compact and accessible | Five links plus reserve, mobile dialog | Router links, dialog | Visible / visible, compact / hamburger | Focus trap, Escape, restore, inert page | None | None |

## 3. Mandatory mapping (brief section 12)

| Required mapping | What was done |
|---|---|
| Hero → 3D food references | Hero follows TÒPAS and BAAN's composition principles as a 2.5D photograph. No 3D, for the reasons in 3D_ASSET_PIPELINE.md. |
| Signature scroll → TÒPAS, BAAN and MotionSites | Implemented as a pinned sequence of real frames, using the scrub principle from MotionSites and EMBER. |
| Typography → editorial culinary campaigns | Serif display type, short headlines, EVO's own campaign lines. |
| Menu → functional premium restaurant references | Built for function: categories, sources, no dramatic motion. |
| Dish gallery → React Bits or custom gallery | Custom accessible grid and native dialog. No React Bits component used. |
| Restaurant footage → EMBER and hospitality references | One dominant film, paused and captioned. |
| Navigation → premium accessible hospitality navigation | Accessible dialog navigation, no decorative cursor or glass effect. |
| Footer → original brand-led composition | Lockup plus verified contact details. |

## 4. Component decisions (brief section 11)

Use is limited to what improves the experience. Nothing is installed from a component library, and each concept is written in this codebase. Licences were not verified on the pages read, so nothing was copied.

| Component | Decision | Reason |
|---|---|---|
| Circular Gallery | Not used | Needs WebGL. The brief says the gallery must work without it. |
| Scroll Stack | Not used | Card-stacking is a repetitive card pattern. |
| Scroll Float | Not used | The site has no headline animation that needs it. |
| Chroma Grid | Not used | A card grid, forbidden by the brief. |
| 3D Card Effect | Not used | The hero tilt is written directly and is subtler. |
| Tabs (Aceternity) | Not used | The explorer's tablist is written to the ARIA pattern. |
| shadcn/ui dialogs | Not used | The native `<dialog>` gives focus containment and Escape. |
