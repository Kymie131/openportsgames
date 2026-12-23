# Design system

How the site looks and the rules that keep it consistent. Every token lives in
`src/app/globals.css`; every component lives under `src/components`.

## Typography

Geist Sans for UI and body, Geist Mono for code, versions and catalog numbers.
Prose is capped at `max-w-2xl`.

## Colors (`src/app/globals.css`)

Dark is the default theme; light lives in `.light`. Tokens are CSS variables
remapped by Tailwind through `@theme inline`.

| Token | Dark | Light |
| --- | --- | --- |
| `background` | `#09110d` | `#f4f1e7` |
| `surface` | `#101a14` | `#fcfbf5` |
| `surface-2` | `#17261d` | `#eae6d8` |
| `border` | `#273a2e` | `#cec9b6` |
| `foreground` | `#edf2e6` | `#142019` |
| `muted` | `#92a395` | `#55635a` |
| `accent` | `#b9f24d` | `#1e5b34` |
| `accent-fg` | `#cbf76f` | `#17643a` |
| `accent-contrast` | `#0b130e` | `#ffffff` |
| `accent-hover` | `#cbf76f` | `#174a2a` |
| `accent-2` | `#ff8a4c` | `#c2410c` |
| `accent-3` | `#6ee7b7` | `#0f766e` |
| `link` | `#cbf76f` | `#17643a` |
| `link-hover` | `#e2fca6` | `#14532d` |
| `ok` / `warning` / `danger` | `#4ade80` / `#fb923c` / `#f87171` | `#15803d` / `#a4550a` / `#b91c1c` |

- Accent is for links, badges, buttons, focus rings and active states. Not for
  body text.
- `accent-fg` is the accessible text variant of the accent for dark and light
  themes; use it for eyebrow labels, icons-only accents and inline links.
- `accent-2` and `accent-3` are secondary highlights (icons, version numbers).
- The body has a faint 48px square grid, like a technical drafting sheet.

## Visual direction

Retro terminal / arcade catalog inspired by niche port indexes (GameWave's
pixel-and-teal identity, PortsDR's high-contrast yellow/black, PortedGames'
directory density). Signals: forest-green near-black surfaces, lime accent,
orange secondary, uppercase mono labels with wide tracking, hard offset shadows
instead of soft blur, square corners on large panels and bracket-style
numerals (`01`, `02`). Avoid purple gradients and generic glassmorphism.

## Review workflow

`.opencode/skills/frontend-review/SKILL.md` describes the multi-pass frontend
review (visual hierarchy, tokens, responsive, accessibility, performance and
verification) used when redesigning pages.

## Shape and spacing

- Radius: `sm` 4px, `md` 8px, `lg` 12px, `xl` 16px, `2xl` 24px.
- 8px grid. Page capped at `max-w-6xl`.
- 1px borders; hard offset shadows tinted with the accent for featured panels.

## Components

- `ui/*`: Button, Badge, Card, ExternalLink, Input, Select, Switch, Tooltip,
  Dialog.
- `layout/*`: Container, SkipLink, SiteHeader, SiteFooter.
- `platforms/*`: platform, console and source marks, filled with `currentColor`.

### Header

Sticky. Brand on the left, nav (Ports, PC, Android, Emulators, Guides, Testing)
plus a Project menu, search, language and theme on the right. The mobile
hamburger opens a drawer with 44px touch targets.

## Catalog grid and cards

- 1 to 3 columns.
- Card: cover, game name, port title, system badge, platforms and status, source
  link.
- The current page and section use a solid accent background with
  accent-contrast text.
- Hover: small lift, accent border and hard accent shadow offset.

## Filters and URL state

- Two columns at `lg`, filter panel sticky on the right.
- Multi-select: values inside a section are OR-ed, sections are AND-ed.
- The URL is the source of truth (`?q=`, repeated params, `?page=`).
- Search debounces at 150ms. Filters persist in `localStorage` when the URL is
  clean.

## Theme and locale

- Theme: an inline pre-paint script sets `dark`/`light` from localStorage or
  `prefers-color-scheme`. Dark is the default.
- Locale: an inline script sets `<html lang>`; the provider re-renders strings.
  All copy lives in `src/lib/i18n/dictionaries.ts`.

## Accessibility

- Skip link first in `<body>`, semantic landmarks, visible focus everywhere.
- `prefers-reduced-motion` disables transitions.
- Never rely on color alone: always icon plus label or badge plus text.
- WCAG AA contrast in both themes.
