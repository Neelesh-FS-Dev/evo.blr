# 3D_ASSET_PIPELINE: EVO

## Decision

**No real-time 3D is shipped.** The site uses authentic photography and video, with two honest techniques:

1. A **2.5D photograph** for the hero: one photograph with a damped pointer tilt of about 4 to 6 degrees. It is disabled for touch and reduced motion. It is not called 3D anywhere in the code or copy.
2. A **scroll-controlled image sequence** (Option C in the brief) for the Evolution of Flavour: 60 frames extracted from a real EVO film.

Three.js, React Three Fiber and Drei are **not installed**. The brief says to install them only when the assets justify them. They do not.

## Feasibility audit

| Asset type asked for | Found in the repository | Result |
|---|---|---|
| GLB / GLTF models | None | Not available |
| OBJ / FBX | None | Not available |
| Blender files | None | Not available |
| Transparent food photography (cut-outs) | None. Photographs have backgrounds. | Not available |
| Multi-angle images of one dish | None. Each dish appears in one still or in motion. | Not available |
| High-resolution food photography | Yes: 12 hi-res stills at 3277x4096, plus 1080x1350 stills | Available, used |
| Suitable video | Yes: 47 clips, including a 25 s noodle-preparation clip and a 10 s cheese-pull clip | Available, used |
| Ingredient assets | Yes, inside EVO's "Inside the Exotic Curry" graphic: six real ingredient photographs with labels | Available as text, not as 3D |

## Option selection (brief section 23)

| Option | Chosen? | Reason |
|---|---|---|
| A. Real GLB models with R3F | No | No model. Generating one from a photo would produce a substitute mesh, which the brief forbids. |
| B. 2.5D layered composition with extracted layers | No | No cut-outs. Creating them needs a segmentation tool that is not installed. Not justified for one hero. |
| C. Scroll-controlled image sequence | **Yes** | Real footage, bounded loading, reversible, no WebGL needed. |
| D. Scroll-scrubbed video | No | Seeking is unreliable on iOS Safari and mobile. Frames give the same effect with bounded memory. |
| E. Static photography with subtle motion | **Yes, for the hero** | Authentic, fast, and accessible. |

The brief says not to combine three expensive techniques for one effect. This build uses C for the sequence and E for the hero. The hero tilt is a CSS-style transform on the image, so it costs almost nothing.

## Pipeline (brief section 24): status of each step

| # | Step | Status |
|---|---|---|
| 1 | Select an authentic EVO dish photograph | **Done.** Korean-Style Veg Ramen (26 Nov 2026 post). |
| 2 | Determine whether the dish can be reconstructed accurately | **Not attempted.** One view only, so an accurate reconstruction is not possible. |
| 3 | Obtain consistent multi-angle reference imagery | **Not done.** Owner would need to supply a studio shoot. |
| 4 | Generate or reconstruct the approved model | **Not done.** Blocked by 2 and 3. |
| 5 | Inspect visual accuracy in Blender | **Not done.** No model. |
| 6 | Correct geometry | **Not done.** |
| 7 | Correct orientation and scale | **Not done.** |
| 8 | Optimise textures | **Not done.** The 2D equivalent (WebP at 720 and 1080) is done. |
| 9 | Export as GLB | **Not done.** |
| 10 | Test lighting and materials in the site | **Not applicable.** No model. |

The brief's fallback applies: "If accurate 3D reconstruction is not possible, use actual photographs and video instead."

No generative 3D service was called. No paid API was used. Nothing was purchased.

## What a future 3D hero would need

1. A studio shoot of the signature dish from at least four matched angles, with even lighting and a neutral background (the brief's MotionSites step 1).
2. A reconstruction or modelling pass, checked against the real dish in Blender. Textures at 1K by default, and 2K only where needed.
3. Export as GLB with Meshopt or Draco compression, under the 1 to 3 MB budget.
4. An R3F scene behind a static poster, lazy-loaded, with an error boundary and a WebGL context-loss handler, and no WebGL on the critical path.
5. A capability check, so low-end devices keep the photograph.

Until that exists, the hero stays a photograph, and that is the honest result.

## Assets produced in this build (for reference)

| Output | Source | Method |
|---|---|---|
| 60 sequence frames | `2026-04-25_18-46-30` film | ffmpeg, 0 to 20 s at 3 fps, 540x960, cwebp q70 |
| Hero dish, 720 and 1080 WebP | `2026-11-26_18-37-06` still | ffmpeg crop, then cwebp |
| Logo, ivory and teal PNG | End card of the same film (24.5 s) | Crop, then a luminance-to-alpha mapping |

The full pipeline is `scripts/process-media.sh`, run by `npm run media`. It is reproducible from the original files.
