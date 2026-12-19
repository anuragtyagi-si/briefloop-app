"use strict";
/* BriefLoop — deterministic local matching engine + optional Fireworks enhancement.
   All creators below are fictional DEMO data for illustration only. */

const CREATORS = [
  {id:"c01",name:"Aarohi Mehta (Demo)",handle:"@aarohi.skincare.demo",platforms:["Instagram","YouTube"],niches:["skincare","beauty","wellness"],audience:["women 18-34","urban","skincare beginners","hindi","english","india","mumbai","delhi"],languages:["Hindi","English"],locations:["Mumbai","Delhi","India"],followers:482000,avgViews:186000,engagementRate:6.8,rateINR:45000,style:"Routine-first reels, ingredient explainers"},
  {id:"c02",name:"Kabir Shah (Demo)",handle:"@kabir.fits.demo",platforms:["Instagram","YouTube"],niches:["fitness","nutrition","wellness"],audience:["men 18-34","gym","protein","hindi","english","india","delhi"],languages:["Hindi","English"],locations:["Delhi","India"],followers:910000,avgViews:320000,engagementRate:5.4,rateINR:75000,style:"Transformation challenges, honest reviews"},
  {id:"c03",name:"Priya Nair (Demo)",handle:"@priya.plates.demo",platforms:["Instagram"],niches:["food","cooking","lifestyle"],audience:["women 25-44","home cooks","english","malayalam","india","bengaluru","kochi"],languages:["English","Malayalam"],locations:["Bengaluru","Kochi","India"],followers:265000,avgViews:98000,engagementRate:7.9,rateINR:28000,style:"15-minute recipes, regional twists"},
  {id:"c04",name:"Rohan Verma (Demo)",handle:"@rohan.builds.demo",platforms:["YouTube","LinkedIn","X"],niches:["tech","saas","startups","ai"],audience:["founders","developers","english","india","bengaluru","remote"],languages:["English"],locations:["Bengaluru","India"],followers:158000,avgViews:64000,engagementRate:4.9,rateINR:35000,style:"Product teardowns, build-in-public"},
  {id:"c05",name:"Sana Khan (Demo)",handle:"@sana.styles.demo",platforms:["Instagram","YouTube"],niches:["fashion","beauty","skincare"],audience:["women 18-34","college","budget fashion","hindi","urdu","english","india","lucknow","delhi"],languages:["Hindi","Urdu","English"],locations:["Lucknow","Delhi","India"],followers:1240000,avgViews:410000,engagementRate:4.6,rateINR:95000,style:"GRWM, haul + honest wear-tests"},
  {id:"c06",name:"Vikram Rao (Demo)",handle:"@vikram.drives.demo",platforms:["YouTube","Instagram"],niches:["auto","ev","tech"],audience:["men 25-44","car buyers","english","telugu","india","hyderabad"],languages:["English","Telugu"],locations:["Hyderabad","India"],followers:720000,avgViews:265000,engagementRate:5.1,rateINR:80000,style:"Range tests, cost-per-km breakdowns"},
  {id:"c07",name:"Isha Patel (Demo)",handle:"@isha.learns.demo",platforms:["YouTube","Instagram"],niches:["education","careers","tech"],audience:["students","job seekers","english","gujarati","hindi","india","ahmedabad","pune"],languages:["English","Gujarati","Hindi"],locations:["Ahmedabad","Pune","India"],followers:340000,avgViews:121000,engagementRate:6.2,rateINR:32000,style:"Study systems, interview prep"},
  {id:"c08",name:"Arjun Malhotra (Demo)",handle:"@arjun.eats.demo",platforms:["Instagram","YouTube"],niches:["food","travel","lifestyle"],audience:["foodies","men 18-34","women 18-34","hindi","english","india","delhi","mumbai"],languages:["Hindi","English"],locations:["Delhi","Mumbai","India"],followers:680000,avgViews:290000,engagementRate:5.8,rateINR:60000,style:"Street-food trails, city guides"},
  {id:"c09",name:"Meera Joshi (Demo)",handle:"@meera.money.demo",platforms:["Instagram","LinkedIn","YouTube"],niches:["finance","investing","careers"],audience:["salaried","women 25-44","first-time investors","english","marathi","hindi","india","pune","mumbai"],languages:["English","Marathi","Hindi"],locations:["Pune","Mumbai","India"],followers:205000,avgViews:73000,engagementRate:6.5,rateINR:30000,style:"Plain-language money explainers"},
  {id:"c10",name:"Dev Singh (Demo)",handle:"@dev.plays.demo",platforms:["YouTube","Instagram"],niches:["gaming","tech","entertainment"],audience:["gamers","men 16-28","hindi","english","india","jaipur","delhi"],languages:["Hindi","English"],locations:["Jaipur","Delhi","India"],followers:2100000,avgViews:640000,engagementRate:7.4,rateINR:120000,style:"Live streams, gaming gear tests"},
  {id:"c11",name:"Ananya Iyer (Demo)",handle:"@ananya.glow.demo",platforms:["Instagram"],niches:["skincare","beauty","ayurveda","wellness"],audience:["women 25-44","sensitive skin","english","tamil","india","chennai","bengaluru"],languages:["English","Tamil"],locations:["Chennai","Bengaluru","India"],followers:176000,avgViews:71000,engagementRate:8.6,rateINR:22000,style:"Dermatology-aware routines, myth-busting"},
  {id:"c12",name:"Nikhil Bose (Demo)",handle:"@nikhil.codes.demo",platforms:["YouTube","X","LinkedIn"],niches:["tech","ai","saas","education"],audience:["developers","students","english","bengali","india","kolkata","remote"],languages:["English","Bengali"],locations:["Kolkata","India"],followers:98000,avgViews:39000,engagementRate:5.9,rateINR:20000,style:"Coding tutorials, AI tool reviews"},
  {id:"c13",name:"Tara Kapoor (Demo)",handle:"@tara.trails.demo",platforms:["Instagram","YouTube"],niches:["travel","lifestyle","photography"],audience:["women 18-34","solo travellers","english","hindi","india","goa","mumbai"],languages:["English","Hindi"],locations:["Goa","Mumbai","India"],followers:540000,avgViews:198000,engagementRate:5.2,rateINR:52000,style:"Slow travel, itinerary breakdowns"},
  {id:"c14",name:"Imran Sheikh (Demo)",handle:"@imran.kitchen.demo",platforms:["YouTube","Instagram"],niches:["food","cooking"],audience:["home cooks","men 25-44","hindi","urdu","india","hyderabad","lucknow"],languages:["Hindi","Urdu"],locations:["Hyderabad","Lucknow","India"],followers:890000,avgViews:355000,engagementRate:6.1,rateINR:65000,style:"Restaurant-style recipes at home"},
  {id:"c15",name:"Kavya Reddy (Demo)",handle:"@kavya.moves.demo",platforms:["Instagram","YouTube"],niches:["fitness","yoga","wellness"],audience:["women 18-44","yoga","pcos-aware fitness","english","telugu","india","hyderabad","bengaluru"],languages:["English","Telugu"],locations:["Hyderabad","Bengaluru","India"],followers:310000,avgViews:118000,engagementRate:7.1,rateINR:34000,style:"Gentle strength, habit coaching"},
  {id:"c16",name:"Aditya Kulkarni (Demo)",handle:"@aditya.ships.demo",platforms:["LinkedIn","X","YouTube"],niches:["startups","saas","ai","finance"],audience:["founders","operators","english","marathi","india","pune","mumbai"],languages:["English","Marathi"],locations:["Pune","Mumbai","India"],followers:86000,avgViews:28000,engagementRate:4.4,rateINR:26000,style:"Founder lessons, metrics teardowns"},
  {id:"c17",name:"Riya Das (Demo)",handle:"@riya.home.demo",platforms:["Instagram"],niches:["home","lifestyle","diy"],audience:["women 25-44","new homeowners","english","bengali","hindi","india","kolkata","delhi"],languages:["English","Bengali","Hindi"],locations:["Kolkata","Delhi","India"],followers:228000,avgViews:84000,engagementRate:6.9,rateINR:24000,style:"Small-space makeovers, budget finds"},
  {id:"c18",name:"Farhan Ali (Demo)",handle:"@farhan.frames.demo",platforms:["Instagram","YouTube"],niches:["photography","tech","travel"],audience:["creators","photographers","english","hindi","india","mumbai","delhi"],languages:["English","Hindi"],locations:["Mumbai","Delhi","India"],followers:415000,avgViews:142000,engagementRate:5.6,rateINR:42000,style:"Camera tests, colour-grading tutorials"}
];

