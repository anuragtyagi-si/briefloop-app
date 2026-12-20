"use strict";
/* BriefLoop scratch build — written from scratch 19 Dec 2026.
   Demo dataset: 18 fictional creators invented for this preview. Not real people. */

const WEIGHTS = { niche: 30, audience: 20, engagement: 20, budget: 15, platform: 15 };
const PLAN_CAP = 6, SCORE_FLOOR = 35;
const STORAGE_KEY = "briefloop_sorting_state";

const CREATORS = [
  { id:"c01", name:"Meera Kapoor", handle:"@meera.glows", niches:["skincare","fashion"], platforms:["Instagram","YouTube"], city:"Mumbai", lang:"Hindi + English", followers:842000, eng:6.8, fee:65000, audience:92, reach:510000 },
  { id:"c02", name:"Arjun Malhotra", handle:"@arjunlifts", niches:["fitness"], platforms:["Instagram","YouTube"], city:"Delhi", lang:"Hindi + English", followers:1200000, eng:5.9, fee:80000, audience:78, reach:720000 },
  { id:"c03", name:"Sana Sheikh", handle:"@sanaeats", niches:["food"], platforms:["Instagram"], city:"Hyderabad", lang:"Urdu + English", followers:456000, eng:8.4, fee:38000, audience:85, reach:310000 },
  { id:"c04", name:"Rohan Verma", handle:"@rohanreviews", niches:["tech"], platforms:["YouTube","X"], city:"Bengaluru", lang:"English", followers:980000, eng:4.7, fee:72000, audience:81, reach:640000 },
  { id:"c05", name:"Priya Nair", handle:"@priyaskinlab", niches:["skincare"], platforms:["Instagram","YouTube"], city:"Kochi", lang:"Malayalam + English", followers:623000, eng:7.6, fee:54000, audience:95, reach:420000 },
  { id:"c06", name:"Kabir Singh", handle:"@kabircooks", niches:["food","travel"], platforms:["YouTube","Instagram"], city:"Jaipur", lang:"Hindi", followers:1500000, eng:5.2, fee:95000, audience:74, reach:910000 },
  { id:"c07", name:"Ananya Iyer", handle:"@ananya.styles", niches:["fashion","skincare"], platforms:["Instagram"], city:"Chennai", lang:"Tamil + English", followers:388000, eng:9.1, fee:42000, audience:89, reach:265000 },
  { id:"c08", name:"Vikram Rao", handle:"@vikramfitlife", niches:["fitness","food"], platforms:["Instagram","YouTube"], city:"Pune", lang:"Marathi + English", followers:540000, eng:6.4, fee:46000, audience:83, reach:350000 },
  { id:"c09", name:"Ishita Bose", handle:"@ishita.wanders", niches:["travel"], platforms:["Instagram","YouTube"], city:"Kolkata", lang:"Bengali + English", followers:712000, eng:5.6, fee:58000, audience:76, reach:455000 },
  { id:"c10", name:"Dev Patel", handle:"@devbuilds", niches:["tech"], platforms:["LinkedIn","X","YouTube"], city:"Ahmedabad", lang:"English + Gujarati", followers:264000, eng:4.9, fee:35000, audience:88, reach:150000 },
  { id:"c11", name:"Kavya Reddy", handle:"@kavya.glowup", niches:["skincare","fashion"], platforms:["Instagram"], city:"Hyderabad", lang:"Telugu + English", followers:905000, eng:6.1, fee:68000, audience:90, reach:560000 },
  { id:"c12", name:"Nikhil Joshi", handle:"@nikhilruns", niches:["fitness","travel"], platforms:["Instagram","X"], city:"Indore", lang:"Hindi + English", followers:198000, eng:8.9, fee:22000, audience:80, reach:132000 },
  { id:"c13", name:"Farah Khan", handle:"@farahskitchen", niches:["food"], platforms:["YouTube","Instagram"], city:"Lucknow", lang:"Hindi + Urdu", followers:1100000, eng:6.9, fee:76000, audience:87, reach:690000 },
  { id:"c14", name:"Aditya Menon", handle:"@adityagadgetz", niches:["tech","fashion"], platforms:["Instagram","YouTube"], city:"Bengaluru", lang:"English", followers:467000, eng:5.4, fee:44000, audience:79, reach:298000 },
  { id:"c15", name:"Ritu Sharma", handle:"@ritu.yogalife", niches:["fitness","skincare"], platforms:["Instagram","YouTube"], city:"Chandigarh", lang:"Hindi + English", followers:356000, eng:8.2, fee:33000, audience:91, reach:228000 },
  { id:"c16", name:"Sameer Ali", handle:"@sameer.stylefile", niches:["fashion"], platforms:["Instagram","LinkedIn"], city:"Mumbai", lang:"English + Hindi", followers:529000, eng:5.8, fee:49000, audience:77, reach:330000 },
  { id:"c17", name:"Divya Pillai", handle:"@divya.diaries", niches:["travel","food"], platforms:["Instagram"], city:"Thiruvananthapuram", lang:"Malayalam + English", followers:287000, eng:7.9, fee:30000, audience:84, reach:186000 },
  { id:"c18", name:"Harsh Vardhan", handle:"@harshfinance", niches:["tech"], platforms:["LinkedIn","YouTube","X"], city:"Gurugram", lang:"English + Hindi", followers:634000, eng:4.4, fee:61000, audience:82, reach:380000 }
];

const ADJACENT = { skincare:["fashion","fitness"], fitness:["food","skincare"], food:["travel","fitness"],
  tech:["fashion"], fashion:["skincare","travel"], travel:["food","fashion"] };
const NICHE_LABEL = { skincare:"Skincare & beauty", fitness:"Fitness & wellness", food:"Food & recipes",
  tech:"Tech & gadgets", fashion:"Fashion", travel:"Travel" };
const PRESETS = {
  skincare:{ brand:"GlowKart Vitamin C Serum", niche:"skincare", audience:"Women 25–34, metro India", budget:300000, platforms:["Instagram","YouTube"] },
  fitness:{ brand:"PulseFit Protein", niche:"fitness", audience:"Men and women 22–35, gym-goers", budget:250000, platforms:["Instagram","YouTube"] },
  food:{ brand:"SpiceRoute Meal Kits", niche:"food", audience:"Home cooks 28–45, families", budget:180000, platforms:["Instagram","YouTube"] }
};
const SEG_COLORS = ["#2227D6","#FFB020","#14B8A6","#FF5A3C","#7C3AED","#0EA5E9"];
const NICHE_CLASS = { skincare:"n-skincare", fitness:"n-fitness", food:"n-food", tech:"n-tech", fashion:"n-fashion", travel:"n-travel" };

