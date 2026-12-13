---
name: design-system
description: Visual language rules for shaostassen.com — tokens, type, spacing, color, motion. Read before building or restyling ANY UI.
---

# Design system

> **Status:** tokens live in `src/styles/globals.css` (S0.3). Summary below;
> the CSS file is the source of truth. Update both together.

## Principles

Standard tech portfolio, executed with taste. Dark-first, typographically
strong, content-forward. Restrained: if an element could appear on a template
site, make it earn its place with craft, not decoration.

## Tokens (source of truth)

- All design values are CSS variables in `src/styles/globals.css`, consumed
  through Tailwind utilities. Never hard-code a hex color, font stack, or
  arbitrary pixel value in a component when a token exists.
- **Color:** semantic tokens switch themes via `light-dark()` — components
  NEVER use `dark:` variants. Utilities: `bg-background`, `bg-surface`,
  `border-border`, `text-foreground`, `text-muted`, `text-accent`.
  Values (light / dark), as of the S11.1 repalette: background
  `#fbfaf7/#07090c`, surface `#efebe2/#0f1318`, border `#cfc8b4/#262c35` (light darkened in S14.3 so cards read as objects),
  foreground `#14161a/#e8e9ec`, muted `#54585f/#99a0a8`, accent (CH1 amber)
  `#8a5300/#f5b544`, accent-2 (CH2 cyan) `#0e6f88/#3ad7ee`, accent-3 (CH3
  magenta) `#9b2c6f/#f070c0`.
  All text pairs pass WCAG AA in both themes (on the light card surface the lowest
  pair is accent-2 at 4.84:1, muted 6.0:1, accent 5.3:1);
  `/styleguide` prints the measured ratios. The accent is for links, active
  states, and key numbers — nothing else.
- **Type:** `font-display` = Space Grotesk (headings), `font-sans` = Inter
  (body), `font-mono` = JetBrains Mono (code, technical metadata) — all
  self-hosted via next/font. Sizes: Tailwind defaults plus `text-display`
  (clamp 2.5–3.25rem, for h1), `text-title` (1.5rem, for h2) and
  `text-subtitle` (1.1875rem, for **every** h3 — components and `.prose`
  alike, which is why the token exists). `text-hero` (clamp 2.75–5rem) is the
  home page's name only; inner pages keep `text-display` because case-study
  titles are long. The one sanctioned h3 exception is the `feature` project
  card, which uses `text-title`/`lg:text-3xl`. No other ad-hoc font sizes.
- **Space:** 8pt scale — Tailwind spacing in multiples of 2 (`p-2/4/6/8`,
  `gap-4/6`, `py-16/24`). `Section` owns vertical rhythm (`py-16 sm:py-24`);
  `Container` owns gutters (`max-w-6xl px-6`, widened from 5xl in S14.3). If spacing looks uneven, fix
  the scale usage, don't nudge pixels.
- **Where each spacing decision lives** — don't re-decide these per page:

  | Role               | Value                               | Owned by      |
  | ------------------ | ----------------------------------- | ------------- |
  | Lede under `h1`    | `mt-4 max-w-2xl text-lg text-muted` | `PageHeader`  |
  | Eyebrow → `h1`     | `mb-5` annotation / `mb-3` meta     | `PageHeader`  |
  | Section break      | `mt-16`                             | call site     |
  | Content after `h2` | `mt-6`                              | call site     |
  | Divider rhythm     | `my-16`                             | `WaveDivider` |

## Motion

- Entrance fades/slides on scroll and subtle hover states only. Duration
  150–300 ms, ease-out. Nothing loops, nothing autoplays, nothing bounces.
  In practice: `--animate-fade-up` is 250 ms, hover transitions are
  `duration-200`, and the nav's hide-on-scroll `duration-300` is the
  slowest thing on the site. `/styleguide` documents all three.