const RELATED_NICHES = {
  skincare:["beauty","wellness","ayurveda"], beauty:["skincare","fashion","wellness"],
  fitness:["wellness","nutrition","yoga"], food:["cooking","lifestyle"],
  tech:["ai","saas","gaming","education"], ai:["tech","saas","startups"],
  saas:["tech","startups","ai"], finance:["investing","careers","startups"],
  travel:["lifestyle","photography","food"], fashion:["beauty","lifestyle"],
  education:["careers","tech"], wellness:["fitness","skincare","yoga","nutrition"]
};

const DEFAULT_BRIEF = {
  brand:"GlowKart (Demo Brand)", product:"Vitamin C serum for beginners",
  goal:"Drive first purchases and collect honest routine reviews",
  budgetINR:250000, platforms:["Instagram","YouTube"], niche:"skincare",
  audience:"Women 18-34, urban, skincare beginners, sensitive skin",
  locationLanguage:"India — Hindi and English", timeline:"Launch in 3 weeks, content live over 10 days",
  briefText:"We are launching a beginner-friendly Vitamin C serum in India. We want trusted skincare and beauty creators who can show a simple morning routine, explain how to layer the serum without irritation, and give an honest 14-day first-impression review. Hindi and English content both work. Avoid exaggerated before/after claims. Budget is ₹2,50,000 total for creator fees. Instagram Reels first, YouTube Shorts or a short review as a bonus."
};

const SAMPLE_PRESETS = {
  skincare: DEFAULT_BRIEF,
  fitness: {
    brand:"PulseFit (Demo Brand)", product:"Home-workout app with Hindi coaching",
    goal:"App installs and 7-day free-trial starts from fitness creators",
    budgetINR:300000, platforms:["Instagram","YouTube"], niche:"fitness",
    audience:"Men and women 18-34, gym beginners, Hindi and English, India metros",
    locationLanguage:"India — Hindi and English", timeline:"Launch in 2 weeks, content live over 7 days",
    briefText:"We are launching PulseFit, a home-workout app with Hindi voice coaching and no-equipment plans. We want fitness and wellness creators who can show a real 7-day morning routine, be honest about soreness and consistency, and drive trial sign-ups with a trackable link. No fake transformation claims, no before/after photos. Budget is ₹3,00,000 total for creator fees. Instagram Reels and YouTube Shorts first."
  },
  food: {
    brand:"MasalaKart (Demo Brand)", product:"Ready-to-cook regional spice kits",
    goal:"First orders and recipe content that families actually cook from",
    budgetINR:180000, platforms:["Instagram","YouTube"], niche:"food",
    audience:"Women 25-44, home cooks, Hindi and English, India",
    locationLanguage:"India — Hindi and English", timeline:"Launch in 4 weeks, content live over 14 days",
    briefText:"MasalaKart sells ready-to-cook regional spice kits for busy home cooks. We want food and cooking creators who can cook one full family meal with a kit in under 20 minutes, show the real taste reaction at the table, and share an honest verdict on spice level. Regional recipes welcome. No scripted praise. Budget is ₹1,80,000 total for creator fees. Instagram Reels first, YouTube recipe videos as a bonus."
  }
};

function norm(s){return String(s||"").toLowerCase().trim();}
function tokens(s){return norm(s).split(/[^a-z0-9]+/).filter(t=>t.length>2);}
function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
function round1(v){return Math.round(v*10)/10;}

function scoreCreator(brief, creator){
  const niche = norm(brief.niche);
  const briefWords = new Set(tokens([brief.briefText,brief.product,brief.goal,brief.niche].join(" ")));
  let nicheScore = 0; const why = [];
  if(creator.niches.map(norm).includes(niche)){ nicheScore = 30; why.push(`Exact niche match: ${brief.niche}`); }
  else {
    const related = RELATED_NICHES[niche] || [];
    const hit = creator.niches.find(n=>related.includes(norm(n)));
    if(hit){ nicheScore = 19; why.push(`Adjacent niche: ${hit} sits next to ${brief.niche}`); }
    else if(creator.niches.some(n=>briefWords.has(norm(n)))){ nicheScore = 12; why.push("Niche mentioned in the brief text"); }
    else why.push(`Niche gap: creator focuses on ${creator.niches.join(", ")}`);
  }
  // Audience: overlap of creator audience tags with brief audience + location/language
  const briefAudienceText = norm([brief.audience,brief.locationLanguage].join(" "));
  const audienceHits = creator.audience.filter(tag=>{
    const t = norm(tag);
    return briefAudienceText.includes(t) || tokens(t).some(w=>briefAudienceText.includes(w));
  });
  const audienceScore = clamp(audienceHits.length * 4, 0, 20);
  if(audienceHits.length) why.push(`Audience overlap: ${audienceHits.slice(0,3).join(", ")}`);
  else why.push("Limited audience overlap with the brief");
  // Engagement quality: rate + view-through ratio
  const viewRatio = creator.followers ? creator.avgViews/creator.followers : 0;
  const engagementScore = clamp((creator.engagementRate/9)*13 + clamp(viewRatio,0,0.6)/0.6*7, 0, 20);
  why.push(`${creator.engagementRate}% demo engagement, ${Math.round(viewRatio*100)}% avg views vs followers`);
  // Platform fit
  const wanted = (brief.platforms||[]).map(norm);
  const platformHits = creator.platforms.filter(p=>wanted.includes(norm(p)));
  const platformScore = wanted.length ? (platformHits.length/wanted.length)*15 : 8;
  if(platformHits.length) why.push(`Active on ${platformHits.join(" + ")}`);
  else why.push(`Not on requested platforms (${creator.platforms.join(", ")})`);
  // Budget fit: ideal per-creator fee assumes ~6 creators
  const budget = Number(brief.budgetINR)||0;
  const ideal = budget>0 ? budget/6 : creator.rateINR;
  let budgetScore;
  if(creator.rateINR <= ideal) budgetScore = 15;
  else if(creator.rateINR <= ideal*1.8) budgetScore = 11;
  else if(creator.rateINR <= ideal*3) budgetScore = 7;
  else if(creator.rateINR <= budget) budgetScore = 4;
  else budgetScore = 1;
  why.push(creator.rateINR<=ideal ? "Fee fits a 6-creator split of the budget" : "Fee is above the 6-creator split — fewer, bigger creators");
  const breakdown = {
    niche: round1(nicheScore), audience: round1(audienceScore),
    engagement: round1(engagementScore), platform: round1(platformScore), budget: round1(budgetScore)
  };
  const total = round1(Object.values(breakdown).reduce((a,b)=>a+b,0));
  return {creator, total, breakdown, why};
}

