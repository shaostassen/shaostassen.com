# Inspiration research — INCOMPLETE: no sites were reachable

Run 2026-11-03 on branch `claude/laughing-ride-g4soqm`. No site code changed.

**Result: 0 of 17 sites loaded.** Every fetch that was attempted failed with
`getaddrinfo ENOTFOUND`, which in this cloud session means the host is outside
the allowed network domains. After nine consecutive identical failures the
fetch tool said to stop trying further hosts, so the remaining eight were not
attempted. Nothing below is recalled from memory; where there is no
observation, this document says so.

To finish this pass, add the 17 hosts to the session's network allowlist (or
run from an environment that can reach them) and re-run. Then sections 2–6
can be filled with observed findings.

## 1. Reachability

| Cluster    | Host                      | Result                         |
| ---------- | ------------------------- | ------------------------------ |
| Engineers  | brittanychiang.com        | not reachable (DNS ENOTFOUND)  |
| Engineers  | joshwcomeau.com           | not reachable (DNS ENOTFOUND)  |
| Engineers  | rauno.me                  | not reachable (DNS ENOTFOUND)  |
| Engineers  | leerob.com                | not reachable (DNS ENOTFOUND)  |
| Researchers | jonbarron.info           | not reachable (DNS ENOTFOUND)  |
| Researchers | karpathy.ai              | not reachable (DNS ENOTFOUND)  |
| Researchers | lilianweng.github.io     | not reachable (DNS ENOTFOUND)  |
| Researchers | ai.stanford.edu/~cbfinn  | not reachable (DNS ENOTFOUND)  |
| Robotics   | tonyzhaozh.github.io      | not reachable (DNS ENOTFOUND)  |
| Robotics   | cheng-chi.github.io       | not attempted (tool said stop) |
| Robotics   | lerrelpinto.com           | not attempted (tool said stop) |
| Robotics   | underactuated.mit.edu     | not attempted (tool said stop) |
| Robotics   | jimfan.me                 | not attempted (tool said stop) |
| Investors  | paulgraham.com            | not attempted (tool said stop) |
| Investors  | nav.al                    | not attempted (tool said stop) |
| Investors  | cdixon.org                | not attempted (tool said stop) |
| Investors  | tomtunguz.com             | not attempted (tool said stop) |
| Investors  | notboring.co              | not attempted (tool said stop) |

The eight "not attempted" hosts are almost certainly blocked too, but that is
an inference, not a result.

## 2. Per-site findings

None. No page was loaded, so there is nothing observed or inferred to record.

## 3. Cross-cutting patterns (3+ reachable sites)

None. Zero reachable sites.

## 4. Verdicts on S14.7–S14.12

These stories do not exist in `docs/STORIES.md` (Epic 14 stops at S14.6) and
`docs/REDESIGN.md` does not mention them. Without site evidence none can be
confirmed or contradicted. The only evidence available is from this repo:

| Story                                | Verdict           | Basis (repo only)                                                                                                                                                       |
| ------------------------------------ | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S14.7 motion-first, hover/tap clips  | untested          | Conflicts with the design system as written: "Nothing loops, nothing autoplays". Hover/tap-to-play is not autoplay, but it needs an explicit rule change and a reduced-motion path. |
| S14.8 plainer front page, bio + now  | untested          | Overlaps S14.5 (About at new scale) and the hero already built in S14.2.                                                                                                |
| S14.9 dated Notes section            | untested          | Needs new content; `CLAUDE.md` forbids inventing dates or facts, so entries must come from Shao.                                                                        |
| S14.10 list view on /projects        | untested          | Plausible: S14.2 already built a compact `ProjectRow` for the home page, so a list toggle may reuse it.                                                                 |
| S14.11 sticky table of contents      | untested          | Overlaps S14.4 (case-study "at a glance" column); the two should be designed together.                                                                                  |
| S14.12 one small live demo on home   | untested          | The electrons and bits-to-messages instruments already exist under `.instrument-scope`; embedding one on the home page would risk the Lighthouse Performance floor (90).  |

## 5. What the sites do that the stories missed

Unknown. Not observed.

## 6. Recommendation

1. Allow the 17 hosts in the session's network settings and re-run this pass.
2. Do not start S14.7–S14.12 on the strength of recollection; they are
   unverified and none is in `docs/STORIES.md` yet.
3. Meanwhile S14.4–S14.6 are already planned and independent of this research.
4. Epic boundary rule applies: Shao reviews tranche 1 before the next tranche.

Formatting: `pnpm exec prettier --write` was skipped because `node_modules`
is not installed in this session, so the tables above are hand-aligned.