/* ---------- pure engine (unit-tested) ---------- */
function clamp(n, lo, hi){ return Math.max(lo, Math.min(hi, n)); }
function scoreCreator(c, brief){
  const niche = c.niches.includes(brief.niche) ? 100
    : c.niches.some(n => (ADJACENT[brief.niche]||[]).includes(n)) ? 55 : 18;
  const audience = c.audience;
  const engagement = clamp(Math.round(c.eng * 11), 0, 100);
  const budget = brief.budget > 0 ? clamp(Math.round(110 - (c.fee / brief.budget) * 160), 5, 100) : 5;
  const hits = c.platforms.filter(p => brief.platforms.includes(p)).length;
  const platform = brief.platforms.length ? Math.round((hits / brief.platforms.length) * 100) : 50;
  const signals = { niche, audience, engagement, budget, platform };
  const score = Math.round(Object.keys(WEIGHTS).reduce((s,k)=>s + signals[k]*WEIGHTS[k]/100, 0));
  const labels = { niche:"niche fit", audience:"audience match", engagement:"engagement",
    budget:"budget efficiency", platform:"platform fit" };
  const sorted = Object.keys(signals).sort((a,b)=>signals[b]-signals[a]);
  const why = sorted.slice(0,2).map(k => `${labels[k]} ${signals[k]}/100`);
  const weakest = sorted[sorted.length-1];
  const whyNot = `${labels[weakest]} is the weakest signal (${signals[weakest]}/100)`;
  return { ...c, signals, score, why, whyNot };
}
function rankCreators(brief, creators){
  return (creators || CREATORS).map(c => scoreCreator(c, brief))
    .sort((a,b)=> b.score - a.score || a.fee - b.fee)
    .map((c,i)=>({ ...c, rank: i+1 }));
}
function allocate(ranked, budget){
  const plan = []; let spent = 0;
  for (const c of ranked){
    if (plan.length >= PLAN_CAP) break;
    if (c.score < SCORE_FLOOR) continue;
    if (spent + c.fee <= budget){ plan.push(c.id); spent += c.fee; }
  }
  return { planIds: plan, spent, remaining: budget - spent };
}
function swapCandidate(ranked, planIds, outId, budget){
  const spent = ranked.filter(c=>planIds.includes(c.id)).reduce((s,c)=>s+c.fee,0);
  const out = ranked.find(c=>c.id===outId);
  const room = budget - (spent - (out ? out.fee : 0));
  const pool = ranked.filter(c=>!planIds.includes(c.id) && c.score >= SCORE_FLOOR);
  const feasible = pool.filter(c=>c.fee <= room)
    .sort((a,b)=> (room - a.fee) - (room - b.fee) || b.score - a.score);
  if (feasible.length) return { candidate: feasible[0], room, reason: null };
  const cheapest = pool.slice().sort((a,b)=>a.fee-b.fee)[0];
  return { candidate: null, room,
    reason: cheapest ? `No replacement fits the freed ₹${room.toLocaleString("en-IN")} — cheapest option is ${cheapest.name} at ₹${cheapest.fee.toLocaleString("en-IN")}.`
                     : "No other creator clears the score floor." };
}
function parseBudget(text){
  const t = " " + String(text).toLowerCase().replace(/,/g,"") + " ";
  let m = t.match(/(\d+(?:\.\d+)?)\s*(cr|crore)\b/); if (m) return Math.round(parseFloat(m[1]) * 1e7);
  m = t.match(/(\d+(?:\.\d+)?)\s*(lakh|lac|l)\b/); if (m) return Math.round(parseFloat(m[1]) * 1e5);
  m = t.match(/(\d+(?:\.\d+)?)\s*k\b/); if (m) return Math.round(parseFloat(m[1]) * 1e3);
  m = t.match(/(?:₹|rs\.?|inr)\s*(\d{4,})/); if (m) return parseInt(m[1],10);
  m = t.match(/\b(\d{5,})\b/); if (m) return parseInt(m[1],10);
  return null;
}
function parsePrompt(text){
  const t = String(text).toLowerCase();
  const nicheKeys = { skincare:["skincare","skin","serum","beauty","glow"], fitness:["fitness","gym","protein","yoga","workout"],
    food:["food","recipe","meal","kitchen","restaurant"], tech:["tech","gadget","app","phone","saas"],
    fashion:["fashion","style","clothing","outfit"], travel:["travel","trip","hotel","tour"] };
  let niche = null;
  for (const k of Object.keys(nicheKeys)) if (nicheKeys[k].some(w=>t.includes(w))){ niche = k; break; }
  const platforms = ["Instagram","YouTube","LinkedIn","X"].filter(p =>
    t.includes(p.toLowerCase()) || (p==="Instagram" && /\binsta\b/.test(t)) || (p==="YouTube" && /\byt\b/.test(t)));
  const budget = parseBudget(text);
  const aud = String(text).match(/\b(women|men|moms|students|families|founders|gen z|millennials)[^,.]*/i);
  return { niche, platforms, budget, audience: aud ? aud[0].trim() : null,
    parsedAny: Boolean(niche || platforms.length || budget || aud) };
}
function validateState(raw){
  try{
    const s = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!s || typeof s !== "object" || !s.brief) return null;
    const b = s.brief;
    if (!NICHE_LABEL[b.niche] || !(Number(b.budget) >= 0) || !Array.isArray(b.platforms)) return null;
    return { brief:{ brand:String(b.brand||""), niche:b.niche, audience:String(b.audience||""),
        budget:Number(b.budget), platforms:b.platforms.filter(p=>["Instagram","YouTube","LinkedIn","X"].includes(p)) },
      pins:Array.isArray(s.pins) ? s.pins.filter(id=>CREATORS.some(c=>c.id===id)).slice(0,3) : [],
      drafts:(s.drafts && typeof s.drafts==="object") ? s.drafts : {} };
  }catch(e){ return null; }
}
function inr(n){ return "₹" + Math.round(n).toLocaleString("en-IN"); }
function esc(s){ return String(s).replace(/[&<>"']/g, ch =>
  ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[ch])); }

if (typeof module !== "undefined" && module.exports){
  module.exports = { CREATORS, WEIGHTS, scoreCreator, rankCreators, allocate,
    swapCandidate, parseBudget, parsePrompt, validateState, inr };
}

/* ---------- browser app ---------- */
if (typeof document !== "undefined"){
const $ = id => document.getElementById(id);
const state = { brief:{ ...PRESETS.skincare }, ranked:[], planIds:[], spent:0,
  pins:[], drafts:{}, filter:"all", sort:"rank", undo:null, stale:false, ms:0 };
let toastTimer = null, toastLeft = 5000, toastStart = 0;
function toast(msg){
  const el = $("toast"); el.textContent = msg; el.classList.add("show");
  toastLeft = 5000; toastStart = performance.now();
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove("show"), toastLeft);
}
function toastPause(pause){
  const el = $("toast"); if (!el.classList.contains("show")) return;
  if (pause){ clearTimeout(toastTimer); toastLeft = Math.max(600, toastLeft - (performance.now()-toastStart)); }
  else { toastStart = performance.now(); clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>el.classList.remove("show"), toastLeft); }
}
/* Focus preservation (Devin Ultra catch, 19 Dec): reordering/re-rendering
   rows drops focus + caret from a draft being typed. Cards/filters/chips/
   drawer re-render via innerHTML, so capture identity+value+caret before
   and refocus the matching element after. (moveBefore would only help if
   nodes were moved, not recreated; refocus+caret restore is the fix here.) */
function captureFocus(){
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  let sel = null;
  if (el.id) sel = "#" + CSS.escape(el.id);
  else if (el.dataset && el.dataset.act) sel = `[data-act="${el.dataset.act}"][data-id="${el.dataset.id}"]`;
  else if (el.dataset && el.dataset.filter) sel = `[data-filter="${el.dataset.filter}"]`;
  else if (el.dataset && el.dataset.chip) sel = `[data-chip="${el.dataset.chip}"]`;
  else if (el.dataset && el.dataset.cmd) sel = `[data-cmd="${CSS.escape(el.dataset.cmd)}"]`;
  if (!sel) return null;
  const token = { sel, act: el.dataset ? el.dataset.act : null };
  if (/INPUT|TEXTAREA/.test(el.tagName)){
    token.value = el.value; token.scrollTop = el.scrollTop;
    try{ token.start = el.selectionStart; token.end = el.selectionEnd; }catch(e){ /* number inputs */ }
  }
  return token;
}
function restoreFocus(token){
  if (!token) return;
  let el = document.querySelector(token.sel);
  if (!el && token.act === "swap" && !$("undoBar").hidden) el = $("undoBtn");
  if (!el) return;
  if (token.value !== undefined && /INPUT|TEXTAREA/.test(el.tagName) && el.value !== token.value)
    el.value = token.value;
  el.focus({ preventScroll:true });
  if (token.start !== undefined && token.start !== null){
    try{ el.setSelectionRange(token.start, token.end); }catch(e){ /* unsupported type */ }
  }
  if (token.scrollTop) el.scrollTop = token.scrollTop;
}
function initials(name){ return name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase(); }
function avatarClass(c){ return NICHE_CLASS[c.niches[0]] || "n-tech"; }

