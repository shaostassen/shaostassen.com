# Redesign plan — Epic 14, "Show the work"

Opened 2026-10-30 at Shao's request: "the portfolio page looks kind of plain
and ugly — decide how to make it better from structure, color, display,
content, fonts, text and image size, and more."

This supersedes nothing in the art direction (Epic 11, instrument/lab). It
fixes how that direction is _used_. Tranche 1 (S14.1–S14.3) is built; the rest
is planned below and waits on review, per the epic-boundary rule in CLAUDE.md.

## Diagnosis

Taken from screenshots of the built site at 1440 and 375 px, not from taste.

1. **The work is invisible.** The home page's nine project cards are text on
   beige. The strongest material the site owns — two live instruments, a
   physics game, a controller swinging a pole up, real robot photos — appears
   nowhere on the page that is supposed to sell it. The only photographs are
   in a section at the very bottom.
2. **Everything has equal weight.** Nine identical boxes. No project is the
   lead, so a skimmer has nothing to land on. The home page also repeats, card
   for card, what `/projects` already shows.
3. **The scale is timid for a desktop.** The content column is 1024 px on a
   1440 px screen, the name is 52 px, and card copy is 14 px grey on beige. Wide
   margins are empty while the text is small.
4. **Tag noise.** 5–8 chips per card, about 60 on the home page, in the same
   grey as the content. They read as texture, not information.
5. **Dead space in cards.** The grid stretches every card to its row, tags are
   pinned to the bottom, and short cards grow a gap in the middle (Electrons,
   Parallel SpGEMM).
6. **Beige on beige.** Card surface against page background is about 1.1:1, and
   the border is faint, so the page reads washed rather than drafted.
7. **Mobile is 7,500 px long.** Nine text-only cards stack into one very tall,
   uniform column.

What I checked and found fine: the palette concept (amber, cyan, magenta on
warm paper or scope black), the three typefaces, the plate-and-caption photo
treatment, and the case-study copy. The home page's apparently empty "plates"
were lazy-loading in a full-page screenshot, not a bug (verified by scrolling
first: all six images load).

## Decisions

- **Fonts: keep Space Grotesk, Inter and JetBrains Mono.** The pairing suits
  the instrument direction, and the weakness is size and weight, not family.
  Swapping typefaces would cost layout shift and a design-system rewrite for no
  visible gain. Changed instead: the type scale (a hero size for the home page,
  16 px card copy, larger key numbers).
- **Color: keep the three channels; add depth, not hues.** No fourth accent.
  Raise surface/border separation so cards read as objects, and spend the amber
  on what it was reserved for, key numbers, at a size where they register.
  Tranche 1 darkens the light-theme border only. A fuller pass is S14.6.
- **Imagery: real artifacts only.** Covers come from the project's own output —
  instrument screenshots, game and plot frames, the project's own photos. A
  project with no honest visual gets a **readout tile**: its real headline
  metric, set large on the graph paper. Nothing is illustrated or invented.
- **Structure: lead, then list.** Three lead projects get large image cards;
  the rest become a compact list, and the complete grid lives on `/projects`.
  Which three lead is a content decision, kept in one typed file.

## Stories

