# BriefLoop by infloops.studio — Fireworks Ultra-fast Buildathon submission (draft)

*BriefLoop by infloops.studio — a new module for infloop.*

**Track:** Startup · **Model constraint:** Nexus Auto open-weights-only
**Team:** Anurag Tyagi (infloops.studio) · **Deadline:** 21 Dec 2026, 10:29 AM IST

## One-liner

BriefLoop by infloops.studio — a new module for infloop — turns a brand campaign brief into a ranked, explainable creator shortlist — with a budget-fitted plan and ready outreach drafts — in milliseconds.

## Problem

Creator marketing runs on spreadsheets and gut feel. A brand manager with a brief ("beginner-friendly serum, women 18–34, Hindi + English, ₹2.5 lakh") spends days scrolling profiles, guessing at engagement quality, and discovering too late that the shortlist doesn't fit the budget. Agencies charge for this shortlisting; small brands simply can't. The result: slow campaigns, mismatched creators, wasted spend.

## Solution

Paste the brief. BriefLoop scores every creator against it on five transparent signals — niche fit (30), audience fit (20), engagement quality (20), platform fit (15), budget fit (15) — shows the full breakdown and plain-language reasons for each score, builds the best plan that fits the budget, estimates reach as an honest range, and drafts personalised outreach for each shortlisted creator. Export to CSV/JSON in one click. The whole match runs locally in milliseconds; the measured time is shown on screen.

## How Fireworks / Nexus ultra-fast inference is used

- **Nexus Pro claimed** on the team's Fireworks account for this buildathon (free week, pass ending 25 Dec 2026). Nexus has no web chat — it runs via desktop app, terminal or API. On 17 Dec 2026 a real Nexus Auto API session (model `auto`, `reasoning_effort: "max"`, served by glm-5p3, open models only, no provider keys) was run for BriefLoop enrichment testing and judge-demo/gap review.
- **In the product:** an optional enrichment layer calls the Fireworks chat-completions API (`api.fireworks.ai/inference/v1/chat/completions`) through **Nexus Auto** (model ID `auto`, `reasoning_effort: "max"`, open-models-only with no provider keys added; model configurable) — to generate positioning angles, per-platform content hooks and compliance watch-outs for the shortlist. The user's own API key stays in their browser's localStorage; there is no server and no hardcoded key.
- **Architecture choice:** deterministic scoring stays local (instant, offline, explainable — the "ultra-fast" core), while Fireworks' fast open-model inference handles the generative strategy layer where an LLM genuinely helps. If no key is present or the API errors, the product degrades gracefully to the local engine with zero loss of core function.

## What's new vs prior work (disclosure)

- **Prior work:** infloop, Anurag's existing product from infloops.studio (with Keshav Tyagi), including a previously live free demo API. This predates the buildathon and is **not** claimed as buildathon work.
- **New in BriefLoop (this buildathon):** the brief-to-shortlist concept as a new module for infloop, the five-signal scoring model with explainability, the budget allocator, outreach draft generation, CSV/JSON export, the full UI, and the Fireworks open-weights enrichment integration.
- **Demo data:** all creators and metrics in this build are fictional and clearly labelled as demo data in the UI and exports. The engine is dataset-agnostic and ready for a real, consented creator dataset.

## Demo script (60–90 seconds)

1. **(0–10s)** "Brands lose days shortlisting creators in spreadsheets. BriefLoop does it in milliseconds." Show the hero and the prefilled demo brief (GlowKart Vitamin C serum, ₹2.5 lakh).
2. **(10–25s)** Click **Generate shortlist**. Point at the pipeline animating and the measured match time. "Eighteen creators scored locally — that's the real time on this device."
3. **(25–45s)** Scroll the ranked cards. Open the top creator's breakdown: "Every score is explained — niche, audience, engagement quality, platform, budget. No black box. And notice: demo data is honestly labelled."
4. **(45–60s)** Point at the plan summary: creators in plan, spend vs budget, reach estimate range. "It doesn't just rank — it builds a plan that fits the budget."
5. **(60–75s)** Click **Outreach draft**, copy it. Then **Export CSV**. "Drafts and exports, ready for the brand team."
6. **(75–90s)** Toggle Fireworks enrichment (key pre-saved) and regenerate: "With a Fireworks key, Nexus Auto at max effort on Fireworks' ultra-fast inference adds positioning, hooks and compliance watch-outs. Without it, everything still works offline. Brief in — shortlist out."

## Links (fill before submitting)

- Live demo: https://anuragtyagi-si.github.io/briefloop-v5/
- Repository: https://github.com/anuragtyagi-si/briefloop-v5
- Demo video: _TBD_