function readForm(){
  return { brand:$("fBrand").value.trim(), niche:$("fNiche").value,
    audience:$("fAudience").value.trim(),
    budget: Math.max(0, Number($("fBudget").value) || 0),
    platforms:[...document.querySelectorAll('input[name="platform"]:checked')].map(i=>i.value) };
}
function writeForm(b){
  $("fBrand").value = b.brand; $("fNiche").value = b.niche;
  $("fAudience").value = b.audience; $("fBudget").value = b.budget;
  document.querySelectorAll('input[name="platform"]').forEach(i=>{ i.checked = b.platforms.includes(i.value); });
}
function renderChips(){
  const _f = captureFocus();
  const b = state.brief;
  const chips = [
    ["niche","NICHE · " + NICHE_LABEL[b.niche]], ["budget","BUDGET · " + inr(b.budget)],
    ["platforms","PLATFORMS · " + (b.platforms.join(" + ") || "Any platform")],
    ["audience","AUDIENCE · " + (b.audience || "Audience not set")],
    ["brand","BRAND · " + (b.brand || "Brand not set")]
  ];
  $("chips").innerHTML = chips.map(([k,label]) =>
    `<span class="chip chip-artefact">${esc(label)}<button type="button" data-chip="${k}" aria-label="Clear ${k}">✕</button></span>`).join("");
  $("chips").querySelectorAll("[data-chip]").forEach(btn =>
    btn.addEventListener("click", ()=>clearChip(btn.dataset.chip)));
  restoreFocus(_f);
}
function clearChip(key){
  const b = { ...state.brief };
  if (key==="budget") b.budget = 0;
  if (key==="platforms") b.platforms = [];
  if (key==="audience") b.audience = "";
  if (key==="brand") b.brand = "";
  if (key==="niche") b.niche = "skincare";
  state.brief = b; writeForm(b); markStale(); renderChips();
}
function markStale(){
  state.stale = true; $("staleBanner").hidden = false;
  $("verdictPanel").style.outline = "3px dashed #ffb703";
}
function generate(announce){
  if (announce && typeof Motion !== "undefined" && Motion.ok() && !state.generating){
    state.generating = true; const _f = captureFocus(); Motion.skeleton();
    setTimeout(()=>{ state.generating = false; generateNow(announce); restoreFocus(_f); }, 450);
    return;
  }
  generateNow(announce);
}
function generateNow(announce){
  state.brief = readForm();
  const t0 = performance.now();
  state.ranked = rankCreators(state.brief);
  const alloc = allocate(state.ranked, state.brief.budget);
  state.planIds = alloc.planIds; state.spent = alloc.spent;
  state.ms = Math.max(0.1, performance.now() - t0);
  state.stale = false; $("staleBanner").hidden = true;
  $("verdictPanel").style.outline = "";
  state.undo = null; $("undoBar").hidden = true;
  renderAll();
  if (announce) toast(`Shortlist ready — ${state.planIds.length} creators fit ${inr(state.brief.budget)}.`);
}
function planCreators(){ return state.ranked.filter(c=>state.planIds.includes(c.id)); }
function renderVerdict(){
  const _f = captureFocus();
  const plan = planCreators(), b = state.brief;
  const reach = plan.reduce((s,c)=>s+c.reach,0);
  const top = state.ranked[0];
  $("verdictLine").textContent = plan.length
    ? `Verdict: ${plan.length} demo creators fit ${inr(b.budget)} — ${inr(state.spent)} committed, ${inr(b.budget-state.spent)} left. Top pick ${top.name} (${top.score}/100). Est. reach ${reach.toLocaleString("en-IN")} (±30%, demo estimate).`
    : `Verdict: no demo creator fits ${inr(b.budget)} yet — raise the budget or widen platforms.`;
  const bar = $("budgetBar");
  bar.setAttribute("aria-label", `${inr(state.spent)} of ${inr(b.budget)} used, ${inr(Math.max(0,b.budget-state.spent))} left`);
  bar.innerHTML = plan.map((c,i)=>{
    const pct = b.budget ? Math.max(1.5, c.fee/b.budget*100) : 0;
    return `<span class="budget-seg" data-w="${pct}" data-bg="${SEG_COLORS[i%6]}"></span>`;
  }).join("") + `<span class="budget-seg budget-rest" data-w="${b.budget ? Math.max(0,(b.budget-state.spent)/b.budget*100) : 100}"></span>`;
  bar.querySelectorAll(".budget-seg").forEach(seg=>{
    seg.style.width = seg.dataset.w + "%";
    if (seg.dataset.bg) seg.style.background = seg.dataset.bg;
  });
  $("budgetLegend").innerHTML = plan.map((c,i)=>
    `<li><span class="sw" data-bg="${SEG_COLORS[i%6]}"></span>${esc(c.name)} · ${inr(c.fee)} · ${b.budget ? Math.round(c.fee/b.budget*100) : 0}%</li>`).join("")
    + `<li>Unspent · ${inr(Math.max(0,b.budget-state.spent))}</li>`;
  $("budgetLegend").querySelectorAll(".sw").forEach(sw=>{ sw.style.background = sw.dataset.bg; });
  $("totalCost").innerHTML =
    `Total cost: <span id="spentNum">${inr(state.spent)}</span> indicative creator fees · platform fee assumption 0% in this demo · excludes taxes and production. Demo data.`;
  $("ledger").innerHTML = `<div><dt>Budget</dt><dd>${inr(b.budget)}</dd></div><div><dt>Plan total</dt><dd>${inr(state.spent)}</dd></div><div class="remain"><dt>${b.budget-state.spent>=0?"Remaining":"Over by"}</dt><dd>${inr(Math.abs(b.budget-state.spent))}</dd></div>`;
  Motion.countUp($("spentNum"), state.spent);
  Motion.budgetBar();
  $("tileMs").textContent = state.ms.toFixed(1) + "ms";
  /* hero mini from same ranked object */
  const top3 = state.ranked.slice(0,3);
  $("miniVerdict").textContent = plan.length
    ? `${plan.length} creators fit ${inr(b.budget)} · ${inr(state.spent)} committed`
    : `Nothing fits ${inr(b.budget)} yet`;
  $("miniList").innerHTML = top3.map(c=>`<li class="mini-item">
    <span class="avatar ${avatarClass(c)}" aria-hidden="true">${initials(c.name)}</span>
    <span class="who"><strong>#${c.rank} ${esc(c.name)}</strong><span>${esc(c.handle)} · ${inr(c.fee)} · ${esc(c.why[0])}</span></span>
    <span class="score-pill">${c.score}</span></li>`).join("");
  $("miniFoot").textContent = `Ranked in ${state.ms.toFixed(1)}ms on this device · fictional demo creators · reasons on every row below.`;
  restoreFocus(_f);
}
function filterCounts(){
  const r = state.ranked;
  return { all:r.length, plan:state.planIds.length, pinned:state.pins.length,
    Instagram:r.filter(c=>c.platforms.includes("Instagram")).length,
    YouTube:r.filter(c=>c.platforms.includes("YouTube")).length,
    LinkedIn:r.filter(c=>c.platforms.includes("LinkedIn")).length,
    X:r.filter(c=>c.platforms.includes("X")).length };
}
function renderFilters(){
  const _f = captureFocus();
  const counts = filterCounts();
  const defs = [["all","All"],["plan","In plan"],["pinned","Pinned"],
    ["Instagram","Instagram"],["YouTube","YouTube"],["LinkedIn","LinkedIn"],["X","X"]];
  $("filters").innerHTML = defs.map(([k,label],i)=>
    `<button type="button" class="chip chip-btn" data-i="${i}" data-filter="${k}" aria-pressed="${state.filter===k}">${label} · ${counts[k]}</button>`).join("");
  $("filters").querySelectorAll("[data-filter]").forEach(btn => btn.style.setProperty("--i", btn.dataset.i));
  $("filters").querySelectorAll("[data-filter]").forEach(btn =>
    btn.addEventListener("click", ()=>{ state.filter = btn.dataset.filter; renderFilters(); renderCards(); }));
  $("pinCount").textContent = state.pins.length;
  $("compareBtn").disabled = state.pins.length < 2;
  restoreFocus(_f);
}
function visibleCreators(){
  let list = state.ranked.slice();
  if (state.filter==="plan") list = list.filter(c=>state.planIds.includes(c.id));
  else if (state.filter==="pinned") list = list.filter(c=>state.pins.includes(c.id));
  else if (state.filter!=="all") list = list.filter(c=>c.platforms.includes(state.filter));
  if (state.sort==="fee") list.sort((a,b)=>a.fee-b.fee);
  if (state.sort==="engagement") list.sort((a,b)=>b.eng-a.eng);
  if (state.sort==="reach") list.sort((a,b)=>b.reach-a.reach);
  return list.slice(0,8);
}
function draftFor(c){
  if (Object.prototype.hasOwnProperty.call(state.drafts, c.id)) return state.drafts[c.id];
  const b = state.brief;
  return `Hi ${c.name.split(" ")[0]} — I loved your recent ${NICHE_LABEL[c.niches[0]].toLowerCase()} content. ` +
    `We're launching ${b.brand || "our product"} for ${b.audience || "our audience"} and you'd be a strong fit ` +
    `(${c.why.join(", ")}). Open to a paid collab on ${c.platforms[0]}? Happy to share the brief and timelines. ` +
    `— Team ${b.brand || "BriefLoop"} (demo draft, fictional creator)`;
}
function renderCards(){
  const _f = captureFocus();
  const prevRects = Motion.capture();
  const list = visibleCreators();
  $("emptyState").hidden = list.length > 0;
  $("cards").innerHTML = list.map(c=>{
    const inPlan = state.planIds.includes(c.id);
    const pinned = state.pins.includes(c.id);
    const swap = inPlan ? swapCandidate(state.ranked, state.planIds, c.id, state.brief.budget) : null;
    return `<article class="card${inPlan ? " in-plan" : " bench"}${pinned ? " pinned" : ""}${c.rank===1 ? " rank-one" : ""}" data-card-id="${c.id}">
      <span class="rank-num" aria-label="Rank ${c.rank}">${String(c.rank).padStart(2,"0")}</span>
      <div class="card-main">
      <div class="card-top">
        <span class="avatar ${avatarClass(c)}" aria-hidden="true">${initials(c.name)}</span>
        <span class="who"><h3>${esc(c.name)}</h3><span class="handle">${esc(c.handle)} · ${esc(c.city)}</span></span>
        <span class="score-cell"><span class="score-num">${c.score}<small>/100</small></span><span class="score-bar" role="img" aria-label="Score ${c.score} of 100"><span class="score-fill" data-w="${c.score}"></span></span></span>
      </div>
      <div class="meta"><span class="niche-chip ${NICHE_CLASS[c.niches[0]]}">${esc(NICHE_LABEL[c.niches[0]])}</span><span>${esc(c.platforms.join(" + "))}</span>
        <span>${esc(c.lang)}</span>${inPlan ? '<span class="plan-badge">✓ In plan</span>' : '<span class="bench-badge">Bench</span>'}${pinned ? '<span class="pin-badge">Pinned</span>' : ""}</div>
      <ul class="reasons">${c.why.map(w=>`<li>${esc(w)}</li>`).join("")}<li>${esc(c.whyNot)}</li></ul>
      <div class="card-nums"><span>Fee <strong>${inr(c.fee)}</strong>${state.brief.budget ? ` (${Math.round(c.fee/state.brief.budget*100)}% of budget)` : ""}</span>
        <span>Engagement <strong>${c.eng}%</strong></span><span>Reach <strong>${c.reach.toLocaleString("en-IN")}</strong></span></div>
      <div class="card-actions">
        <button class="btn btn-soft" type="button" data-act="detail" data-id="${c.id}">Why this rank</button>
        <button class="btn btn-soft" type="button" data-act="pin" data-id="${c.id}" aria-pressed="${pinned}">${pinned ? "Pinned" : "Pin"}</button>
        ${inPlan ? `<button class="btn btn-soft" type="button" data-act="swap" data-id="${c.id}" ${swap.candidate ? "" : "disabled"} title="${swap.reason ? esc(swap.reason) : "Swap for a feasibility-ranked replacement"}">Swap</button>` : ""}
        <button class="btn btn-ghost" type="button" data-act="draft" data-id="${c.id}">Outreach draft</button>
      </div>
      ${inPlan && !swap.candidate ? `<p class="handle">${esc(swap.reason)}</p>` : ""}
      </div>
    </article>`;
  }).join("");
  $("cards").querySelectorAll("[data-act]").forEach(btn =>
    btn.addEventListener("click", ()=>cardAction(btn.dataset.act, btn.dataset.id)));
  $("cards").querySelectorAll(".score-fill").forEach(el=>{ el.style.transform = "scaleX(" + (Number(el.dataset.w)/100) + ")"; });
  Motion.afterCards(prevRects);
  restoreFocus(_f);
}
function cardAction(act, id){
  if (act==="detail" || act==="draft") openDrawer(id, act==="draft");
  if (act==="pin"){
    if (state.pins.includes(id)) state.pins = state.pins.filter(p=>p!==id);
    else if (state.pins.length >= 3){ toast("Compare holds max 3 creators — unpin one first."); return; }
    else state.pins.push(id);
    renderFilters(); renderCards();
    const pc=document.querySelector(`[data-card-id="${id}"]`); if(pc && Motion.ok()) pc.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:340,easing:"cubic-bezier(.34,1.56,.64,1)"});
  }
  if (act==="swap") doSwap(id);
}
function doSwap(outId){
  const res = swapCandidate(state.ranked, state.planIds, outId, state.brief.budget);
  if (!res.candidate){ toast(res.reason); return; }
  state.undo = { planIds:[...state.planIds], spent:state.spent };
  state.planIds = state.planIds.map(id => id===outId ? res.candidate.id : id);
  state.spent = planCreators().reduce((s,c)=>s+c.fee,0);
  const out = state.ranked.find(c=>c.id===outId);
  $("undoText").textContent = `Swapped ${out.name} → ${res.candidate.name} (${inr(res.candidate.fee)}). Plan now ${inr(state.spent)} of ${inr(state.brief.budget)}.`;
  $("undoBar").hidden = false;
  renderVerdict(); renderFilters(); renderCards();
  const sc=document.querySelector(`[data-card-id="${res.candidate.id}"]`); if(sc) sc.classList.add("swap-flash");
  toast("Swap applied — undo stays available above the shortlist.");
}
function openDrawer(id, focusDraft){
  const _f = captureFocus();
  const c = state.ranked.find(x=>x.id===id); if (!c) return;
  const above = state.ranked.find(x=>x.rank === c.rank - 1);
  const inPlan = state.planIds.includes(id);
  const labels = { niche:"Niche fit", audience:"Audience match", engagement:"Engagement",
    budget:"Budget efficiency", platform:"Platform fit" };
  const whyNotHigher = c.rank === 1
    ? "Rank 1 — nobody is above. The runner-up gap is shown on their row."
    : `Below ${above.name} (#${above.rank}, ${above.score}/100) mainly on ` +
      Object.keys(WEIGHTS).sort((a,b)=>(above.signals[b]-c.signals[b])-(above.signals[a]-c.signals[a]))[0] +
      ` (${c.signals[Object.keys(WEIGHTS).sort((a,b)=>(above.signals[b]-c.signals[b])-(above.signals[a]-c.signals[a]))[0]]} vs ${above.signals[Object.keys(WEIGHTS).sort((a,b)=>(above.signals[b]-c.signals[b])-(above.signals[a]-c.signals[a]))[0]]}).`;
  const whyNotPlan = inPlan ? "In the budget-fitted plan."
    : c.score < SCORE_FLOOR ? `Score ${c.score} is under the ${SCORE_FLOOR} floor.`
    : `Fee ${inr(c.fee)} did not fit the remaining budget when the plan was fitted, or the ${PLAN_CAP}-creator cap was reached.`;
  $("drawerInner").innerHTML = `
    <div class="drawer-head">
      <span class="avatar ${avatarClass(c)}" aria-hidden="true">${initials(c.name)}</span>
      <span class="who"><h3 id="drawerName">#${c.rank} ${esc(c.name)} <span class="demo-badge">Demo creator</span></h3>
      <span class="handle">${esc(c.handle)} · ${esc(c.city)} · ${esc(c.lang)} · ${c.followers.toLocaleString("en-IN")} followers (demo)</span></span>
      <button class="btn btn-ghost" type="button" id="drawerClose" aria-label="Close details">Close</button>
    </div>
    <h4>Score ${c.score}/100 — signal breakdown</h4>
    ${Object.keys(WEIGHTS).map(k=>`<div class="signal-row"><span>${labels[k]} (${WEIGHTS[k]})</span>
      <span class="signal-bar"><span class="signal-fill" data-w="${c.signals[k]}"></span></span>
      <strong>${c.signals[k]}</strong></div>`).join("")}
    <h4>Why this rank</h4><ul class="reasons">${c.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
    <h4>Why not higher</h4><p>${esc(whyNotHigher)} ${esc(c.whyNot)}.</p>
    <h4>Plan status</h4><p>${esc(whyNotPlan)} Fee ${inr(c.fee)} · engagement ${c.eng}% · est. reach ${c.reach.toLocaleString("en-IN")} (demo).</p>
    <h4>Outreach draft (editable)</h4>
    <label class="sr" for="draftText">Outreach draft for ${esc(c.name)}</label>
    <textarea id="draftText">${esc(draftFor(c))}</textarea>
    <div class="drawer-actions">
      <button class="btn btn-primary" type="button" id="copyDraft"><span aria-hidden="true">📋</span> Copy draft</button>
      <button class="btn btn-soft" type="button" id="saveDraft"><span aria-hidden="true">💾</span> Save edits</button>
      <button class="btn btn-ghost" type="button" id="drawerPin">${state.pins.includes(id) ? "Unpin" : "Pin to compare"}</button>
    </div>`;
  $("drawerInner").querySelectorAll(".signal-fill").forEach(f=>{ f.style.display="block";
    f.style.transform = "scaleX(0)"; requestAnimationFrame(()=>{ f.style.transform = `scaleX(${Number(f.dataset.w)/100})`; }); });
  const dlg = $("drawer");
  if (!dlg.open){ dlg.showModal(); Motion.drawerIn(dlg, document.querySelector(`[data-card-id="${id}"]`)); }
  $("drawerClose").addEventListener("click", ()=>dlg.close());
  $("saveDraft").addEventListener("click", ()=>{
    state.drafts[id] = $("draftText").value; toast("Draft edits saved for " + c.name + ".");
  });
  $("copyDraft").addEventListener("click", async ()=>{
    state.drafts[id] = $("draftText").value;
    try{ await navigator.clipboard.writeText($("draftText").value); toast("Draft copied."); }
    catch(e){ $("draftText").select(); toast("Copy blocked by browser — draft selected, press Ctrl+C."); }
  });
  $("drawerPin").addEventListener("click", ()=>{ cardAction("pin", id); openDrawer(id, false); });
  /* live-autosave: re-renders (pin/filter/re-rank) must never lose edits */
  $("draftText").addEventListener("input", e=>{ state.drafts[id] = e.target.value; });
  if (_f && _f.sel === "#draftText") restoreFocus(_f);
  else if (focusDraft) $("draftText").focus();
  else if (_f && _f.sel === "#drawerPin") restoreFocus(_f);
  else $("drawerClose").focus();
}
function renderCompare(){
  const pinned = state.pins.map(id=>state.ranked.find(c=>c.id===id)).filter(Boolean);
  if (pinned.length < 2){ toast("Pin at least 2 creators to compare."); return; }
  const rows = [["Rank",c=>"#"+c.rank],["Score",c=>c.score+"/100"],["Fee",c=>inr(c.fee)],
    ["In plan",c=>state.planIds.includes(c.id)?"Yes":"No"],["Niche",c=>NICHE_LABEL[c.niches[0]]],
    ["Platforms",c=>c.platforms.join(" + ")],["Engagement",c=>c.eng+"%"],
    ["Est. reach (demo)",c=>c.reach.toLocaleString("en-IN")],
    ["Niche fit",c=>c.signals.niche],["Audience",c=>c.signals.audience],
    ["Engagement signal",c=>c.signals.engagement],["Budget efficiency",c=>c.signals.budget],
    ["Platform fit",c=>c.signals.platform],["Top reason",c=>c.why[0]]];
  $("compareTable").innerHTML =
    `<tr><th scope="col">Metric</th>${pinned.map(c=>`<th scope="col">${esc(c.name)}<br><span class="handle">${esc(c.handle)}</span></th>`).join("")}</tr>` +
    rows.map(([label,fn])=>`<tr><th scope="row">${label}</th>${pinned.map(c=>`<td>${esc(String(fn(c)))}</td>`).join("")}</tr>`).join("");
  $("comparePanel").hidden = false;
  $("comparePanel").scrollIntoView({ behavior:"smooth", block:"start" });
}
function exportData(){
  return { demoData:true, note:"Fictional demo creators; fees and reach are demo figures.",
    brief:state.brief, spent:state.spent, budget:state.brief.budget,
    creators:state.ranked.map(c=>({ rank:c.rank, name:c.name, handle:c.handle, score:c.score,
      signals:c.signals, fee:c.fee, inPlan:state.planIds.includes(c.id),
      pinned:state.pins.includes(c.id), why:c.why })) };
}
function download(name, text, type){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
}
function exportCsv(){
  const head = "rank,name,handle,score,fee_inr,in_plan,pinned,why,demo_data";
  const lines = state.ranked.map(c=>[c.rank, `"${c.name}"`, c.handle, c.score, c.fee,
    state.planIds.includes(c.id), state.pins.includes(c.id), `"${c.why.join("; ")}"`, "fictional"].join(","));
  download("briefloop-shortlist.csv", head + "\n" + lines.join("\n"), "text/csv");
  toast("CSV exported — demo flag included.");
}
function exportJson(){
  download("briefloop-shortlist.json", JSON.stringify(exportData(), null, 2), "application/json");
  toast("JSON exported — demo flag included.");
}
function renderAll(){ renderChips(); renderVerdict(); renderFilters(); renderCards(); }

