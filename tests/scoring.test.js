"use strict";
const assert = require("assert");
const { CREATORS, DEFAULT_BRIEF, scoreCreator, rankCreators, allocateBudget, buildOutreach, toCSV } = require("../app.js");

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
  const ranked = rankCreators(DEFAULT_BRIEF).slice(0,3);
  const csv = toCSV(ranked);
  assert.ok(csv.startsWith('"rank","creator_demo"'));
  assert.strictEqual(csv.split("\n").length, 4);
});

console.log(`\nAll ${passed} BriefLoop scoring tests passed.`);