function rankCreators(brief, creators){
  return (creators||CREATORS).map(c=>scoreCreator(brief,c))
    .sort((a,b)=> b.total-a.total || b.creator.engagementRate-a.creator.engagementRate || a.creator.rateINR-b.creator.rateINR);
}

function allocateBudget(ranked, budgetINR, maxCreators){
  const budget = Number(budgetINR)||0; const cap = maxCreators||6;
  const selected = []; let spent = 0;
  for(const item of ranked){
    if(selected.length>=cap) break;
    if(item.total < 35) continue;
    if(spent + item.creator.rateINR <= budget){ selected.push(item); spent += item.creator.rateINR; }
  }
  // If nothing fits (tiny budget), surface the single best affordable-or-closest option flagged over budget
  const reach = selected.reduce((a,i)=>a+i.creator.avgViews,0);
  return {
    selected, spent, remaining: budget-spent,
    reachLow: Math.round(reach*0.7), reachHigh: Math.round(reach*1.3),
    avgScore: selected.length ? round1(selected.reduce((a,i)=>a+i.total,0)/selected.length) : 0
  };
}

function buildOutreach(brief, item){
  const c = item.creator;
  const first = c.name.replace(" (Demo)","").split(" ")[0];
  return `Hi ${first},

I'm reaching out from ${brief.brand||"our team"} about a paid collaboration for ${brief.product||"our upcoming launch"}.

Why you: your ${c.style.toLowerCase()} style and your ${c.niches.join("/")} audience are a strong fit for our goal — ${(brief.goal||"an honest, useful creator review").toLowerCase()}.

What we have in mind:
• 1 ${c.platforms[0]} post/reel showing the product in a real routine, in your own voice
• Honest first impressions — no scripted claims, no exaggerated before/after
• Timeline: ${brief.timeline||"flexible, to discuss together"}
• Indicative fee for this brief: ₹${c.rateINR.toLocaleString("en-IN")} (demo rate — happy to discuss scope)

If you're open to it, I'll share the full brief, product details and usage terms. Would a short call this week work?

Thanks,
Team ${brief.brand||""}`.trim();
}

function toCSV(rows){
  const esc = v => `"${String(v??"").replace(/"/g,'""')}"`;
  const head = ["rank","creator_demo","handle","platforms","niches","followers_demo","avg_views_demo","engagement_rate_demo_pct","rate_inr_demo","match_score","niche","audience","engagement","platform","budget","selected_in_plan","why"];
  const lines = rows.map((r,i)=>[i+1,r.creator.name,r.creator.handle,r.creator.platforms.join("; "),r.creator.niches.join("; "),
    r.creator.followers,r.creator.avgViews,r.creator.engagementRate,r.creator.rateINR,r.total,
    r.breakdown.niche,r.breakdown.audience,r.breakdown.engagement,r.breakdown.platform,r.breakdown.budget,
    r.selected?"yes":"no",r.why.join(" | ")].map(esc).join(","));
  return [head.map(esc).join(","),...lines].join("\n");
}

function buildDecisionSummary(brief, ranked, plan){
  const top = ranked && ranked[0];
  const decisions = [], actions = [], risks = [];
  if(top){
    decisions.push(`Top pick: ${top.creator.name} at ${top.total}/100 — ${top.why[0]||"best overall fit"}.`);
  }
  if(plan && plan.selected.length){
    decisions.push(`Budget plan: ${plan.selected.length} creator${plan.selected.length===1?"":"s"} for ₹${plan.spent.toLocaleString("en-IN")} of ₹${Number(brief.budgetINR||0).toLocaleString("en-IN")}${plan.remaining>0?`, leaving ₹${plan.remaining.toLocaleString("en-IN")} unspent for boosts or one more creator`:" — full budget allocated, nothing overspent"}.`);
    decisions.push(`Expected reach: ${plan.reachLow.toLocaleString("en-IN")}–${plan.reachHigh.toLocaleString("en-IN")} views (estimate range from demo average views, ±30%).`);
    decisions.push(`Average match quality in plan: ${plan.avgScore}/100 across niche, audience, engagement, platform and budget signals.`);
  } else {
    decisions.push("No creator fits this budget yet — raise the total budget or widen the niche before deciding.");
  }
  if(plan && plan.selected.length){
    actions.push(`Send outreach drafts to the ${plan.selected.length} planned creators first, starting with ${plan.selected[0].creator.name}.`);
  }
  actions.push("Verify each real creator's live metrics, rate card, usage rights and exclusivity before contracting — demo numbers here are fictional.");
  actions.push(`Lock content dates against the timeline (${brief.timeline||"to confirm"}) and agree deliverables, revisions and payment terms in writing.`);
  actions.push("Export the shortlist (CSV/JSON) for the brand team; demo-data labelling travels inside the files.");
  risks.push("Demo data: every creator, follower count and fee in this build is fictional — do not contract or quote from these numbers.");
  risks.push("Compliance: paid posts need clear disclosure (#ad / paid-partnership tag) and honest, unscripted claims — no exaggerated before/after or guaranteed results.");
  if(top && top.breakdown.niche < 30) risks.push(`Niche risk: even the top pick is not an exact ${brief.niche} match (${top.breakdown.niche}/30) — widen the niche or accept adjacent creators.`);
  if(plan && plan.selected.length===1) risks.push("Concentration risk: the plan depends on a single creator — consider splitting budget across two or three smaller creators.");
  if(plan && brief.budgetINR>0 && plan.remaining > brief.budgetINR*0.35) risks.push("Budget risk: over a third of the budget is unallocated — add creators or reserve it deliberately for whitelisting/boosts.");
  const platformsUsed = new Set((plan?plan.selected:[]).flatMap(i=>i.creator.platforms));
  if(plan && plan.selected.length>1 && platformsUsed.size===1) risks.push(`Platform risk: the whole plan sits on ${[...platformsUsed][0]} — one algorithm change hits every post.`);
  return {decisions, actions, risks};
}