/* events */
$("briefForm").addEventListener("submit", e=>{ e.preventDefault(); generate(true);
  $("results").scrollIntoView({ behavior:"smooth" }); });
["fBrand","fAudience","fBudget"].forEach(id =>
  $(id).addEventListener("input", ()=>{ state.brief = readForm(); renderChips(); markStale(); }));
$("fNiche").addEventListener("input", ()=>{
  const demoBrands = Object.values(PRESETS).map(p=>p.brand);
  if (demoBrands.includes($("fBrand").value.trim())) $("fBrand").value = "";
  state.brief = readForm(); renderChips(); markStale(); });
document.querySelectorAll('input[name="platform"]').forEach(i =>
  i.addEventListener("change", ()=>{ state.brief = readForm(); renderChips(); markStale(); }));
$("staleRegen").addEventListener("click", ()=>generate(true));
$("promptForm").addEventListener("submit", e=>{
  e.preventDefault();
  const text = $("promptInput").value.trim();
  if (!text){ toast("Type a one-line brief first — try a sample below."); return; }
  const p = parsePrompt(text);
  if (!p.parsedAny){ toast("Couldn't parse that — add a niche, budget like ₹3 lakh, or a platform."); return; }
  const b = { ...readForm() };
  if (p.niche) b.niche = p.niche;
  if (p.budget) b.budget = p.budget;
  if (p.platforms.length) b.platforms = p.platforms;
  if (p.audience) b.audience = p.audience.charAt(0).toUpperCase() + p.audience.slice(1);
  writeForm(b); generate(true);
  $("results").scrollIntoView({ behavior:"smooth" });
});
document.querySelectorAll("[data-preset]").forEach(btn =>
  btn.addEventListener("click", ()=>{
    writeForm(PRESETS[btn.dataset.preset]); generate(true);
    $("results").scrollIntoView({ behavior:"smooth" });
  }));
