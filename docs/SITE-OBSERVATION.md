# Site observation — shaostassen.com

## Applied

Written against a pre-E14 checkout. The E14 redesign on `main` answered the
homepage-hierarchy point with its own lead trio and compact list; E15 then
removed the graph paper, added scroll-linked motion, and fixed the
wayfinding gaps noted below. The rest stands as written.

Notes from a pass over the live site (homepage, projects, about, contact,
coursework, colophon, and a sample case study). Not a backlog story — a
snapshot of what lands well and what still costs clarity.

---

## What’s working

### Identity that isn’t a template
The instrument / lab art direction (scope channels, graph paper, signal
dividers, FIG plates) gives the site a point of view most engineer
portfolios don’t have. It reads as someone who builds measuring systems,
not someone who picked a nice theme. Photography as a “field log” helps:
lab benches and traces sit next to a waterfall without turning into lifestyle
branding.

### Writing that earns trust
Copy is specific, first-person, and allergic to fluff. Metrics come with
hardware and context (“3.9× realtime on a 9950X”, “95.9M fault pairs”). Case
studies admit bugs, limits, and what you’d do next. That honesty is rarer
than another polished hero line — and it’s the site’s strongest differentiator
for a technical audience.

### The site as a work sample
Static export, Lighthouse floors, axe on every route, Zod-validated MDX,
deterministic interactive labs that still render without JS — the colophon
isn’t marketing; it’s evidence. Recruiters who skim still get the signal;
engineers who dig get the receipt.

### Interactive teaching tools
Bits → Messages, Electrons → Instructions, and the Fast Robots PID lab turn
portfolio pages into something you *use*. That is memorable in a way a
screenshot gallery never is, and it matches the “software meets hardware”
positioning.

### Craft basics are solid
Skip link, theme toggle without flash, hide-on-scroll nav that stays
focus-safe, per-page OG/canonical metadata, real 404, accessibility at 100.
These don’t wow on first glance, but they stop the site from undermining
itself.

---

## What isn’t working (or costs you)

### Incomplete stories undercut the featured strip
The homepage says “full case studies in progress” while showing a long
featured grid. Huey still reads “in progress.” Cards without a finished case
study (or with thin About/experience bullets) create soft landings —
impressive one-liners that don’t pay off when someone clicks. For a hiring
pass, unfinished edges read as “almost,” not “rigorous.”

### Hierarchy is drowning in inventory
There are many strong projects. On first visit they compete: serial
simulators, combat robots, SpGEMM, SpeechLens, fault injection, demostack.
Without a sharper “start here” path (one flagship + a short secondary list),
a cold visitor may skim everything and remember nothing. Featured should be
ruthless; the rest can live on `/projects`.

### Contact and career surfaces feel thin
`/contact` is essentially a title and an email path. Fine for anti-spam
craft, but cold for someone ready to reach out. About’s Smith & Nephew and
EmPRISE entries are one-line each; no resume PDF yet. The technical depth on
case studies makes the professional summary look underfed by comparison —
even if that’s intentional until you confirm more.

### Coursework still points off-site
Fast Robots lab reports live on an external GitHub Pages template. That
breaks the design system and the “one site, one voice” promise right where
school work should feel strongest.

### Performance budget is already spent
Photography bought atmosphere and spent LCP margin (floor 95 → 90). The
projects index sits near the floor as cards accumulate. The next few case
studies or images are as likely to break the gate as not unless listing /
loading strategy changes. That’s a product constraint now, not a future
nice-to-have.

### Motif risk: clever over quiet
Instrument chrome (annotations, brackets, mono meta) is distinctive — and
easy to overuse. On denser pages it can start to feel like decoration on
every edge rather than measurement callouts. The rule you already wrote
(“every motif is decorative; content dominates”) is the right guardrail;
some pages are closer to the limit than others.

### Hero composition is competent, not cinematic
Brand + lede + CTAs + portrait plate is clear and on-message. It isn’t a
full-bleed first impression. Given how strong the below-fold field photos
are, the opening still feels a bit “portfolio template with a good photo
beside it” rather than one composition that only this site could own.

---

## General directions to improve

1. **Finish or demote.** Ship the blocked case studies (or pull unfinished
   cards out of featured). Remove “in progress” from anything you want to
   sell as evidence. Incomplete is fine on `/projects`; it shouldn’t lead
   the homepage.

2. **Pick a flagship path.** Choose 2–3 projects that define you for the
   next six months (e.g. one embedded/control, one systems/security, one
   interactive teaching tool). Everything else supports; nothing else
   competes in the first screen of work.

3. **Thicken the human/career layer without inventing facts.** When you’re
   ready to confirm: resume PDF, 2–3 real S&N bullets, denser EmPRISE
   line, a contact page with one sentence of who should email and what
   you’ll reply with. Match the honesty standard of the case studies.

4. **Bring coursework home.** Native MDX for Fast Robots labs (and the ECE
   6750 series as a collection) so school work shares the same instrument
   voice and doesn’t bounce people to a different look.

5. **Defend the performance floor as a design problem.** Paginate or
   lazy-mount the projects grid; keep heavy media below the fold; subset
   the display font if the heading is still waiting on it. Don’t spend the
   remaining points on decoration.

6. **Sharpen the first viewport.** One composition: stronger visual plane
   or a tighter text block — not more widgets. Let the brand line and one
   proof (photo or single metric) carry the fold; move inventory down.

7. **Keep the voice; prune the meta.** The colophon and build story are
   excellent for engineers who care how the site is made. Don’t let that
   meta crowd the primary path for someone who just wants to see whether
   you can ship hard problems.

---

## One-line verdict

This is already a serious engineer’s site — distinctive craft, rare honesty,
and real interactive depth. The next gains aren’t more projects or more
motif; they’re **finishing what’s half-shown, ranking what’s finished, and
giving career/contact the same specificity you already give a Kalman filter.**
)