const SHORTLIST_LIMIT = 8;
const PLAN_MAX_CREATORS = 6;

function buildShortlistPlan(brief, creators, shortlistLimit, maxCreators){
  const ranked = rankCreators(brief, creators);
  const shortlist = ranked.slice(0, shortlistLimit || SHORTLIST_LIMIT);
  const plan = allocateBudget(shortlist, brief.budgetINR, maxCreators || PLAN_MAX_CREATORS);
  const selectedIds = new Set(plan.selected.map(i=>i.creator.id));
  const shortlistWithSelection = shortlist.map(r=>({...r, selected: selectedIds.has(r.creator.id)}));
  const rankedWithSelection = ranked.map(r=>({...r, selected: selectedIds.has(r.creator.id)}));
  const decision = buildDecisionSummary(brief, rankedWithSelection, plan);
  return {ranked: rankedWithSelection, shortlist: shortlistWithSelection, plan, decision};
}

function buildExportPayload(state){
  const {brief, shortlist, plan, decision, ms} = state;
  return {
    generatedAt: new Date().toISOString(),
    demoData: true,
    note: "All creators and metrics are fictional demo data.",
    brief,
    matchMs: Math.round((ms||0)*100)/100,
    plan: {
      creatorCount: plan.selected.length,
      spentINR: plan.spent,
      remainingINR: plan.remaining,
      reachEstimateViews: [plan.reachLow, plan.reachHigh],
      avgMatchScore: plan.avgScore
    },
    decisionSummary: decision || buildDecisionSummary(brief, state.ranked || shortlist, plan),
    shortlist: shortlist.map((r,i)=>({
      rank: i+1,
      creator: r.creator,
      matchScore: r.total,
      breakdown: r.breakdown,
      why: r.why,
      selectedInPlan: !!r.selected,
      outreachDraft: buildOutreach(brief, r)
    }))
  };
}

if(typeof module!=="undefined" && module.exports){
  module.exports = {CREATORS, DEFAULT_BRIEF, SAMPLE_PRESETS, SHORTLIST_LIMIT, PLAN_MAX_CREATORS, scoreCreator, rankCreators, allocateBudget, buildShortlistPlan, buildOutreach, buildDecisionSummary, buildExportPayload, toCSV};
}