$("sortSel").addEventListener("change", e=>{ state.sort = e.target.value; renderCards(); });
$("clearFilter").addEventListener("click", ()=>{ state.filter="all"; renderFilters(); renderCards(); });
$("exportCsv").addEventListener("click", exportCsv);
$("exportJson").addEventListener("click", exportJson);
$("mobileExport").addEventListener("click", exportCsv);
$("compareBtn").addEventListener("click", renderCompare);
$("compareClose").addEventListener("click", ()=>{ $("comparePanel").hidden = true; });
$("undoBtn").addEventListener("click", ()=>{
  if (!state.undo) return;
  state.planIds = state.undo.planIds; state.spent = state.undo.spent;
  state.undo = null; $("undoBar").hidden = true;
  renderVerdict(); renderFilters(); renderCards(); toast("Swap undone — original plan restored.");
});
$("undoDismiss").addEventListener("click", ()=>{ state.undo = null; $("undoBar").hidden = true; });
$("saveBtn").addEventListener("click", ()=>{
  const payload = { brief:readForm(), pins:state.pins, drafts:state.drafts };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  toast("Brief saved on this device.");
});
$("loadBtn").addEventListener("click", ()=>{
  const restored = validateState(localStorage.getItem(STORAGE_KEY));
  if (!restored){ toast("No valid saved brief found on this device."); return; }
  state.pins = restored.pins; state.drafts = restored.drafts;
  writeForm(restored.brief); generate(true); toast("Saved brief loaded.");
});

