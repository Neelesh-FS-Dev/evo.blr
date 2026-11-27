# DESIGN_DIRECTION: EVO

## Concept

**Beyond the plate.** EVO is a vegetarian restaurant that wants to look like a contemporary food campaign, not a health-food template. The site tells one story in order: the dish, its making, the table, the evening, and then the invitation to visit.

Proposed headline: "Vegetarian. Reimagined." Proposed line: "Beyond the ordinary. Beyond the plate." Both are concepts for the owner to accept or change, not existing EVO slogans.

## Three directions compared

| | A. Culinary Gravity | B. EVO After Dark | C. The Art of Vegetarian |
|---|---|---|---|
| Surface | Deep emerald, cinematic | Dark forest, teal upholstery, chilli accents | Ivory gallery surfaces |
| Signature | Scroll-driven dish sequence | Dining and evening sections | Editorial menu and typography |
| Strength | Most distinctive; matches the photography | Matches EVO's real interiors | Clear and readable for menus |
| Risk | Heavy motion if overdone | Can feel nightclub-like | Can feel generic restaurant |
| Use | Primary identity | Dining, drinks, evening chapters | Menu, visit, editorial text |

**Decision:** the brief's recommendation, adopted. A is the primary identity, B supplies the evening chapters, and C supplies the menu and visit pages. The three share one palette and one type system, so they read as a single identity.

## Why this direction fits EVO's own material

- EVO's photographs are dark and warm: emerald and black backgrounds, lit tables, teal seating. Emerald surfaces match them without any added effect.
- Its campaign typography is editorial and serif. Instrument Serif carries headlines, and DM Sans carries the functional text.
- Its posts already use the Choose-your-table and "Set gently. Admired briefly." lines, which fit a scroll narrative.
- The brand's own colour pairing of teal and emerald is kept. Chilli red is used once, for the pizza chapter, as the brief suggests.

## What was rejected, and why

- **Generic organic-food styling.** No leaf icons, no green gradients, no farm-to-table textures. The brief forbids them.
- **Card grids of dishes.** Replaced by the tabbed explorer and asymmetric chapters.
- **Glassmorphism, neon glow, purple gradients, custom cursors.** Not used.
- **Full-screen loader.** Not used. The page renders at once, and the sequence shows its poster.
- **A WebGL hero.** Not built. No suitable 3D asset exists (see `3D_ASSET_PIPELINE.md`). A 2.5D photograph with a damped tilt on fine pointers is used instead, and it is described honestly as 2.5D.
- **Previous Codevirel layouts** (Pausa, Farro, People & Co, KAMARI). Nothing reused. The composition is built from this brief.

## Chapter plan

| # | Chapter | Treatment | Asset |
|---|---|---|---|
| 01 | Vegetarian, Reimagined | Editorial headline over a 2.5D dish | Ramen still |
| 02 | The Evolution of Flavour | Pinned, scrubbed frame sequence, five stages | 60 frames from the plating film |
| 03 | Elevated Vegetarian Options | Asymmetric text and offset photograph | Tomato spaghetti |
| 04 | Discover the Food | Accessible tabs with a large photograph | Five dish stills |
| 05 | Culinary Craft | One dominant film, paused off screen | Cheese-pull film |
| 06 | The Art of Sharing | Chilli-red surface, the only use of the colour | Flamma Pizza |
| 07 | A Different Kind of Dining | Two offset guest photographs | Guests (release needed) |
| 08 | Drinks and Sweet Endings | Midnight drinks, ivory dessert | Drink and dessert stills |
| 09 | Life at EVO | Wide interior and a small mural | Interior and mural |
| 10 | Your Table Awaits | Film background, reservation first | Evening film frame |
| 11 | Footer | Lockup, verified contact, notice | Lockup |

Three signature experiences were chosen, as the brief asks: the hero, the Evolution of Flavour, and the dish explorer. The rest stay readable and fast.

## Copy rules applied

- Dish names and descriptions come only from EVO's own posts, with the source on the page.
- Campaign lines are marked as EVO's own. Lines written for the concept are marked as proposed.
- No prices, ratings, opening hours, dietary labels, testimonials, or awards.
- The site says it is an independent concept and not an official EVO site.
