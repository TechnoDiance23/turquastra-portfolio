# Design: Survey Sheet

The portfolio is one topographic survey sheet. Each project is a surveyed feature, and its height is its real commit count. Nothing on the sheet is decoration; every mark follows a map convention and is explained in the legend.

## World

- **Paper and plates.** The page uses printed map plates: paper `#f3f5ee`, vegetation tint `#dde7cf`, ink `#1c2620` / `#44514a`, contour sienna `#a8492a`, hydrography water `#185f80` (light `#6aa4bf`, tint `#d3e6ec`) and grid `#b9c7cc`. Tokens live at the top of `site/assets/styles.css`.
- **Neatline.** The sheet frame has alternating black and white bars, like a map border. Under it sits a collar holding the sheet id, edition and count date.
- **Type.** Sofia Sans Condensed (caps, letterspaced) is the survey lettering and the headings. Sofia Sans is the body text. Alegreya italic marks water, as hydrography is lettered on real maps. All three are self-hosted variable woff2 files in `site/assets/fonts/`, with no external requests.
- **Line meaning.** A solid line means active work and a dashed line means paused or planned. This holds everywhere: contours, plate status, and the vision list.

## Map (`site/assets/site.js`)

- The map is an SVG generated from one feature list. Each feature has landscape (1000×600) and portrait (600×1000) positions.
- Private games are hills and open-source projects are lakes. The ring count is `max(2, round(log10(commits) × 3.4))`.
- Month bands (Oct/Nov/Dec 2026) run across the sheet. Grid references A–F / 1–4 match the `.ref` labels on the project plates.
- The "Upstream" river has six fords, one for each open pull request.
- Every feature is a link to its plate. Hover or focus highlights it.
- Contours draw in once. With `prefers-reduced-motion` they appear static.
- At ≤760px the map turns portrait and month labels run vertically on the right edge. The legend is a `<details>` element that starts folded, so the map comes first.

## Sections

- **Plates (projects).** Each has a grid ref, a status line and screenshots, with facts in a `dl`.
- **Water band (open source).** Lakes and the upstream PR list.
- **Route (engineering).** Six stations.
- **Gazetteer (stats table).**
- **Planned list (vision).** Uses dashed bullets.
- **Index to adjoining sheets (links).** A 3×3 grid with this sheet in the centre.

## Detector notes

Three advisories are intentional and stay:
- the map field sits flush to its frame;
- the neatline bars;
- the hatch on the "unsurveyed" adjoining-sheet cell, which is the map convention for unsurveyed areas.