/* command palette */
const COMMANDS = [
  ["Generate shortlist", ()=>generate(true)],
  ["Export CSV", exportCsv], ["Export JSON", exportJson],
  ["Preset: skincare ₹3L", ()=>{ writeForm(PRESETS.skincare); generate(true); }],
  ["Preset: fitness ₹2.5L", ()=>{ writeForm(PRESETS.fitness); generate(true); }],
  ["Preset: food ₹1.8L", ()=>{ writeForm(PRESETS.food); generate(true); }],
  ["Compare pinned", renderCompare],
  ["Go to brief", ()=>$("workspace").scrollIntoView({ behavior:"smooth" })],
  ["Go to shortlist", ()=>$("results").scrollIntoView({ behavior:"smooth" })]
];
function renderPalette(filter){
  const items = COMMANDS.filter(([label])=>label.toLowerCase().includes((filter||"").toLowerCase()));
  $("paletteList").innerHTML = items.map(([label],i)=>
    `<li><button type="button" data-cmd="${esc(label)}" class="${i===0 ? "active" : ""}">${esc(label)}</button></li>`).join("")
    || `<li><button type="button" disabled>No matching command</button></li>`;
  $("paletteList").querySelectorAll("[data-cmd]").forEach(btn =>
    btn.addEventListener("click", ()=>{
      const cmd = COMMANDS.find(([l])=>l===btn.dataset.cmd);
      $("palette").close(); if (cmd) cmd[1]();
    }));
}
function openPalette(){
  renderPalette(""); $("paletteInput").value = "";
  if (!$("palette").open) $("palette").showModal();
  $("paletteInput").focus();
}
$("cmdkBtn").addEventListener("click", openPalette);
$("paletteInput").addEventListener("input", e=>renderPalette(e.target.value));
$("paletteInput").addEventListener("keydown", e=>{
  if (e.key === "Enter"){ const first = $("paletteList").querySelector("[data-cmd]"); if (first) first.click(); }
});
document.addEventListener("keydown", e=>{
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){
    if (typing && document.activeElement.id !== "paletteInput") return;
    e.preventDefault(); openPalette();
  }
});


