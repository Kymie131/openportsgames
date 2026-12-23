---
name: frontend-review
description: Run a multi-pass frontend review and redesign workflow for this Next.js + Tailwind site: visual hierarchy, design tokens, responsive layout, accessibility, performance and verification. Use when asked to improve the front, review UI/UX, or redesign pages.
license: MIT
---

# Frontend Review & Redesign

Apply these passes in order. Keep each pass small and verify with
`npm run typecheck`, `npm run lint`, `npm test` and `npm run validate` before
committing.

## 1. Visual hierarchy and layout
- Check the page's primary action and above-the-fold story (hero, heading, CTA).
- Verify consistent spacing scale, section rhythm, max-widths and grid density.
- Prefer `rounded-xl`/`rounded-2xl`, soft borders (`border-border/80`) and
  subtle accent glows. Avoid flat unlayered cards.
- Every section must have an accessible heading (`h2`/`h3`) and an `id` when
  linked from anchor navigation.

## 2. Design tokens and themes
- Use semantic tokens from `src/app/globals.css` (`background`, `surface`,
  `surface-2`, `border`, `foreground`, `muted`, `accent`, `accent-2`, `link`,
  `ok`, `warning`, `danger`). Never hardcode a hex color in a component.
- Check both dark (default) and `.light` themes; contrast should stay >= 4.5:1
  for body text and >= 3:1 for large text/UI controls.
- Do not leave seasonal decoration enabled outside its season.

## 3. Responsive pass
- Test breakpoints `sm`, `lg`, `xl`: no horizontal overflow, no clipped titles,
  tap targets >= 40px, sticky headers don't cover anchors.
- Long titles: `line-clamp-2` with `title` attribute or `break-words`.
- Grids: 1 col mobile, 2-3 tablet, 3-5 desktop depending on card density.

## 4. Accessibility pass
- Landmarks: `header`, `nav`, `main`, `footer` and a skip link.
- Interactive elements: buttons are `<button>`, links are `<Link>`/`<a>`,
  icon-only buttons have `aria-label`.
- Keyboard: visible `:focus-visible`, drawers/dialogs trap or close on Escape.
- Images: meaningful `alt`, decorative images `alt="" aria-hidden="true"`.
- Motion: respect `prefers-reduced-motion` (global rule in `globals.css`).
- Announce dynamic results (`aria-live="polite"`), label form inputs.

## 5. Performance pass
- Server components by default; add `"use client"` only where needed.
- Images: explicit aspect ratio container, `loading="lazy"` + `decoding="async"`
  except the hero (`eager` + `fetchPriority="high"`), `referrerPolicy="no-referrer"`.
- Keep client bundles lean: avoid importing heavy catalog data into client
  components; paginate/virtualize long lists.
- Verify no layout shift for cards (skeleton matches final dimensions).

## 6. Verification
- Run `npm run typecheck`, `npm run lint`, `npm run validate` and unit tests.
- For visual validation run `npm run dev` and inspect key pages (`/`, `/es`,
  `/ports`, `/ports/[slug]`, `/console/[slug]`) with the browser tool when
  available.
- Commit with a conventional message (`feat(ui): ...`).

## Subagent review pattern
Run parallel read-only reviews for: (a) home/chrome, (b) catalog/search,
(c) detail page, (d) a11y/responsive/perf. Merge findings, deduplicate and
implement the highest-impact set in one coherent redesign commit.