/* ---------------- Browser UI ---------------- */
if(typeof document!=="undefined"){
  const $ = id => document.getElementById(id);
  const fmtINR = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const esc = v => String(v??"").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const fmtNum = n => n>=100000 ? (n/100000).toFixed(1).replace(/\.0$/,"")+"L" : n>=1000 ? (n/1000).toFixed(1).replace(/\.0$/,"")+"K" : String(n);
  let current = null; // {brief, ranked, plan, ms, aiNote}
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ICON = {
    bolt:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" fill="currentColor"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spark:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" fill="currentColor"/><path d="M19 15.5l.9 2.6 2.6.9-2.6.9L19 22.5l-.9-2.6-2.6-.9 2.6-.9L19 15.5Z" fill="currentColor"/></svg>'
  };
  let activeRunId = 0;
  function countUp(el, target, format, dur){
    if(!el) return;
    if(el._countRaf){ cancelAnimationFrame(el._countRaf); el._countRaf=0; }
    const token=(el._countToken||0)+1;
    el._countToken=token;
    const endVal=Number(target)||0;
    if(reducedMotion() || !(endVal>0)){ el.textContent=format(endVal); return; }
    const t0=performance.now(), D=dur||600;
    function frame(now){
      if(el._countToken!==token) return;
      const k=Math.max(0,Math.min(1,(now-t0)/D)), e=1-Math.pow(1-k,3);
      el.textContent=format(k>=1 ? endVal : endVal*e);
      if(k<1) el._countRaf=requestAnimationFrame(frame);
      else el._countRaf=0;
    }
    el._countRaf=requestAnimationFrame(frame);
  }

  function readBrief(){
    return {
      brand:$("brand").value.trim(), product:$("product").value.trim(), goal:$("goal").value.trim(),
      budgetINR:Number($("budget").value)||0,
      platforms:[...document.querySelectorAll('input[name="platform"]:checked')].map(i=>i.value),
      niche:$("niche").value, audience:$("audience").value.trim(),
      locationLanguage:$("locationLanguage").value.trim(), timeline:$("timeline").value.trim(),
      briefText:$("briefText").value.trim()
    };
  }
  function writeBrief(b){
    $("brand").value=b.brand||""; $("product").value=b.product||""; $("goal").value=b.goal||"";
    $("budget").value=b.budgetINR||""; $("niche").value=b.niche||"skincare";
    $("audience").value=b.audience||""; $("locationLanguage").value=b.locationLanguage||"";
    $("timeline").value=b.timeline||""; $("briefText").value=b.briefText||"";
    document.querySelectorAll('input[name="platform"]').forEach(i=>{ i.checked=(b.platforms||[]).includes(i.value); });
  }
  function toast(msg){
    const t=$("toast");
    t.textContent=msg;
    t.classList.remove("show");
    void t.offsetWidth;
    t.classList.add("show");
    clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),3200);
  }
  const sleep = ms => new Promise(r=>setTimeout(r,ms));

  async function runPipeline(brief, runId){
    const steps=[...document.querySelectorAll(".step")];
    steps.forEach(s=>s.classList.remove("active","done"));
    const pipe=$("pipeline"); if(pipe) pipe.style.setProperty("--progress","0");
    const t0=performance.now();
    const {ranked, shortlist, plan, decision}=buildShortlistPlan(brief);
    const ms=performance.now()-t0;
    let doneCount=0;
    for(const s of steps){
      if(runId!==activeRunId) return null;
      s.classList.add("active");
      await sleep(reducedMotion()?30:260);
      if(runId!==activeRunId) return null;
      s.classList.remove("active"); s.classList.add("done");
      doneCount++; if(pipe) pipe.style.setProperty("--progress",String(doneCount/steps.length));
    }
    return {ranked, shortlist, plan, decision, ms};
  }

  function bar(label, value, max){
    const pct=clamp(value/max*100,0,100);
    return `<div class="bar-row"><span>${esc(label)}</span><div class="bar" role="img" aria-label="${label} ${value} of ${max}"><i data-w="${pct}"></i></div><b>${value}/${max}</b></div>`;
  }

  function render(){
    if(!current) return;
    const {brief, ranked, shortlist, plan, decision, ms} = current;
    const msText = ms<1 ? ms.toFixed(2)+" ms" : ms.toFixed(1)+" ms";
    countUp($("matchMs"), ms, v=> (ms<1 ? v.toFixed(2) : v.toFixed(1))+" ms", 700);
    countUp($("statCreators"), plan.selected.length, v=>{ const n=Math.round(v); return n+(n===1?" creator":" creators"); });
    countUp($("statSpend"), plan.spent, v=>fmtINR(v)+" of "+fmtINR(brief.budgetINR));
    countUp($("statReach"), plan.reachHigh, v=>fmtNum(Math.round(plan.reachLow*(plan.reachHigh?v/plan.reachHigh:1)))+"–"+fmtNum(Math.round(v))+" views (est.)");
    countUp($("statScore"), plan.avgScore, v=>round1(v)+" / 100 avg match");
    $("resultsTitle").textContent = `Shortlist for ${brief.brand||"your brief"}`;
    $("resultsSub").textContent = `${ranked.length} demo creators scored locally in ${msText}. Top ${shortlist.length} shown; plan picks the best fit within budget. All creator data is fictional demo data.`;
    $("exportCsv").disabled=false; $("exportJson").disabled=false;
    $("speedLocal").textContent = msText;
    $("speedCount").textContent = ranked.length + " creators";
    const fillList = (id, items) => { $(id).innerHTML = items.map(x=>`<li><span>${esc(x)}</span></li>`).join(""); };
    fillList("decisionList", decision.decisions);
    fillList("actionList", decision.actions);
    fillList("riskList", decision.risks);
    const top=shortlist;
    const emptyNote = plan.selected.length ? "" : '<div class="empty-plan"><em>No creator fits this budget yet.</em><p>Raise the total budget or widen the niche — the ranked list below still shows the closest fits.</p></div>';
    $("cards").innerHTML = emptyNote + top.map((r,i)=>{
      const c=r.creator; const initials=c.name.replace(" (Demo)","").split(" ").map(w=>w[0]).slice(0,2).join("");
      return `<article class="creator spot ${i===0?"featured":""} ${r.selected?"selected":""}" data-i="${i}">${i===0?'<span class="corner" aria-hidden="true"></span>':""}
        <div class="rank-numeral" aria-hidden="true">${String(i+1).padStart(2,"0")}</div>
        <div class="creator-head">
          <div class="avatar" aria-hidden="true">${esc(initials)}</div>
          <div class="creator-id"><h3><span class="rank">#${i+1}</span>${esc(c.name)}</h3><p>${esc(c.handle)} · ${esc(c.platforms.join(" · "))}</p></div>
          <div class="score-ring" role="img" aria-label="Match score ${r.total} of 100">
            <svg viewBox="0 0 66 66" aria-hidden="true"><circle class="track" cx="33" cy="33" r="26"/><circle class="arc" data-score="${r.total}" cx="33" cy="33" r="26"/><circle class="arc-dot" cx="59" cy="33" r="2.6" data-rot="${(r.total*3.6).toFixed(1)}deg"/></svg>
            <div class="score-num"><strong data-count="${r.total}">0</strong><span>match</span></div>
          </div>
        </div>
        <div class="chips">${c.niches.map(n=>`<span>${esc(n)}</span>`).join("")}<span class="demo-chip">demo data</span>${r.selected?'<span class="plan-chip">'+ICON.check+'in budget plan</span>':""}</div>
        <p class="style">${esc(c.style)} · ${esc(c.languages.join("/"))} · ${esc(c.locations.join(", "))}</p>
        <div class="metrics">
          <div><b>${fmtNum(c.followers)}</b><span>followers*</span></div>
          <div><b>${fmtNum(c.avgViews)}</b><span>avg views*</span></div>
          <div><b>${c.engagementRate}%</b><span>engagement*</span></div>
          <div><b>${fmtINR(c.rateINR)}</b><span>indicative fee*</span></div>
        </div>
        <div class="bars">
          ${bar("Niche fit",r.breakdown.niche,30)}${bar("Audience",r.breakdown.audience,20)}
          ${bar("Engagement",r.breakdown.engagement,20)}${bar("Platform",r.breakdown.platform,15)}${bar("Budget fit",r.breakdown.budget,15)}
        </div>
        <ul class="why">${r.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
        <div class="creator-actions">
          <button type="button" class="btn small outline" data-outreach="${esc(c.id)}" data-cursor="Draft">${ICON.mail}<span>Outreach draft</span></button>
          <button type="button" class="btn small outline" data-copy="${esc(c.id)}" data-cursor="Copy">${ICON.copy}<span>Copy draft</span></button>
        </div>
        <div class="outreach" id="outreach-${esc(c.id)}" hidden><div>
          <label for="draft-${esc(c.id)}">Outreach draft for ${esc(c.name)} — edit before sending</label>
          <textarea id="draft-${esc(c.id)}" rows="11">${esc(buildOutreach(brief,r))}</textarea>
        </div></div>
      </article>`;
    }).join("");
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      $("cards").querySelectorAll(".creator").forEach(c=>c.style.setProperty("--i",c.dataset.i));
      $("cards").querySelectorAll(".arc-dot").forEach(d=>d.style.setProperty("--rot",d.dataset.rot));
      $("cards").querySelectorAll(".arc").forEach(a=>{ a.style.strokeDashoffset=String(163.4*(1-Number(a.dataset.score)/100)); });
      $("cards").querySelectorAll(".bar i").forEach(b=>{ b.style.width=b.dataset.w+"%"; });
      $("cards").querySelectorAll("[data-count]").forEach(el=>countUp(el,Number(el.dataset.count),v=>String(Math.round(v)),1000));
    }));
    bindSpotlight($("cards")); rollify($("cards"));
    $("cards").querySelectorAll("[data-outreach]").forEach(btn=>btn.addEventListener("click",()=>{
      const box=$("outreach-"+btn.dataset.outreach);
      const opening=box.hidden;
      btn.setAttribute("aria-expanded",String(opening));
      if(opening){ box.hidden=false; requestAnimationFrame(()=>requestAnimationFrame(()=>box.classList.add("open")));
        setTimeout(()=>box.querySelector("textarea").focus(),reducedMotion()?0:420); }
      else { box.classList.remove("open"); setTimeout(()=>{ box.hidden=true; },reducedMotion()?0:600); }
    }));
    $("cards").querySelectorAll("[data-copy]").forEach(btn=>btn.addEventListener("click",async()=>{
      const ta=$("draft-"+btn.dataset.copy);
      try{ await navigator.clipboard.writeText(ta.value); }
      catch(e){ const box=ta.closest(".outreach"); box.hidden=false; box.classList.add("open"); ta.select(); document.execCommand("copy"); }
      toast("Outreach draft copied");
      const orig=btn.innerHTML; btn.classList.add("copied"); btn.innerHTML=ICON.check+"<span>Copied</span>";
      setTimeout(()=>{ btn.classList.remove("copied"); btn.innerHTML=orig; rollify(btn); },1700);
    }));
  }

  async function generate(useAI, opts){
    const brief=readBrief();
    if(!brief.briefText && !brief.product){ toast("Add a brief or product first"); $("briefText").focus(); return; }
    if(!brief.platforms.length){ toast("Pick at least one platform"); return; }
    if(!(brief.budgetINR>0)){ toast("Add a total creator budget in ₹"); $("budget").focus(); return; }
    const runId=++activeRunId;
    const btn=$("generate"); btn.disabled=true; btn.classList.add("loading");
    btn.innerHTML='<svg class="loop-spin" viewBox="0 0 48 28" fill="none" aria-hidden="true"><path d="M24 14c-4-7-15-7-15 0s11 7 15 0c4-7 15-7 15 0s-11 7-15 0" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg><span>Matching…</span>';
    try{
      const result=await runPipeline(brief, runId);
      if(!result || runId!==activeRunId) return;
      const {ranked,shortlist,plan,decision,ms}=result;
      current={brief,ranked,shortlist,plan,decision,ms,aiNote:""};
      render();
      $("aiNote").hidden=true;
      $("speedNexus").textContent="not run";
      $("speedNexusNote").textContent="demo / local mode — no AI latency claimed";
      if(useAI) await enhanceWithFireworks(brief, ranked);
      if(runId!==activeRunId) return;
      if(!(opts && opts.silentToast)){
        toast("Shortlist ready — scored in "+(current.ms<1?current.ms.toFixed(2):current.ms.toFixed(1))+" ms");
      }
      const mm=$("matchMs"); mm.classList.remove("pulse"); void mm.offsetWidth; mm.classList.add("pulse");
      if(opts && opts.burst) goldBurst($("results"));
      btn.classList.remove("loading"); btn.classList.add("success"); btn.innerHTML=ICON.check+"<span>Shortlist ready</span>";
      await sleep(reducedMotion()?0:850);
      if(runId!==activeRunId) return;
      btn.classList.remove("success");
      if(!(opts && opts.noScroll)) $("results").scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"});
    } finally {
      if(runId===activeRunId){
        btn.disabled=false; btn.classList.remove("loading","success");
        btn.innerHTML=ICON.bolt+"<span>Generate shortlist</span>"; rollify(btn);
      }
    }
  }

  async function enhanceWithFireworks(brief, ranked){
    const key=localStorage.getItem("briefloop_fw_key")||"";
    const model=localStorage.getItem("briefloop_fw_model")||"auto";
    const note=$("aiNote"); note.hidden=false;
    if(!key){ note.textContent="Fireworks AI: no API key saved — local deterministic engine used (fully functional offline). Add your own key in Settings to enable open-weights enrichment.";
      $("speedNexus").textContent="not run";
      $("speedNexusNote").textContent="no API key saved — no AI latency claimed"; return; }
    note.textContent="Fireworks AI: enriching brief analysis with "+model+" …";
    $("speedNexus").textContent="running…";
    $("speedNexusNote").textContent="Nexus Auto enrichment in flight ("+model+", max effort)";
    const t0=performance.now();
    try{
      const res=await fetch("https://api.fireworks.ai/inference/v1/chat/completions",{
        method:"POST",
        headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
        body:JSON.stringify({model,temperature:0.4,max_tokens:6000,...(model==="auto"?{reasoning_effort:"max"}:{}),messages:[
          {role:"system",content:"You are BriefLoop's campaign strategist. Be concise and practical. Never invent creator statistics."},
          {role:"user",content:`Brand: ${brief.brand}\nProduct: ${brief.product}\nGoal: ${brief.goal}\nBudget INR: ${brief.budgetINR}\nPlatforms: ${brief.platforms.join(", ")}\nNiche: ${brief.niche}\nAudience: ${brief.audience}\nLocation/language: ${brief.locationLanguage}\nTimeline: ${brief.timeline}\nBrief: ${brief.briefText}\nTop demo shortlist: ${ranked.slice(0,5).map(r=>r.creator.name+" ("+r.total+")").join(", ")}\nGive: 1) sharper positioning angle, 2) content hooks per platform, 3) risks/compliance watch-outs. Under 220 words.`}
        ]})
      });
      if(!res.ok) throw new Error("HTTP "+res.status);
      const data=await res.json();
      const text=data.choices?.[0]?.message?.content?.trim();
      if(!text) throw new Error("Empty response");
      const secs=((performance.now()-t0)/1000).toFixed(2);
      $("speedNexus").textContent=secs+" s";
      $("speedNexusNote").textContent="measured this run — Nexus Auto ("+model+"), max reasoning effort";
      note.innerHTML=`<strong>Fireworks AI enrichment</strong> <span>(${esc(model)}, ${secs}s measured)</span><p></p>`;
      note.querySelector("p").textContent=text;
    }catch(err){
      $("speedNexus").textContent="failed";
      $("speedNexusNote").textContent="enrichment attempt failed — no AI latency claimed";
      note.textContent=`Fireworks AI unavailable (${err.message}) — local engine results above remain valid. Check your key/model in Settings.`;
    }
  }

  function download(name, content, type){
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([content],{type}));
    a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  }

  function bindSpotlight(root){
    if(!window.matchMedia("(pointer:fine)").matches) return;
    (root||document).querySelectorAll(".spot").forEach(el=>{
      if(el._spot) return; el._spot=true;
      el.addEventListener("pointermove",e=>{
        const r=el.getBoundingClientRect();
        el.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
        el.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
      });
    });
  }
  function initFX(){
    bindSpotlight(document);
    const revealEls=document.querySelectorAll(".reveal");
    if("IntersectionObserver" in window && !reducedMotion()){
      const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }),{threshold:0,rootMargin:"0px 0px -4% 0px"});
      revealEls.forEach(el=>io.observe(el));
      setTimeout(()=>revealEls.forEach(el=>el.classList.add("in")),4000);
    } else revealEls.forEach(el=>el.classList.add("in"));
    const pre=$("preloader");
    if(pre){ if(reducedMotion()) pre.remove();
      else { setTimeout(()=>pre.classList.add("done"),850); setTimeout(()=>pre.remove(),1750);
             pre.addEventListener("click",()=>pre.classList.add("done")); } }
    if(!window.matchMedia("(pointer:fine)").matches || reducedMotion()) return;
    document.querySelectorAll(".magnetic").forEach(el=>{
      el.addEventListener("pointermove",e=>{
        const r=el.getBoundingClientRect();
        const x=(e.clientX-r.left-r.width/2)/r.width, y=(e.clientY-r.top-r.height/2)/r.height;
        el.style.transform=`translate(${x*10}px,${y*7}px)`;
      });
      el.addEventListener("pointerleave",()=>{ el.style.transform=""; });
    });
    const dot=$("cursorDot"), ring=$("cursorRing"), label=$("cursorLabel");
    if(!dot||!ring) return;
    document.body.classList.add("has-cursor");
    let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
    addEventListener("pointermove",e=>{
      mx=e.clientX; my=e.clientY;
      dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`;
      const textEl=e.target.closest("input,textarea,select");
      document.body.classList.toggle("cursor-text",!!textEl);
      const labelled=e.target.closest("[data-cursor]");
      const interactive=e.target.closest("a,button,label,.chip-check,.creator,.stat");
      if(labelled && !textEl){ label.textContent=labelled.dataset.cursor; ring.classList.add("labelled"); ring.classList.remove("grow"); }
      else { ring.classList.remove("labelled"); ring.classList.toggle("grow",!!interactive && !textEl); }
    },{passive:true});
    const orbit=$("orbitWrap");
    if(orbit){ let tx=0,ty=0,cx=0,cy=0;
      addEventListener("pointermove",e=>{ tx=(e.clientX/innerWidth-.5)*16; ty=(e.clientY/innerHeight-.5)*12; },{passive:true});
      (function orbitLoop(){ cx+=(tx-cx)*.045; cy+=(ty-cy)*.045;
        orbit.style.transform=`translate(${cx}px,${cy}px)`; requestAnimationFrame(orbitLoop); })(); }
    (function loop(){
      rx+=(mx-rx)*.16; ry+=(my-ry)*.16;
      ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
  }

  
  /* ---------------- V4 polish ---------------- */
  function getBtnLabel(btn){
    if(!btn) return "";
    if(btn.dataset.label) return btn.dataset.label;
    const first=btn.querySelector(".roll span, .btn-label");
    return (first ? first.textContent : btn.textContent || "").trim();
  }
  function rollify(scope){
    const root = scope || document;
    const btns = root.classList && root.classList.contains("btn") ? [root] : [...root.querySelectorAll(".btn")];
    btns.forEach(btn=>{
      if(btn.classList.contains("preset-btn")){
        const s=[...btn.children].find(el=>el.tagName==="SPAN");
        if(s && !btn.dataset.label) btn.dataset.label=s.textContent.trim();
        return;
      }
      if(btn.querySelector(".btn-label")) return;
      const span=[...btn.children].find(el=>el.tagName==="SPAN");
      if(!span) return;
      const text=span.textContent.trim();
      btn.dataset.label=text;
      span.className="btn-label";
      span.innerHTML="";
      const roll=document.createElement("span"); roll.className="roll";
      const a=document.createElement("span"); a.textContent=text;
      const b=document.createElement("span"); b.textContent=text; b.setAttribute("aria-hidden","true");
      roll.append(a,b); span.appendChild(roll);
    });
  }
  function goldBurst(host){
    if(!host || reducedMotion()) return;
    host.classList.add("burst-host");
    const colors=["#e6d5b3","#c9a96e","#0e4d39","#f0eee9"];
    for(let i=0;i<36;i++){
      const s=document.createElement("span"); s.className="burst-p";
      s.style.background=colors[i%colors.length];
      s.style.left=(12+Math.random()*30)+"%"; s.style.top="86px";
      const size=3+Math.random()*5; s.style.width=size+"px"; s.style.height=size+"px";
      host.appendChild(s);
      const ang=Math.random()*Math.PI*2, dist=60+Math.random()*190;
      s.animate([
        {transform:"translate(0,0) scale(1)",opacity:1},
        {transform:`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist-70}px) scale(.2)`,opacity:0}
      ],{duration:850+Math.random()*650,easing:"cubic-bezier(.22,1,.36,1)"}).onfinish=()=>s.remove();
    }
  }
  function initV4(){
    rollify(document);
    // gold ripple on primary/outline buttons
    document.addEventListener("pointerdown",e=>{
      const btn=e.target.closest(".btn"); if(!btn || btn.disabled || reducedMotion()) return;
      const r=btn.getBoundingClientRect(), rip=document.createElement("span");
      rip.className="ripple"; const d=Math.max(r.width,r.height)*2.1;
      rip.style.width=rip.style.height=d+"px";
      rip.style.left=(e.clientX-r.left)+"px"; rip.style.top=(e.clientY-r.top)+"px";
      btn.appendChild(rip); setTimeout(()=>rip.remove(),800);
    },{passive:true});
    // settings disclosure
    const sT=$("settingsToggle"), sB=$("settingsBody");
    if(sT && sB) sT.addEventListener("click",()=>{
      const open=sB.classList.toggle("open");
      sT.setAttribute("aria-expanded",String(open));
      const lbl=sT.querySelector(".roll span, span"); if(lbl) lbl.textContent=open?"Hide settings":"Show settings";
      const dup=sT.querySelectorAll(".roll span")[1]; if(dup) dup.textContent=open?"Hide settings":"Show settings";
    });
    // scroll system: progress, back-to-top ring, bg word parallax, ticker velocity skew
    const prog=$("scrollProgress"), toTop=$("toTop"), arc=$("toTopArc"), bg=$("bgWord"), ticker=document.querySelector(".ticker");
    let lastY=scrollY, vel=0, ticking=false;
    function onScroll(){
      const max=document.documentElement.scrollHeight-innerHeight;
      const k=max>0?clamp(scrollY/max,0,1):0;
      if(prog) prog.style.width=(k*100)+"%";
      if(toTop) toTop.classList.toggle("show",scrollY>650);
      if(arc) arc.style.strokeDashoffset=String(144.5*(1-k));
      if(bg && !reducedMotion()) bg.style.transform=`translateY(${scrollY*.14}px)`;
      vel=clamp((scrollY-lastY)*.06,-7,7); lastY=scrollY;
      if(ticker && !reducedMotion()) ticker.style.transform=`skewX(${-vel}deg)`;
      ticking=false;
    }
    addEventListener("scroll",()=>{ if(!ticking){ ticking=true; requestAnimationFrame(onScroll); } },{passive:true});
    (function settle(){ vel*=.92; if(ticker && Math.abs(vel)>.02 && !reducedMotion()) ticker.style.transform=`skewX(${-vel}deg)`; requestAnimationFrame(settle); })();
    onScroll();
    if(toTop) toTop.addEventListener("click",()=>scrollTo({top:0,behavior:reducedMotion()?"auto":"smooth"}));
    // active nav
    if("IntersectionObserver" in window){
      const navIO=new IntersectionObserver(es=>es.forEach(e=>{
        if(e.isIntersecting) document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===e.target.id));
      }),{rootMargin:"-38% 0px -52% 0px"});
      ["workspace","results","loop","how","settings"].forEach(id=>{ const el=$(id); if(el) navIO.observe(el); });
      // scramble decode on mono labels, once
      if(!reducedMotion()){
        const glyphs="ABCDEFGHIJKLMNOPQRSTUVWXYZ·—/0123456789";
        const scrIO=new IntersectionObserver(es=>es.forEach(e=>{
          if(!e.isIntersecting) return; scrIO.unobserve(e.target);
          const el=e.target, final=el.textContent; el.setAttribute("aria-label",final);
          let frame=0; const total=16;
          const iv=setInterval(()=>{
            frame++;
            el.textContent=final.split("").map((ch,i)=> i<final.length*frame/total||ch===" " ? ch : glyphs[Math.floor(Math.random()*glyphs.length)]).join("");
            if(frame>=total){ el.textContent=final; clearInterval(iv); }
          },34);
        }),{threshold:.6});
        document.querySelectorAll(".index-label,.eyebrow").forEach(el=>scrIO.observe(el));
      }
    }
    // creator card 3D tilt (pointer fine only)
    const cards=$("cards");
    if(cards && window.matchMedia("(pointer:fine)").matches && !reducedMotion()){
      cards.addEventListener("pointermove",e=>{
        const card=e.target.closest(".creator"); if(!card) return;
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg) translateY(-3px)`;
        card.style.setProperty("--mx",((x+.5)*100)+"%"); card.style.setProperty("--my",((y+.5)*100)+"%");
      },{passive:true});
      cards.addEventListener("pointerout",e=>{
        const card=e.target.closest(".creator");
        if(card && !card.contains(e.relatedTarget)) card.style.transform="";
      },{passive:true});
    }
    // hero particle dust
    const cv=$("dustCanvas"), hero=$("hero");
    if(cv && hero && !reducedMotion()){
      const ctx=cv.getContext("2d");
      const DPR=Math.min(devicePixelRatio||1,1.5);
      let W=0,H=0,parts=[],running=true,px=0,py=0;
      function size(){
        const r=hero.getBoundingClientRect();
        W=r.width+160; H=r.height+80;
        cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+"px"; cv.style.height=H+"px";
        ctx.setTransform(DPR,0,0,DPR,0,0);
        const n=innerWidth<620?26:64;
        parts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:.7+Math.random()*1.9,
          vx:(Math.random()-.5)*.16,vy:-.05-Math.random()*.22,ph:Math.random()*Math.PI*2,
          c:Math.random()<.72?"201,169,110":"52,245,162",d:.4+Math.random()*.9}));
      }
      size(); addEventListener("resize",size,{passive:true});
      hero.addEventListener("pointermove",e=>{
        const r=hero.getBoundingClientRect();
        px=(e.clientX-r.left)/r.width-.5; py=(e.clientY-r.top)/r.height-.5;
      },{passive:true});
      if("IntersectionObserver" in window)
        new IntersectionObserver(es=>es.forEach(e=>{ running=e.isIntersecting; }),{threshold:0}).observe(hero);
      (function dustLoop(now){
        requestAnimationFrame(dustLoop);
        if(!running) return;
        ctx.clearRect(0,0,W,H);
        for(const p of parts){
          p.x+=p.vx; p.y+=p.vy; p.ph+=.012;
          if(p.y<-6){ p.y=H+6; p.x=Math.random()*W; }
          if(p.x<-6) p.x=W+6; if(p.x>W+6) p.x=-6;
          const a=.16+.34*Math.abs(Math.sin(p.ph));
          ctx.beginPath();
          ctx.arc(p.x+px*22*p.d,p.y+py*16*p.d,p.r,0,Math.PI*2);
          ctx.fillStyle=`rgba(${p.c},${a.toFixed(3)})`; ctx.fill();
        }
      })(0);
    }
  }