- **One exception to "nothing loops, nothing autoplays" (S14.7): card preview
  clips.** A muted loop plays while a pointer is over a project card or keyboard
  focus is on it, and stops when either leaves. It never plays on load, never
  for `prefers-reduced-motion`, and never on devices without hover (touch keeps
  the still cover). `preload="none"`, so nothing downloads until the first
  hover. One delegated listener (`ClipPreviews`, mounted in the root layout)
  drives all of them; do not add a hydrated component per card.
- Scroll-linked motion (`.reveal`, `.scroll-progress`, the divider `.trace`)
  is CSS `animation-timeline` only. It does not run without that support,
  and it does not run under `prefers-reduced-motion`. Never put `.reveal`
  on the page `h1`.
- Every animation is gated by `prefers-reduced-motion: reduce` — reduced
  users get instant, opacity-only or no transitions. No exceptions.

## Layout primitives

Built in S0.3 (see `/styleguide` in dev): `Container`, `Section`,
`PageHeader` in `src/components/layout/`; `Card`, `Tag`, `Prose`, `Dot` and
the `styles.ts` class constants in `src/components/ui/`; `Timeline` in S4.2;
`Nav`/`Footer` in S1.1. Never write a one-off wrapper that duplicates a
primitive's job — extend the primitive instead. See the
`component-conventions` skill for which primitive owns what.

## Art direction (S11.1) — instrument / lab

The site reads as a measuring instrument, not decoration. Motifs live in
`src/components/instrument/`: `WaveDivider` (signal traces), `Annotation`
(measurement callouts), plus the `.brackets` utility for scope-style corner
framing (`<Card framed>`). The page field is the flat background token —
no graph paper, no texture behind the type.

Rules:

- **Every motif is decorative.** `aria-hidden`, never the sole carrier of
  meaning, never a focus target. If removing it loses information, it was
  the wrong tool.
- **Accents are oscilloscope channels:** `accent` amber (CH1, primary),
  `accent-2` cyan (CH2), `accent-3` magenta (CH3, rare). Do not introduce
  a fourth.
- Corners are `rounded-sm` (0.25rem) — drafted, not soft. One tier, and it
  holds inside `.prose` too (code, pre, img, video). `rounded-md` appears
  nowhere; the only `rounded-lg` left is inside the vendored
  `src/components/electrons/`, which is rsynced from another repo and not
  ours to restyle. `rounded-full` is fine for actual circles (the Timeline
  node), which is not a corner radius.

## Tokens are stated as halves, and bands invert (S14.6)

- Every colour is written once, in `:root`, as a `--paper-*` (light) and a
  `--scope-*` (dark) variable. The semantic tokens (`--background`, `--accent`…)
  are `light-dark()` over those. Add or change a colour in the halves, nowhere
  else.
- **`.band` draws a section in the opposite theme** to the page (a light page
  gets a scope-black band, a dark page a paper one) by re-pointing each token at
  the other half. No new colour, and both halves are already verified AA. One
  band per page is the limit: it is depth, not a pattern. It is on the home
  page's "Tune a control loop" section.
- **Do not re-declare `light-dark()` inside a descendant to invert it.** The
  build lowers `light-dark()` to per-element toggles and a token declared at
  `:root` is already resolved before a descendant can flip it, so it silently
  does nothing (found the hard way: the computed `color-scheme` flipped but the
  colours did not). A test checks the band's ground differs from the page's.

## Project cards (S14)

The site's work is its visuals, so a project card leads with media.

- **Media is the project's own output, never illustrated.** A cover is an
  instrument screenshot, a game or plot frame, or one of the project's own
  photos, cut to 16:9 WebP by `scripts/make-covers.mjs` (committed, so covers
  are regenerable). Frontmatter `cover` is `{ src, alt }`, so alt cannot be
  forgotten.
- **No honest visual → readout tile.** The project's real headline metric, set
  large in amber on a plain surface panel (`ProjectMedia`). Content, not texture, so it
  is not `aria-hidden`.
- **The metric appears once per card.** On a readout tile it is the media; with
  a cover it sits in the body. Never both.
- **At most three tags on a card.** All of them live on the case study.
- **Card covers are `alt=""`.** The heading names the project; announcing the
  cover too says it twice inside one link. `cover.alt` is for where the image
  stands alone.
