# Design

The site's job: get a visitor talking to Pavan. The subject is AI that replaces manual work, so the page leads with a working conversation (Alfred) and real-time replays of the systems, not stock imagery or diagrams.

## Tokens (src/index.css)

| Token | Value | Use |
|---|---|---|
| `ink` | `#0e0f11` | page background |
| `panel` / `panel-light` | `#16181b` / `#1d2024` | raised surfaces |
| `line` | `#25282d` | borders, dividers |
| `fg` / `mut` / `dim` | `#ecedee` / `#9ba1a8` / `#6b7178` | text, three steps |
| `acc` / `acc-deep` | `#5fb3e8` / `#2f7fb5` | the only accent |
| `ok` / `warn` / `err` | green / amber / red | real status only |

Type is Geist Variable, self-hosted via `@fontsource-variable`. Geist Mono is for data (JSON, timings), never decoration.

## Rules

- One accent. No gradient text, no neon glows, no decorative grain or grid overlays.
- No eyebrow labels above headings, no section numbers, no em-dashes in visible copy.
- Headings in sentence case. Hero headline at most two lines on desktop.
- Radii: cards 16-20px, controls fully rounded.
- One authored motion moment per page (Alfred's streamed greeting on home). Replays only run on screen and have a pause button; everything respects reduced motion.
- No photo of Pavan on the site.
- The custom cursor and trail (`CustomCursor.tsx`) are part of the brand. Leave them as they are.
- Easter egg: typing `animus` on the home page, or the footer link, opens the original Assassin's Creed screen (`AssassinCreedHero.tsx`).