document.addEventListener("DOMContentLoaded",()=>{
    document.querySelectorAll("[data-d]").forEach(el=>el.style.setProperty("--d",el.dataset.d));
    initFX(); initV4();
    writeBrief(DEFAULT_BRIEF);
    // Restore saved brief if present
    try{ const saved=JSON.parse(localStorage.getItem("briefloop_brief")||"null"); if(saved) writeBrief(saved); }catch(e){}
    $("fwKey").value=localStorage.getItem("briefloop_fw_key")||"";
    $("fwModel").value=localStorage.getItem("briefloop_fw_model")||"auto";
    $("generate").addEventListener("click",()=>generate($("useAI").checked,{burst:true}));
    $("briefForm").addEventListener("submit",e=>{ e.preventDefault(); generate($("useAI").checked,{burst:true}); });
    $("saveBrief").addEventListener("click",()=>{ localStorage.setItem("briefloop_brief",JSON.stringify(readBrief())); toast("Brief saved in this browser"); });
    $("loadBrief").addEventListener("click",()=>{
      try{ const saved=JSON.parse(localStorage.getItem("briefloop_brief")||"null");
        if(saved){ writeBrief(saved); toast("Saved brief loaded"); } else toast("No saved brief yet"); }
      catch(e){ toast("Saved brief could not be read"); }
    });
    $("demoBrief").addEventListener("click",()=>{ writeBrief(DEFAULT_BRIEF); setActivePreset("skincare"); toast("Demo brief restored"); generate(false,{silentToast:true}); });
    function setActivePreset(name){
      document.querySelectorAll("[data-preset]").forEach(b=>b.classList.toggle("is-active", b.dataset.preset===name));
    }
    document.querySelectorAll("[data-preset]").forEach(btn=>btn.addEventListener("click",()=>{
      const preset=SAMPLE_PRESETS[btn.dataset.preset];
      if(!preset) return;
      writeBrief(preset); setActivePreset(btn.dataset.preset);
      toast("Sample brief loaded — "+getBtnLabel(btn));
      generate(false,{silentToast:true});
    }));
    $("saveSettings").addEventListener("click",()=>{
      const key=$("fwKey").value.trim(), model=$("fwModel").value.trim();
      if(key) localStorage.setItem("briefloop_fw_key",key); else localStorage.removeItem("briefloop_fw_key");
      if(model) localStorage.setItem("briefloop_fw_model",model);
      toast(key?"Fireworks settings saved locally":"Fireworks key cleared — local engine only");
    });
    $("exportCsv").addEventListener("click",()=>{
      if(!current) return;
      download("briefloop-shortlist.csv", toCSV(current.shortlist), "text/csv");
      toast("CSV exported (demo data labelled in file)");
    });
    $("exportJson").addEventListener("click",()=>{
      if(!current) return;
      const payload=buildExportPayload(current);
      download("briefloop-shortlist.json", JSON.stringify(payload,null,2), "application/json");
      toast("JSON exported (demo data labelled in file)");
    });
    generate(false,{noScroll:true}); // instant demo on load
  });
}
