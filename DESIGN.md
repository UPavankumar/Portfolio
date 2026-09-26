# Design

The site's job: get a visitor talking to Pavan. The subject is AI that replaces manual work, so the page leads with a working conversation (Alfred) and real-time replays of the systems, not stock imagery or diagrams.

## Tokens (src/index.css)

| Token | Value | Use |
|---|---|---|
| `ink` | `#0e0f11` | page background |
| `panel` / `panel-light` | `#16181b` / `#1d2024` | raised surfaces |
| `line` | `#25282d` | borders, dividers |
| `fg` / `mut` / `dim` | `#ecedee` / `#9ba1a8` / `#6b7178` | text, three steps |
| `acc` / `acc-deep` | `#5fb3e8` / `#2f7fb5` | interface accent (buttons, links, focus) |
| project colours | voice `#5fb3e8`, sales `#a78bfa`, e-Invoice `#34d399`, content `#fb923c` | `src/data/colors.ts`; replays re-tint `--color-acc` per project |
| `ok` / `warn` / `err` | green / amber / red | real status only |

Type is Geist Variable, self-hosted via `@fontsource-variable`. Geist Mono is for data (JSON, timings), never decoration.

## Rules

- Colour comes from the moving field (`GradientField.tsx`, a WebGL shader behind page headers and the closing section) and from the per-project colours. Page palettes live in `FieldBackdrop.tsx`. Text never sits on raw colour: the field is always darkened behind copy.
- No gradient text, no decorative grain or grid overlays.
- No eyebrow labels above headings, no section numbers, no em-dashes in visible copy.
- Headings in sentence case. Hero headline at most two lines on desktop.
- Radii: cards 16-20px, controls fully rounded.
- Moving things: the colour field (follows the pointer, pauses off screen), the stack ribbon under the hero (pauses on hover), Alfred's streamed greeting, and the project replays (pause button, play only when visible). Reduced motion freezes all of it.
- No photo of Pavan on the site.
- The custom cursor and trail (`CustomCursor.tsx`) are part of the brand. Leave them as they are.
- Easter egg: typing `animus` on the home page, or the footer link, opens the original Assassin's Creed screen (`AssassinCreedHero.tsx`).