/* ---------- motion system (vanilla spring/FLIP, Framer-style) ---------- */
const Motion = (() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(pointer: fine)");
  let motionOn = localStorage.getItem("briefloop_sorting_motion") !== "off";
  const ok = () => !reduced.matches && motionOn;
  const EASE = "cubic-bezier(.16,1,.3,1)";
  /* Nexus §2.1: true damped-harmonic spring solver, fixed 1/120s substep.
     Framer Motion equivalents: {type:'spring',stiffness,damping,mass:1}. */
  const SPRINGS = { pop:{stiffness:420,damping:26}, settle:{stiffness:380,damping:34},
    glide:{stiffness:300,damping:30}, sheet:{stiffness:320,damping:32},
    gentle:{stiffness:220,damping:26} };
  function spring(o){
    const cfg = SPRINGS[o.name] || SPRINGS.glide, mass = o.mass || 1;
    let x = o.from, v = o.velocity || 0, raf = null, last = null, cancelled = false;
    const t0 = performance.now() + (o.delay || 0);
    function frame(now){
      if (cancelled) return;
      if (now < t0){ raf = requestAnimationFrame(frame); return; }
      if (last === null) last = now;
      let dt = Math.min(.05, (now-last)/1000); last = now;
      const h = 1/120;
      while (dt > 0){ const step = Math.min(h, dt);
        const f = -cfg.stiffness*(x-o.to) - cfg.damping*v;
        v += (f/mass)*step; x += v*step; dt -= step; }
      if (Math.abs(v) < .02 && Math.abs(o.to-x) < .5){ o.onUpdate(o.to); if (o.onDone) o.onDone(); return; }
      o.onUpdate(x); raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return { cancel(){ cancelled = true; cancelAnimationFrame(raf); } };
  }
  let lastSpent = 0;

  function capture(){
    const map = new Map();
    if (!ok()) return map;
    document.querySelectorAll("[data-card-id]").forEach(el =>
      map.set(el.dataset.cardId, el.getBoundingClientRect()));
    return map;
  }
  function afterCards(prev){
    const cards = [...document.querySelectorAll("[data-card-id]")];
    // score rings
    document.querySelectorAll(".ring-fg").forEach(ring => {
      const C = 2 * Math.PI * 18, score = Number(ring.dataset.score || 0);
      ring.style.strokeDasharray = String(C);
      ring.style.strokeDashoffset = String(ok() ? C : C * (1 - score/100));
      requestAnimationFrame(()=>{ ring.style.strokeDashoffset = String(C * (1 - score/100)); });
    });
    if (!ok()) return;
    cards.forEach((el, i) => {
      const before = prev.get(el.dataset.cardId);
      if (before){
        const now = el.getBoundingClientRect();
        const dx = before.left - now.left, dy = before.top - now.top;
        if (dx || dy){ el.style.willChange = "transform";
          spring({ name:"glide", from:1, to:0, delay:Math.min(i,6)*18,
            onUpdate:t=>{ el.style.transform = `translate3d(${(dx*t).toFixed(2)}px,${(dy*t).toFixed(2)}px,0)`; },
            onDone:()=>{ el.style.transform = ""; el.style.willChange = ""; } }); }
      } else {
        el.animate(
          [{ opacity:0, transform:"translateY(18px) scale(.97)" },
           { opacity:1, transform:"translateY(0) scale(1)" }],
          { duration:480, delay:Math.min(i,6)*60, easing:EASE, fill:"backwards" });
      }
      attachTilt(el);
    });
  }
  function attachTilt(el){
    if (!fine.matches || el.dataset.tilt) return;
    el.dataset.tilt = "1";
    el.addEventListener("pointermove", e => {
      if (!ok()) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width, y = (e.clientY - r.top)/r.height;
      el.style.setProperty("--gx", (x*100)+"%");
      el.style.setProperty("--gy", (y*100)+"%");
      el.style.transform = `perspective(900px) rotateX(${((.5-y)*6).toFixed(2)}deg) rotateY(${((x-.5)*6).toFixed(2)}deg) translateY(-3px)`;
    });
    el.addEventListener("pointerleave", ()=>{
      if (!ok()){ el.style.transform = ""; return; }
      const m = /rotateX\(([\-\d.]+)deg\) rotateY\(([\-\d.]+)deg\)/.exec(el.style.transform);
      if (!m){ el.style.transform = ""; return; }
      const rx = Number(m[1]), ry = Number(m[2]);
      spring({ name:"settle", from:1, to:0, onUpdate:t=>{
        el.style.transform = `perspective(900px) rotateX(${(rx*t).toFixed(2)}deg) rotateY(${(ry*t).toFixed(2)}deg) translateY(${(-3*t).toFixed(2)}px)`; },
        onDone:()=>{ el.style.transform = ""; } }); });
  }
  function countUp(el, target){
    if (!el) return;
    if (!ok()){ el.textContent = inr(target); lastSpent = target; return; }
    const from = lastSpent, t0 = performance.now(), dur = 900;
    const bez = p => { let lo=0, hi=1, u=p;
      for (let n=0;n<6;n++){ const x=3*(1-u)*(1-u)*u*.16+3*(1-u)*u*u*.3+u*u*u;
        if (x<p) lo=u; else hi=u; u=(lo+hi)/2; }
      return 3*(1-u)*(1-u)*u*1+u*u*u; };
    (function frame(t){
      const p = Math.min(1, (t-t0)/dur), eased = bez(p);
      el.textContent = inr(from + (target-from)*eased);
      if (p < 1) requestAnimationFrame(frame); else { lastSpent = target; el.animate([{color:"#FFB020"},{color:"#FFFFFF"}],{duration:520,easing:"ease-out"}); }
    })(t0);
  }
  function budgetBar(){
    if (!ok()) return;
    document.querySelectorAll(".budget-seg").forEach((seg,i)=>{
      seg.animate([{ transform:"scaleX(0)" }, { transform:"scaleX(1)" }],
        { duration:760, delay:i*40, easing:"cubic-bezier(.65,0,.35,1)", fill:"backwards" });
    });
  }
  function magnetic(){
    if (!fine.matches) return;
    document.querySelectorAll(".btn-primary").forEach(btn=>{
      if (btn.dataset.mag) return; btn.dataset.mag = "1";
      btn.addEventListener("pointermove", e=>{
        if (!ok()) return;
        const r = btn.getBoundingClientRect();
        const dx = Math.max(-6, Math.min(6, (e.clientX - (r.left + r.width/2)) * .25));
        const dy = Math.max(-6, Math.min(6, (e.clientY - (r.top + r.height/2)) * .25));
        btn.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", ()=>{
        const m = /translate\(([\-\d.]+)px,([\-\d.]+)px\)/.exec(btn.style.transform);
        if (!m || !ok()){ btn.style.transform = ""; return; }
        const dx = Number(m[1]), dy = Number(m[2]);
        spring({ name:"pop", from:1, to:0, onUpdate:t=>{
          btn.style.transform = `translate(${(dx*t).toFixed(2)}px,${(dy*t).toFixed(2)}px)`; },
          onDone:()=>{ btn.style.transform = ""; } }); });
    });
  }
  function cursor(){
    if (!fine.matches || !ok()) return;
    document.body.classList.add("has-cursor");
    const dot = $("cursorDot"), ring = $("cursorRing");
    let mx = -100, my = -100, rx = -100, ry = -100, raf = null;
    function loop(){
      rx += (mx-rx)*.16; ry += (my-ry)*.16;
      dot.style.transform = `translate(${mx}px,${my}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px) scale(${ring.dataset.big ? 1.9 : 1})`;
      raf = requestAnimationFrame(loop);
    }
    document.addEventListener("pointermove", e=>{
      mx = e.clientX; my = e.clientY;
      const field = e.target.closest("input,textarea,select");
      ring.style.opacity = field ? "0" : ".75";
      const verb = e.target.closest("[data-act='swap']") ? "Swap"
        : e.target.closest("[data-act='pin']") ? "Pin"
        : e.target.closest("[data-act='draft']") ? "Draft"
        : e.target.closest(".card") ? "Open" : "";
      ring.dataset.big = verb || e.target.closest("a,button") ? "1" : "";
      const v = document.getElementById("cursorVerb"); if (v) v.textContent = verb;
      if (!raf) loop();
    }, { passive:true });
    document.addEventListener("pointerleave", ()=>{ cancelAnimationFrame(raf); raf = null; });
  }
  function reveals(){
    const els = document.querySelectorAll(".panel,.tile,.hero-product,.proof h2,footer.footer > p");
    if (!ok() || !("IntersectionObserver" in window)) return;
    els.forEach((el,i)=>{ el.style.setProperty("--i", String(i % 8));
      if (el.getBoundingClientRect().top > window.innerHeight * .92) el.classList.add("reveal"); });
    const show = el=>el.classList.add("in");
    let io = null;
    try {
      // threshold 0: tall panels (results = 6520px mobile) can never reach
      // a 20% intersection ratio, so any positive threshold leaves them
      // opacity:0 forever — the blank-gap bug seen on iOS 19 Dec.
      io = new IntersectionObserver(entries=>{
        entries.forEach(en=>{ if (en.isIntersecting){ show(en.target); io.unobserve(en.target); } });
      }, { threshold:0, rootMargin:"0px 0px -4% 0px" });
      els.forEach(el=>io.observe(el));
    } catch(e){ els.forEach(show); return; }
    // Fail-safes: content must never stay blank if IO/animation misfires.
    const sweep = ()=>els.forEach(el=>{
      if (el.classList.contains("reveal") && !el.classList.contains("in") &&
          el.getBoundingClientRect().top < window.innerHeight) show(el); });
    let ticking = false;
    window.addEventListener("scroll", ()=>{ if (!ticking){ ticking = true;
      requestAnimationFrame(()=>{ sweep(); ticking = false; }); } }, { passive:true });
    setTimeout(sweep, 1200);
    setTimeout(()=>els.forEach(show), 4000);
    // pause marquee + hero float off-screen
    const track = $("marqueeTrack");
    if (track){
      const mio = new IntersectionObserver(en=>{
        track.style.animationPlayState = en[0].isIntersecting ? "running" : "paused";
      });
      mio.observe(track);
    }
  }
  function canvas(){
    const cv = document.getElementById("heroCanvas"); if (!cv || !ok()) return;
    const ctx = cv.getContext("2d"); const DPR = Math.min(1.5, window.devicePixelRatio || 1);
    let W, H, raf = null, running = true, t0 = performance.now();
    const rows = Array.from({length:9},(_,i)=>({ y:.14+i*.09, w:.18+((i*37)%50)/100, s:.5+((i*13)%40)/60 }));
    function size(){ const b = cv.parentElement.getBoundingClientRect();
      W = b.width; H = b.height; cv.width = W*DPR; cv.height = H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); }
    function frame(now){
      if (!running || !ok()){ raf = null; if (!ok()) ctx.clearRect(0,0,W,H); return; }
      const t = (now - t0)/1000;
      ctx.clearRect(0,0,W,H);
      ctx.strokeStyle = "rgba(34,39,214,.12)"; ctx.lineWidth = 1;
      for (let x=0;x<W;x+=44){ ctx.beginPath(); ctx.moveTo(x+.5,0); ctx.lineTo(x+.5,H); ctx.stroke(); }
      for (let y=0;y<H;y+=44){ ctx.beginPath(); ctx.moveTo(0,y+.5); ctx.lineTo(W,y+.5); ctx.stroke(); }
      rows.forEach((r,i)=>{
        const phase = (Math.sin(t*r.s + i*1.7)+1)/2;
        const x = W*.58 + phase*W*.10, y = H*r.y, w = W*r.w;
        ctx.fillStyle = ["rgba(34,39,214,.9)","rgba(255,176,32,.9)","rgba(20,184,166,.85)","rgba(255,90,60,.8)","rgba(124,58,237,.75)"][i%5];
        ctx.fillRect(x, y, w, 3);
        ctx.fillRect(x-14, y-3, 8, 9);
      });
      raf = requestAnimationFrame(frame);
    }
    size(); window.addEventListener("resize", size);
    new IntersectionObserver(en=>{ running = en[0].isIntersecting && !document.hidden;
      if (running && !raf) raf = requestAnimationFrame(frame); }).observe(cv);
    document.addEventListener("visibilitychange", ()=>{ running = !document.hidden; if (running && !raf) raf = requestAnimationFrame(frame); });
    raf = requestAnimationFrame(frame);
  }
  function toggles(){
    const mt = document.getElementById("motionToggle");
    if (mt){ mt.checked = motionOn; document.body.classList.toggle("motion-off", !motionOn);
      mt.addEventListener("change", ()=>{ motionOn = mt.checked;
        localStorage.setItem("briefloop_sorting_motion", motionOn ? "on" : "off");
        document.body.classList.toggle("motion-off", !motionOn);
        toast(motionOn ? "Motion on." : "Motion off — instant state changes."); }); }
    const st = document.getElementById("shortcutsToggle");
    if (st){ st.checked = localStorage.getItem("briefloop_sorting_shortcuts") !== "off";
      st.addEventListener("change", ()=>localStorage.setItem("briefloop_sorting_shortcuts", st.checked ? "on" : "off")); }
  }
  function keyboard(){
    let idx = -1;
    document.addEventListener("keydown", e=>{
      if (localStorage.getItem("briefloop_sorting_shortcuts") === "off") return;
      if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = document.activeElement;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      const cards = [...document.querySelectorAll("[data-card-id]")];
      if (!cards.length) return;
      if (e.key === "j" || e.key === "k"){
        idx = e.key === "j" ? Math.min(cards.length-1, idx+1) : Math.max(0, idx-1);
        cards.forEach((c,i)=>c.classList.toggle("kfocus", i===idx));
        cards[idx].scrollIntoView({ block:"nearest", behavior: ok() ? "smooth" : "auto" });
      }
      if (e.key === "p" && idx >= 0) cardAction("pin", cards[idx].dataset.cardId);
      if (e.key === "Enter" && idx >= 0 && t === document.body) openDrawer(cards[idx].dataset.cardId, false);
    });
  }
  function drawerDrag(){
    const dlg = document.getElementById("drawer"); let startY = null, startT = 0, dy = 0;
    dlg.addEventListener("pointerdown", e=>{
      if (!e.target.closest(".drawer-head")) return;
      startY = e.clientY; startT = performance.now(); dy = 0;
      dlg.setPointerCapture(e.pointerId);
    });
    dlg.addEventListener("pointermove", e=>{
      if (startY === null) return;
      const raw = e.clientY - startY;
      dy = raw < 0 ? raw * .45 : raw;               // rubber-band past top
      dlg.style.transform = `translateY(${dy}px)`;
    });
    dlg.addEventListener("pointerup", ()=>{
      if (startY === null) return;
      const v = dy / Math.max(1, performance.now()-startT) * 1000; // px/s
      const from = dy; startY = null;
      if (!ok()){ dlg.style.transform = ""; if (dy > dlg.offsetHeight*.3 || v > 500) dlg.close(); return; }
      if (dy > dlg.offsetHeight * .3 || v > 500){
        spring({ name:"sheet", from, to:dlg.offsetHeight, velocity:v,
          onUpdate:y=>{ dlg.style.transform = `translateY(${y.toFixed(1)}px)`; },
          onDone:()=>{ dlg.style.transform = ""; dlg.close(); } });
      } else {
        spring({ name:"sheet", from, to:0, velocity:v,
          onUpdate:y=>{ dlg.style.transform = `translateY(${y.toFixed(1)}px)`; },
          onDone:()=>{ dlg.style.transform = ""; } });
      }
    });
  }
  function drawerIn(dlg, originEl){
    if (!ok()) return;
    if (originEl){ const r=originEl.getBoundingClientRect();
      dlg.style.transformOrigin = `${Math.round(r.left+r.width/2)}px ${Math.round(r.top)}px`; }
    dlg.style.opacity = "0";
    spring({ name:"sheet", from:34, to:0, onUpdate:y=>{
      dlg.style.transform = `translateY(${y.toFixed(2)}px) scale(${(0.97+0.03*(1-y/34)).toFixed(4)})`;
      dlg.style.opacity = String(Math.min(1, 1 - y/34)); },
      onDone:()=>{ dlg.style.transform = ""; dlg.style.opacity = ""; } });
    dlg.querySelectorAll(".drawer-body > *").forEach((el,i)=>{
      el.animate([{ opacity:0, transform:"translateY(10px)" }, { opacity:1, transform:"translateY(0)" }],
        { duration:300, delay:120 + i*40, easing:"cubic-bezier(.22,1,.36,1)", fill:"backwards" }); });
  }
  function skeleton(){
    const grid = $("cards"); if (!grid || !ok()) return;
    grid.setAttribute("aria-busy","true");
    grid.innerHTML = Array.from({length:4},()=>'<div class="skel" aria-hidden="true"><span class="skel-line w60"></span><span class="skel-line w90"></span><span class="skel-line w40"></span></div>').join("");
    setTimeout(()=>grid.removeAttribute("aria-busy"), 460);
  }
  function scrollScrub(){
    if (!ok()) return;
    const hero=document.querySelector(".hero"), prod=document.querySelector(".hero-product"),
      copy=document.querySelector(".hero-copy"); if(!hero||!prod||!copy) return;
    let ticking=false;
    function apply(){ ticking=false; if(!ok()) return;
      const r=hero.getBoundingClientRect(), vh=window.innerHeight||1;
      const p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height)));
      prod.style.transform=`translate3d(0,${(p*-26).toFixed(1)}px,0) rotate(${(p*-1.1).toFixed(2)}deg)`;
      copy.style.transform=`translate3d(0,${(p*16).toFixed(1)}px,0)`;
      copy.style.opacity=String(1-p*.35);
    }
    window.addEventListener("scroll",()=>{ if(!ticking){ticking=true;requestAnimationFrame(apply);} },{passive:true});
    apply();
  }
  function init(){ magnetic(); cursor(); reveals(); toggles(); keyboard(); drawerDrag(); scrollScrub();
    const t = $("toast");
    if (t){ t.addEventListener("pointerenter", ()=>toastPause(true));
      t.addEventListener("pointerleave", ()=>toastPause(false));
      t.addEventListener("focusin", ()=>toastPause(true));
      t.addEventListener("focusout", ()=>toastPause(false)); }
    if ("requestIdleCallback" in window) requestIdleCallback(canvas); else setTimeout(canvas, 300); }
  return { capture, afterCards, countUp, budgetBar, init, ok, spring, SPRINGS, drawerIn, skeleton };
})();

/* init */
writeForm(state.brief);
generate(false);
Motion.init();
window.__briefloopMotion = Motion;
}
