# Creativals — Refined Design Language (Editorial Neo-Brutalist)

Every page on this site follows this system. Reference implementations:
`src/pages/HomePage.jsx`, `src/components/home/*.jsx`, `src/components/Navbar.jsx`,
`src/components/Footer.jsx`, `src/styles/theme.css`.

## Palette (ONLY these colors)
- Indigo `--indigo`: `#4338CA` — primary dark surface, sticky header, brand anchor (`7.06:1` with cream, `5.71:1` with yellow)
- Indigo Accent `--indigo-accent`: `#4F46E5` — optional high-energy interactive accent
- Yellow `--yellow`: `#FFD84D` — primary CTA, active markers, full-width accent band (`13.1:1` with ink)
- Cream `--cream`: `#F4F2EC` — primary light surface & light ink on dark
- Ink `--ink`: `#17151A` — dark section surface, primary text on light, crisp hairline borders
- White `--white`: `#FFFFFF` — contrast surface & cards on cream sections
- Extras (sparing): `--red: #C81E1E` (alerts), `--green: #3DDC84` (verified status on dark), `--cell-hi: #FFF8E0` (highlight table cells)
- FORBIDDEN: purple `#7C3AED`, pinks, gradients, glassmorphism, navy `#0F172A`/`#080B14`, neon glows (`text-shadow` / glowing orbs), blinking decorative dots.

## Shape & Border Discipline
- Buttons (`.cx-btn`): `6px` radius, `1.5px` border, subtle `-2px` hover lift (no pill capsules, no scale bounce).
- Cards (`.cx-card`, `.cx-device-frame`): `10px` radius, `1.5px` ink border, restrained `5px 5px 0` hover shadow (no `tilt-l`/`tilt-r` rotation).
- Tags (`.cx-tag`, `.cx-badge`): `4px` flat architectural radius (`>= 11px` mono).
- Filters & category switchers: `.cx-underline-tabs` / `.cx-underline-tab` (single horizontal row, `min-height: 44px`).
- Dense link lists: `.cx-ruled-list` / `.cx-ruled-row` (hairline rows instead of boxed cards).

## Accessibility
- Mark dark/indigo sections with `data-surface="dark"` so `:focus-visible` switches cleanly to `--yellow`; light and yellow surfaces use `#17151A` (`--focus-ring`) for high WCAG contrast.
- Floor all readable UI & mono text at `>= 11px` (`11.5–12px` preferred for labels).
- Interactive mobile targets stay `>= 44px` tall.

## Section Rhythm
Full-bleed alternating sections: indigo / white / cream / ink / yellow.
**Never place two identical background colors adjacent to each other.**
Yellow bands use `borderTop/Bottom: '4px solid #17151A'`.

## Typography
- Display headings: `className="cx-display cx-h2"` (page hero: `cx-h1`), Archivo variable (`114–116%` stretch, `line-height: 0.96–1.01`).
- **Selective emphasis:** Do NOT force italic accent text on every single heading. Reserve italic + accent color for key hero statements or marquee emphasis; structural section H2s can stay upright with selective accent color.
- Body copy: Archivo `15–17px`, `line-height: 1.62`, max prose `60–72ch` (`text-wrap: pretty`).
- Mono labels/CTAs: always import `{ mono } from '../components/ui/primitives'` so `var(--font-mono)` fallback metrics apply uniformly.

## Rules
- NO framer-motion. Use `Reveal` for structure; crisp CSS transitions (`150–200ms ease-out`) for state changes.
- NO gradients, NO glassmorphism, NO fake macOS window dots, NO decorative blinking dots or glows.
- Lucide icons only where functional.
- Keep every page's `useSEO()` call, structured data, canonical tags, and approved business copy intact.
- Buttons/links that navigate internally use `<Link to=...>` with `cx-btn` classes.