| ID | Story | State |
| -- | ----- | ----- |
| S14.1 | Project covers and image-led cards | built, awaiting review |
| S14.2 | Home restructure: stronger hero, lead trio, compact list | built, awaiting review |
| S14.3 | Scale and depth: wider container, hero type token, border contrast | built, awaiting review |
| S14.4 | Case-study layout: cover at the top, an "at a glance" column, large metrics | built (the column in S14.11, the cover on studies with no body video) |
| S14.5 | About, Coursework and Contact at the new scale; photo use | built (Coursework carries its projects' media; Contact scaled up; About left as it was) |
| S14.6 | Mobile density, color depth, motion polish | built (see the honest note below) |

### Acceptance criteria

**S14.1** Every project renders a card with media: a real cover where one
exists, otherwise a readout tile. `cover` is `{ src, alt }`, so alt text cannot
be forgotten (schema-enforced). Covers are regenerable from one script. No card
shows more than three tags. Image weight stays small enough that `/projects`
holds the Lighthouse floor (Performance at least 90).

**S14.2** The home page leads with a larger hero. Three lead projects render as
large cards, the other featured projects as a compact list with their headline
metric, and a link goes to the full index. The lead set is typed and validated
against real slugs, so a rename fails the build. Existing behavioural tests
still pass unmodified.

**S14.3** One container width, one new hero type token, documented in the
design-system skill. No hard-coded sizes. All pages still pass axe in both
themes at 375 / 768 / 1440.

**S14.4** A case study opens with its cover. Key metrics sit in an "at a
glance" column beside the prose at desktop widths and above it on mobile. The
reading measure stays under about 70 characters.

**S14.5** About, Coursework and Contact adopt the new scale. Photographs appear
where they carry information, not only in the footer band.

**S14.6** Photo plates two-up on phones. A deeper card surface and one inverted
band, with no new hue. Light and dark both pass AA. Reduced-motion is honoured
everywhere. *(Original target, "under roughly half the current length", was
wrong: see Tranche 3 below.)*

## Risks

- **Performance floor.** `/projects` measured 92 against a floor of 90 before
  this epic (F19). Images are the obvious threat, so covers are lazy, sized
  with explicit dimensions, WebP, about 1120 × 630 and a few tens of kilobytes.
  If a cover pushes a page under 90, the cover shrinks. The floor does not move.
- **Behavioural tests.** The smoke tests pin headings, links and a metric
  string on the home page. The new layout keeps each of those reachable, and
  the tests are not edited to fit it.
- **Taste is not testable.** The gates prove it is accessible and fast, not
  that it is better. Whether it is better is Shao's call, which is why this is
  on a branch and not on `main`.

## Tranche 2 — from the inspiration list

Shao supplied seventeen sites as models (Brittany Chiang, Josh Comeau, Rauno
Freiberg, Lee Robinson, Jon Barron, Andrej Karpathy, Lilian Weng, Chelsea
Finn, Tony Zhao, Cheng Chi, Lerrel Pinto, Russ Tedrake, Jim Fan, Paul Graham,
Naval Ravikant, Chris Dixon, Tomasz Tunguz, Packy McCormick).

**Provenance, stated plainly:** none of those sites could be loaded. Every host
failed from the cloud session (name resolution, and a 403 from the session
proxy), in this session and again in a fresh one started to retry. This tranche
is therefore built from Shao's one-line descriptions of each site plus my
recollection of them, not from a live review. The patterns below are common,
well-known ones, but any specific claim about what a given site does has not
been checked. A real pass over the sites remains worthwhile once they are
reachable.

| ID | Pattern it answers | Built |
| -- | ------------------ | ----- |
| S14.7 | Robotics sites lead with video | Muted preview loops on project cards, on pointer hover or keyboard focus only |
| S14.8 | Karpathy / Barron: a short plain bio first | A three-sentence bio and a dated "now" line on the home page |
| S14.9 | Weng, Comeau, Lee, the investors: writing is the brand | `/notes`, two seed notes, RSS, nav link, latest-notes strip |
| S14.10 | Chiang / Barron: a dense archive next to the showcase | Grid / list toggle and a "featured only" filter on `/projects` |
| S14.11 | Weng, Tedrake: a reading experience for long pieces | Sticky "at a glance" + contents column, reading time |
| S14.12 | Comeau, Rauno: one thing you can touch | The PID lab on the home page |

**Deliberately not copied:** pure plain text (the visuals are the strongest
asset), quote-driven pages, newsletter capture, a students/team section, heavy
illustration.

**Rule change.** The design system said nothing loops and nothing autoplays.
Previews loop, so the rule now carries one explicit exception: they play only
while a pointer is over the card or keyboard focus is on it, never on load, never
for reduced motion, and not at all on touch. See the design-system skill.

## Tranche 3 — finishing the redesign and making the gate honest

- **S14.4** Three studies (Bits, Electrons, Fast Robots) open with their cover and
  its real alt text. The other four covers are the same frame as the video poster
  further down, so repeating them would be the same picture twice.
- **S14.5** Coursework is a two-up grid carrying each project's own media (the
  Fast Robots photo; a readout of the 21× result for SpGEMM). Contact's email is
  larger. About was already fine at the wider container and was left alone.
- **S14.6** Plates are two-up on phones. The light card surface moved from
  `#f2efe8` to `#efebe2` (1.10 → 1.14 against the page; lowest text pair 4.84:1).
  The home page's "Tune a control loop" section is an inverted band.

**What the mobile numbers actually are.** The home page is 7,309 px at 375 wide,
against 7,504 originally: 3% shorter, not half. It was 6,403 after tranche 1 and
grew because tranche 2 added content (a bio, notes, a live demo). The plan's
"half" target was unrealistic for a page that now has more on it, and reaching it
would mean deleting content, so it is not met and not claimed. Case studies did
shrink (Fast Robots 6,682 → 5,971 px) from the two-up plates.

**Performance gate.** Three runs per page, judged on the median (F21, with
Shao's go-ahead). Separately, a real defect: the first `/projects` card's cover
was the LCP element *and* lazy-loaded, which Lighthouse flags; it is now eager at
high priority. A hypothesis that did not survive measurement: that
`content-visibility` was delaying the LCP image. Tested directly, it helps
(`/projects` median 95 with it, 92 without), so it stays. A proposed rewrite to
server-render the cards was not built: the trace showed the problem was the lazy
LCP image, not hydration.
