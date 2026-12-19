"use strict";
const assert = require("assert");
const { CREATORS, DEFAULT_BRIEF, SAMPLE_PRESETS, scoreCreator, rankCreators, allocateBudget, buildShortlistPlan, buildExportPayload, buildOutreach, toCSV } = require("../app.js");

let passed = 0;
function check(name, fn){ fn(); passed++; console.log("PASS", name); }

check("dataset is labelled demo and non-trivial", () => {
  assert.ok(CREATORS.length >= 15);
  assert.ok(CREATORS.every(c => c.name.includes("(Demo)")));
});

check("scores are within 0..100 with 5-signal breakdown", () => {
  for (const c of CREATORS) {
    const r = scoreCreator(DEFAULT_BRIEF, c);
    assert.ok(r.total >= 0 && r.total <= 100, r.total);
    assert.deepStrictEqual(Object.keys(r.breakdown).sort(), ["audience","budget","engagement","niche","platform"]);
    assert.ok(r.why.length >= 4);
  }
});

check("demo brief ranks a skincare creator first", () => {
  const ranked = rankCreators(DEFAULT_BRIEF);
  assert.ok(ranked[0].creator.niches.includes("skincare"), ranked[0].creator.name);
  assert.ok(ranked[0].total > ranked[ranked.length-1].total);
});

check("ranking is deterministic", () => {
  const a = rankCreators(DEFAULT_BRIEF).map(r=>r.creator.id).join(",");
  const b = rankCreators(DEFAULT_BRIEF).map(r=>r.creator.id).join(",");
  assert.strictEqual(a,b);
});

check("budget plan never overspends and caps creators", () => {
  const plan = allocateBudget(rankCreators(DEFAULT_BRIEF), DEFAULT_BRIEF.budgetINR, 6);
  assert.ok(plan.spent <= DEFAULT_BRIEF.budgetINR);
  assert.ok(plan.selected.length >= 3 && plan.selected.length <= 6);
  assert.ok(plan.reachLow < plan.reachHigh && plan.reachLow > 0);
});

check("tiny budget yields empty-but-safe plan", () => {
  const plan = allocateBudget(rankCreators(DEFAULT_BRIEF), 1000, 6);
  assert.strictEqual(plan.selected.length, 0);
  assert.strictEqual(plan.spent, 0);
});

check("niche switch changes the winner (fitness brief)", () => {
  const brief = {...DEFAULT_BRIEF, niche:"fitness", audience:"Men 18-34, gym, protein", briefText:"Protein supplement launch for gym-goers"};
  const ranked = rankCreators(brief);
  assert.ok(ranked[0].creator.niches.includes("fitness"), ranked[0].creator.name);
});

check("outreach draft is personalised and honest", () => {
  const top = rankCreators(DEFAULT_BRIEF)[0];
  const draft = buildOutreach(DEFAULT_BRIEF, top);
  assert.ok(draft.includes(DEFAULT_BRIEF.brand));
  assert.ok(draft.includes("no scripted claims"));
  assert.ok(draft.includes("demo rate"));
});

check("CSV export escapes and labels demo data", () => {
  const { shortlist } = buildShortlistPlan(DEFAULT_BRIEF);
  const csv = toCSV(shortlist.slice(0,3));
  assert.ok(csv.startsWith('"rank","creator_demo"'));
  assert.strictEqual(csv.split("\n").length, 4);
});

check("single source of truth: plan total <= budget and totals match badges/exports for every sample brief", () => {
  for (const [presetName, brief] of Object.entries(SAMPLE_PRESETS)) {
    const state = buildShortlistPlan(brief);
    const { shortlist, plan, decision } = state;
    const badged = shortlist.filter(r => r.selected);

    assert.ok(plan.spent <= brief.budgetINR, `${presetName}: spent ${plan.spent} exceeds budget ${brief.budgetINR}`);
    assert.strictEqual(badged.length, plan.selected.length, `${presetName}: badge count mismatch`);
    assert.deepStrictEqual(
      badged.map(r => r.creator.id),
      plan.selected.map(r => r.creator.id),
      `${presetName}: badged creator IDs do not match plan.selected`
    );

    const feeSum = badged.reduce((a, r) => a + r.creator.rateINR, 0);
    assert.strictEqual(feeSum, plan.spent, `${presetName}: sum of badged fees !== plan.spent`);
    assert.strictEqual(plan.remaining, brief.budgetINR - plan.spent, `${presetName}: remaining mismatch`);

    const viewsSum = badged.reduce((a, r) => a + r.creator.avgViews, 0);
    assert.strictEqual(plan.reachLow, Math.round(viewsSum * 0.7), `${presetName}: reachLow mismatch`);
    assert.strictEqual(plan.reachHigh, Math.round(viewsSum * 1.3), `${presetName}: reachHigh mismatch`);

    const expectedAvg = badged.length ? Math.round((badged.reduce((a, r) => a + r.total, 0) / badged.length) * 10) / 10 : 0;
    assert.strictEqual(plan.avgScore, expectedAvg, `${presetName}: avgScore mismatch`);

    // Decision summary reconciles with plan
    const decText = decision.decisions.join(" ");
    assert.ok(decText.includes(`₹${plan.spent.toLocaleString("en-IN")}`), `${presetName}: decision summary missing spent`);
    assert.ok(decText.includes(`${plan.reachLow.toLocaleString("en-IN")}–${plan.reachHigh.toLocaleString("en-IN")}`), `${presetName}: decision summary missing reach`);
    assert.ok(decText.includes(`${plan.avgScore}/100`), `${presetName}: decision summary missing avgScore`);

    // CSV export reconciles with plan
    const csvLines = toCSV(shortlist).split("\n").slice(1);
    const csvYes = csvLines.filter(line => line.includes(',"yes",'));
    assert.strictEqual(csvYes.length, plan.selected.length, `${presetName}: CSV selected_in_plan count mismatch`);

    // JSON export reconciles with plan
    const payload = buildExportPayload({ ...state, brief, ms: 0.42 });
    const jsonSelected = payload.shortlist.filter(r => r.selectedInPlan);
    assert.strictEqual(jsonSelected.length, plan.selected.length, `${presetName}: JSON selectedInPlan count mismatch`);
    assert.strictEqual(jsonSelected.reduce((a, r) => a + r.creator.rateINR, 0), payload.plan.spentINR, `${presetName}: JSON fee sum mismatch`);
    assert.strictEqual(payload.plan.creatorCount, plan.selected.length, `${presetName}: JSON creatorCount mismatch`);
    assert.deepStrictEqual(payload.plan.reachEstimateViews, [plan.reachLow, plan.reachHigh], `${presetName}: JSON reach mismatch`);
    assert.strictEqual(payload.plan.avgMatchScore, plan.avgScore, `${presetName}: JSON avgMatchScore mismatch`);
  }
});

console.log(`\nAll ${passed} BriefLoop scoring tests passed.`);