- **Never an `<article>` (or other sectioning element) inside the card `<a>`.**
  A link's name is computed from its content and a sectioning element is
  skipped, leaving the link with no accessible name. A smoke test pins this.
- **A preview clip is optional** (`clip:` in frontmatter, produced by
  `scripts/make-previews.mjs` from the project's own recording or a live
  instrument). Cards render it as plain server markup (`ProjectClip`).
- **`/projects` has a grid and a list** (`?view=list`), plus "featured only"
  (`?featured=1`). Defaults add no URL params. The list is one link per row with
  an `h3` title, so link names and the page outline match the grid.
- **`.defer-render` goes on the card body inside the link, never on the link.**
  `content-visibility` implies paint containment and would clip the focus ring.
- **Home page: lead, then list.** `src/content/data/home.ts` names the lead
  projects; the first renders as the `feature` card, the rest as `ProjectRow`s.

## Case studies and notes (S14.9, S14.11)

- **A case study opens with its cover** (`cover.alt` as real alt text, since it
  stands alone there), _unless_ the body already opens with a video: four covers
  are the same frame as that video's poster, and the same picture twice is
  noise.
- **A case study is a header, then a two-column body at `xl`.** One DOM
  instance: `AtAGlance` (metrics, tags, links, reading time, contents) sits
  between the header and the prose, and the page grid moves that same element
  into a sticky right column. Never render it twice; every metric would appear
  twice on the page.
- **Headings get ids through `H2` (`MdxHeading`).** The contents list comes from
  the MDX source and the ids from the rendered text; both go through
  `slugify` in `src/lib/headings.ts`, and a smoke test checks every contents
  link lands on a heading.
- **Notes** (`src/content/notes/*.mdx`) are short, dated, and only restate what
  a case study or repo already records. `project:` must name a real project;
  the build fails otherwise. They render at `/notes`, appear in `/feed.xml`,
  and register through `src/lib/routes.ts` like every other route.

## Exemptions

One, granted by Shao's explicit decision (2026-08-02, S12.1) and scoped as
tightly as it can be. Like the performance floor, it is a deliberate trade with
a stated cost — not licence to relax the rules elsewhere.

**`.instrument-scope`** (`src/styles/globals.css`) — the interactive instruments
at `/projects/electrons/lab` and `/projects/bits-to-messages/lab`.

- **What it exempts:** three extra colors beyond the accent channels — green
  (settled logic 1 / idle line), red (violation), grey (settled logic 0) — plus
  continuous animation and a fixed dark face that ignores `light-dark()`.
- **Why:** those pieces teach _with_ color. Amber-means-not-yet-settled is how
  electrons shows propagation delay, hazards, metastability and ripple depth,
  and the identical amber is how bits-to-messages shows a bit mid-sample and a
  packet awaiting its ACK. Each of the six meanings has to stay distinguishable
  from the other five. Three channels cannot carry six mutually-exclusive
  meanings; collapsing them would make the demos prettier and wrong.
- **Boundary:** only inside `.instrument-scope`. The three meanings the site
  palette _can_ express are bound to it (`--e-warn` → CH1, `--e-cya` → CH2,
  `--e-vio` → CH3), so the exemption is three colors and not six. Nothing
  outside that class may use `--e-*`, and no site page gains a fourth accent.
- **One exemption, not one per demo (S3.7).** The class is named for the job
  rather than its first tenant. A second instrument that carries the same six
  meanings joins this exemption; one that wants a _seventh_ meaning does not get
  it by adding a class, it gets a conversation. The `--e-` prefix is historical
  ("electrons") and kept because renaming it would touch every level component
  on a shipped page for no reader benefit.
- **Still non-negotiable inside it:** AA contrast on every text pair, 44px touch
  targets, keyboard operability, and `prefers-reduced-motion` honoured.

## Don'ts

- No proficiency bars, no skill percentages, no carousels.
- No WebGL/3D showpieces; signature interactivity is scoped to S8.1.
- No new colors, fonts, or shadows outside the token set.
