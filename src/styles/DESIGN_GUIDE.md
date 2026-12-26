# Creativals design guide

The site uses the design system from the team's design handoff (light theme,
one deep indigo, Figtree with Newsreader italic for emphasis). This file is the
working reference for anyone styling a page.

## Where things live

| File | What it holds |
| --- | --- |
| `tokens.css` | Fonts, colour, type and layout variables, base rules, the `.nx` scoped reset |
| `system.css` | Shared components: buttons, links, labels, headings, frames, sections, cards, FAQ, tables |
| `shell.css` | Header, dropdown menus, closing band, footer, floating actions |
| `home.css` | Homepage-only sections (imported by `HomePage.jsx`) |
| `legacy.css` | Bridge for pages not yet ported: old `cx-*` classes drawn in the new style |
| `theme.css` | Entry point imported by `App.jsx`; imports the files above |
| `components/ui/ds.jsx` | React primitives: `Arr`, `Dot`, `SecLabel`, `Rv`, `Frame`, `SwipeBar` |

Page-specific CSS is imported by the page that needs it, never added to
`theme.css`.

## Tokens

Colour: `--bg #FBF8F3` page, `--card #FFFFFF`, `--tint #F4EFE6` and `--lav #ECE7F6`
alternate bands, `--ink #0D0D10` text, `--mute #57554F` secondary text,
`--line #DDD7CC` hairlines, `--navy #1D1A8A` brand surfaces and primary
buttons, `--blue #2A20D2` accents and hover, `--sun #F2B40C` accent on indigo
only, `--band #0E1220` showcase band.

Type: `--sans` Figtree for everything, `--serif` Newsreader italic for the
emphasis phrase of a heading and for short pull lines.

Layout: `--max 1500px`, `--pad clamp(18px, 4.6vw, 76px)`, `--sec-y` section
padding, `--hd` header height. Breakpoints: 1280, 1080 (menu becomes a sheet),
900, 720 (phone).

## Rules

1. Wrap a ported area in `.nx` (header, footer and each ported `<section>` have
   it). Element resets only apply inside `.nx`.
2. Headings: sans, weight 500, with the emphasis phrase in
   `<span className="dim">` (or `<em>` in an H1) ending in `<Dot />`, the blue
   full stop. `<Dot ch="?" />` for other final punctuation.
3. No long dashes in visible text. Use a comma, colon or semicolon. Alt text
   and structured data keep their original wording.
4. Buttons are pills: `.btn` plus `.btn-ink` (primary), `.btn-line` (secondary),
   `.btn-paper` / `.btn-ghost` (on indigo). Text links use `.tlink`. Labels end
   with `<Arr />`, not a typed arrow.
5. Separate with hairlines (`--line`) and whitespace. Cards are reserved for
   panels that swap content; no drop-shadow boxes.
6. Client screenshots use `<Frame />` (16:10, shown whole, never cropped).
7. Decoration adds no text: draw it with CSS or mark it `aria-hidden`.
8. Motion is an enhancement. Gate it with `isCalm()`; it must be off under
   reduced motion and during the prerender snapshot.
9. Tap targets are at least 44px; focus ring is 2.5px `--blue` (`--sun` on
   indigo).

## Prerender safety

Some routes are saved as a browser snapshot and then hydrated. The first client
render must produce the same elements and text as the snapshot:

- Never add or remove React elements in an effect on first load. Scroll and
  reveal states are set with `classList`, not React state.
- Anything that writes text after load (clocks, count-up) must be skipped when
  `navigator.webdriver` is true.
