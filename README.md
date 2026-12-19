# BriefLoop by infloops.studio — Brief in. Shortlist out.

*BriefLoop by infloops.studio — a new module for infloop.*

**BriefLoop turns a brand campaign brief into a ranked, explainable creator shortlist in milliseconds** — with a budget-fitted plan, outreach drafts, and one-click CSV/JSON export.

Built for the **Fireworks Ultra-fast Buildathon** (Startup track, Nexus Auto open-weights-only). Submission due **21 Dec 2026, 10:29 AM IST**.

**Live demo:** https://anuragtyagi-si.github.io/briefloop-v5/ · **Repository:** https://github.com/anuragtyagi-si/briefloop-v5

## What it does

1. **Brief input** — plain-language campaign brief plus structured fields (brand, product, goal, budget in ₹, platforms, niche, audience, location/language, timeline). A strong demo brief is prefilled so judges see value in one click.
2. **Deterministic matching engine** — scores every creator on five transparent, weighted signals:
   - Niche fit (30) · Audience fit (20) · Engagement quality (20) · Platform fit (15) · Budget fit (15)
   - Every creator card shows the full breakdown **and** plain-language reasons ("Exact niche match", "Fee fits a 6-creator split…"). No black box.
3. **Budget allocation** — greedily builds the best-fit plan that fits the total ₹ budget (up to 6 creators), with planned spend and an expected-reach **estimate range** (±30%, labelled as an estimate).
4. **Outreach drafts** — a personalised, editable draft per shortlisted creator with copy-to-clipboard.
5. **Exports** — shortlist as CSV or JSON (demo-data labelling travels inside the files).
6. **Save/load brief** — in `localStorage` only; nothing is uploaded.
7. **Speed, honestly shown** — the animated pipeline (Parse brief → Score creators → Rank → Allocate budget) displays the **real measured local scoring time in ms**.
8. **Sample brief presets** — Skincare launch, Fitness app and Food brand presets fill the whole form and regenerate instantly, so judges can test three niches in seconds.
9. **Decision-ready summary** — every run produces Decisions / Actions / Risks lists derived from the ranked shortlist and budget plan (top pick, budget fit, next actions, compliance risks), with demo-data labelling kept honest.
10. **The Loop** — the living-brief flow (Brief → Score → Shortlist → Outreach → Updated brief) shown on the page; brief versioning is roadmap, save/load + instant re-run works today.
11. **Honest speed strip** — measured local matching ms on screen; Nexus Auto enrichment latency is shown only when a real enrichment run happens, labelled as such. Demo/local mode claims no AI latency.
12. **Optional Fireworks AI enrichment** — bring your own Fireworks API key (Settings section) to enrich the shortlist with positioning angles, content hooks and compliance watch-outs from a configurable open-weights model. Default: `auto` (Nexus Auto, `reasoning_effort: "max"`, open-models-only when no provider keys are added) via `https://api.fireworks.ai/inference/v1/chat/completions`. No key or any API error → graceful fallback to the local engine, which is fully functional offline.

## Prior-work disclosure (important)

- **infloop** is Anurag Tyagi's existing product (studio: **infloops.studio**, with Keshav Tyagi as second developer). A free demo API for infloop existed before this buildathon.
- **BriefLoop is new**: the brief-to-shortlist matching engine, scoring model, budget allocator, outreach generator, UI and Fireworks integration in this repository were built for this buildathon as a new module for infloop.
- Nothing in this repo claims the prior infloop work as buildathon work.

## Demo-data honesty note

**Every creator, handle, follower count, view count, engagement rate and fee in this build is fictional sample data**, clearly labelled "demo data" in the UI, in exports, and in code comments. No real person is represented and no invented statistic is presented as real. Reach figures are estimate ranges derived from the demo data. To go live, replace the `CREATORS` dataset in `app.js` with a consented, verified creator dataset — the engine needs no changes.

## Run it

No build step, no dependencies.

```bash
cd briefloop-v5
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser (localStorage and clipboard work best over http/https).

## Deploy (GitHub Pages)

1. Push this folder to a GitHub repository.
2. Repository → Settings → Pages → Deploy from branch → `main` / root (or `/briefloop` if nested).
3. The app is fully static (`index.html`, `styles.css`, `app.js`) — no server, no env vars, no secrets in the repo.

## Architecture

| File | Purpose |
|---|---|
| `index.html` | Semantic, accessible markup; CSP meta (scripts/styles self-only, connect only to `api.fireworks.ai`) |
| `styles.css` | V5 mixed redesign on the V4 "Editorial loop atelier" design system (v3 direction + motion/button polish + sample presets, decision summary, The Loop section, honest speed strip): ink + deep emerald + champagne, serif display/mono labels, orbital infinity-loop sculpture, hairline editorial form, ranked creator rows with giant rank numerals, cream interruption section, preloader, custom cursor, marquee, reduced-motion support |
| `app.js` | Demo dataset, pure scoring/ranking/budget/outreach/CSV functions (Node-testable via `module.exports`), browser UI, optional Fireworks client |
| `tests/scoring.test.js` | Node tests for the core engine — run `node tests/scoring.test.js` |
| `SUBMISSION.md` | Draft buildathon submission text + 60–90s demo script |

**Security notes:** no hardcoded keys; the optional Fireworks key lives only in the visitor's `localStorage`, is sent only to `api.fireworks.ai`, and is never logged or exported. All user input rendered into the page is HTML-escaped; there are no inline event handlers.

**Design (V4 polish, 17 Dec 2026; v3 direction approved as "fire"):** added comet-tail orbit + particle dust, scroll progress/active nav/velocity marquee/parallax outlined "Loop", generate loading→success morph + gold burst, card 3D tilt/glare, score-ring endpoint dot, bar shimmer, scramble mono labels, text-roll/ripple/fill-invert/underline custom buttons, chip spring checks, back-to-top progress ring, footer watermark marquee, settings disclosure, toast progress. **Design (V3, 17 Dec 2026):** redesigned again after feel-check rejected v2 as generic dark-SaaS — "Editorial loop atelier": ink #070908 + deep emerald #0b3d2e + champagne #e6d5b3/gold #c9a96e (signal mint only as live dot), serif italic display mixed with mono index labels and hairline rules, signature rotating infinity-loop orbital sculpture with orbiting creator chips and circular text, asymmetric hero, underline editorial form fields, ranked editorial creator rows (featured #1, outlined serif rank numerals), one cream interruption section for scoring, quiet small-print settings, ≤900ms loop-draw preloader, one easing curve, magnetic champagne buttons, gold custom cursor. Naming: studio is **infloops.studio** (with S), product is **infloop** — "BriefLoop by infloops.studio, a new module for infloop" everywhere. All animation respects `prefers-reduced-motion`; cursor/magnetic/parallax only on fine pointers, text cursor preserved in inputs. Zero external fonts/deps; CSP/offline unchanged.

**Accessibility:** labelled controls, fieldset/legend for platforms, skip link, visible focus states, `aria-live` status/toast, score bars with text equivalents, keyboard-operable buttons, `prefers-reduced-motion` support, high-contrast text on the dark theme.

## Submission checklist

- [ ] Anurag feel-check on design/copy (preview ≠ finished)
- [x] Deploy to GitHub Pages and verify live URL (live 18 Dec 2026, desktop + mobile verified; re-verify 19 Dec build day)
- [ ] Record 60–90s demo using the script in `SUBMISSION.md`
- [x] Test Fireworks enrichment once with a real key (real Nexus Auto `auto` max-effort session 17 Dec 2026, served by glm-5p3; clear key from demo browser before recording)
- [ ] Confirm HackerSquad submission fields, team details and prior-work disclosure wording
- [ ] Submit before **21 Dec 2026, 10:29 AM IST** and screenshot the confirmation
- [ ] Cancel Nexus Pro before the 25 Dec $8 charge (cancel reminder 24 Dec 2026 21:00 IST, 3h before charge date; 23 Dec is quota-check only) unless Anurag decides otherwise
