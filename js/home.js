/* Home screen */
(function () {
  const { $, $$, esc, el, topbar, route, go, getAttempts, EXAM_DATE, settings, saveSettings, modal } = IELTS;
  // Speaking 8 Jan 2027 (2:40 pm), Listening/Reading/Writing 9 Jan 2027 (5 to 8 pm). Every day: 60 min Speaking, 60 min Writing, 30 min Listening or Reading (2.5 h). Leave days 28 Dec to 3 Jan carry full mocks.
  const SCHEDULE = [
    { from: "2026-12-08", to: "2026-12-14", title: "Week 1 · Opinion and discussion essays; Speaking fluency", items: ["Writing: learn the Opinion and Discuss-both-views structures; one planned essay a day, alternating with Task 1 (line, bar, pie)", "Speaking: Part 1 and Part 2 every day with Claude as examiner; record Part 2 and listen back once", "Listening/Reading: one part or passage a day from Tests 9-12 (standard)", "Checkpoint on Sunday: Writing 7.0 in every criterion on one timed essay; Speaking 7.0; Listening and Reading 32/40 on one full test each"] },
    { from: "2026-12-15", to: "2026-12-21", title: "Week 2 · Advantages, problem-solution and two-part essays; Speaking Part 3", items: ["Writing: the other three structures; one planned essay a day, alternating with Task 1 (table, process, map, mixed)", "Speaking: Part 3 focus (opinion, reason, example, other side); one full three-part mock on Wednesday and Sunday", "Listening/Reading: one part or passage a day from Tests 13-15 (harder)", "Checkpoint: Writing 7.5 on two criteria, nothing below 7.0; Speaking 7.5 on a full mock; Listening and Reading 34/40"] },
    { from: "2026-12-22", to: "2026-12-27", title: "Week 3 · Timed mixed practice on the weakest criteria", items: ["Writing: random essay type under exam timing (40 min), then rewrite the weakest paragraph with the Band 8 version; Task 1 in 20 min on alternate days", "Speaking: full mock every second day; the days between, drill the corrections from the last mock (vocabulary, grammar, pronunciation)", "Listening/Reading: Tests 16-18 (harder), one part or passage a day", "Checkpoint: every criterion 7.5 at least once this week"] },
    { from: "2026-12-28", to: "2027-01-03", title: "Week 4 · Leave week: mock days", items: ["28 Dec: full Listening and Reading tests (morning), Writing test (afternoon), Speaking mock (evening): a complete exam day", "29 Dec: review every error from the mock day; error log; rewrite both writing tasks", "30 Dec: second full exam day; 31 Dec: review day", "1-2 Jan: light: one Speaking set, one Task 2 plan (no full essay), one Listening part; 3 Jan: read your two best essays and your correction list, then rest"] },
    { from: "2027-01-04", to: "2027-01-09", title: "Final week · Taper, then the two exam days", items: ["4-5 Jan: one full exam day (L, R, W in one sitting, 5 pm start like the real thing) and one review day", "6 Jan: Speaking mocks only: two full three-part mocks with Claude, corrections between them; one Listening part", "7 Jan: light: one Speaking set, read your best essays and your corrections list, 10 words recap; sleep early", "8 Jan: Speaking 2:40 pm. Morning: one Part 1 warm-up with Claude, then stop. Afterwards: one Listening part, no marking", "9 Jan: written exam 5 to 8 pm. Morning: read the Task 1 method page and your two best essays; no new tests. Eat at 3 pm, arrive by 4 pm"] }
  ];
  // The fixed daily shape: three blocks, 2.5 hours. Content rotates so every essay type, Task 1 kind and skill comes round.
  const ESSAY_TYPES = ["opinion", "discussion", "advantages", "problem-solution", "two-part"];
  const T1_KINDS = ["line graph", "bar chart", "pie charts", "table", "process", "map", "mixed charts"];
  const T1_CAT = { "line graph": "line", "bar chart": "bar", "pie charts": "pie", table: "table", process: "process", map: "map", "mixed charts": "mixed" };
  function dayPlan(date) {
    const d0 = new Date("2026-12-08T00:00:00"); const n = Math.max(0, Math.floor((date - d0) / 86400000)); const week = Math.min(4, Math.floor(n / 7)); const dow = date.getDay(); // 0 Sunday
    const leave = date >= new Date("2026-12-28T00:00:00"); const final = date >= new Date("2027-01-06T00:00:00");
    const writingDayA = n % 2 === 0; // essay days alternate with Task 1 days
    const essayType = week === 0 ? ["opinion", "discussion"][Math.floor(n / 2) % 2] : week === 1 ? ["advantages", "problem-solution", "two-part"][Math.floor(n / 2) % 3] : ESSAY_TYPES[Math.floor(n / 2) % 5];
    const t1 = week === 0 ? ["line graph", "bar chart", "pie charts"][Math.floor(n / 2) % 3] : week === 1 ? ["table", "process", "map", "mixed charts"][Math.floor(n / 2) % 4] : T1_KINDS[Math.floor(n / 2) % 7];
    const lrMod = n % 2 === 0 ? "listening" : "reading";
    const testRange = week === 0 ? "Tests 9-12" : week === 1 ? "Tests 13-15" : "Tests 16-18";
    const md = date.toISOString().slice(0, 10);
    const FINAL = { "2027-01-06": ["Speaking · two full mocks with Claude, corrections in between", "Writing · 30 min: re-plan two old essays in 5 min each; no full essay", "Listening · one part, then stop"], "2027-01-07": ["Speaking · one set with Claude, light; then rest your voice", "Writing · read your two best essays and your corrections list", "Reading · one passage, untimed, for confidence"], "2027-01-08": ["Speaking exam at 2:40 pm · morning: one Part 1 warm-up with Claude, then stop", "Writing · nothing today", "Listening · one part in the evening, no marking"], "2027-01-09": ["Written exam 5 to 8 pm · read the Task 1 method page once in the morning", "Writing · look at your two best essays, nothing else", "Eat at 3 pm, arrive by 4 pm, phone off"] };
    if (FINAL[md]) { const [sp, wr, l] = FINAL[md]; return { week, leave, speaking: { title: sp, steps: [] }, writing: { title: wr, steps: [], essayType: null, t1: null }, lr: { module: md === "2027-01-07" ? "reading" : "listening", title: l, steps: [] } }; }
    const speaking = leave ? { title: "Speaking · full mock with Claude (14 min) + 45 min correction drill", steps: ["Open a set and start in Claude; run all three parts without stopping", "Copy the band comments into your notebook; re-answer the two weakest questions aloud", "10 min: pronunciation of the words Claude flagged"] }
      : week === 0 ? { title: "Speaking · Part 1 and Part 2 (60 min)", steps: ["15 min: Part 1 with Claude, one set, answers of 3-4 sentences", "25 min: Part 2 twice: 1 min prepare, 2 min talk, listen back, repeat with fixes", "20 min: rewrite three of your answers with better vocabulary; say them again"] }
      : week === 1 ? { title: "Speaking · Part 3 focus (60 min)", steps: [dow === 3 || dow === 0 ? "Full three-part mock with Claude (14 min), then 45 min reviewing the corrections" : "15 min: Part 1 warm-up with Claude", dow === 3 || dow === 0 ? "" : "30 min: Part 3 questions from today's set: opinion, reason, example, the other side", dow === 3 || dow === 0 ? "" : "15 min: say your three best answers again without notes"].filter(Boolean) }
      : { title: n % 2 === 0 ? "Speaking · full mock with Claude (60 min)" : "Speaking · drill yesterday's corrections (60 min)", steps: n % 2 === 0 ? ["Start a set in Claude; all three parts, no stopping, timed", "Write down every correction Claude gives", "Re-record Part 2 once more, better"] : ["20 min: vocabulary from yesterday's corrections in new sentences, aloud", "20 min: Part 3 questions from a new set", "20 min: pronunciation and linking: read a Part 2 answer slowly, then at natural speed"] };
    const writing = leave ? { title: dow === 1 || dow === 3 ? "Writing · full test (60 min): Task 1 then Task 2" : "Writing · review and rewrite (60 min)", steps: dow === 1 || dow === 3 ? ["Full timed test, marking on the page", "No notes, no structure page open: exam conditions"] : ["Rewrite the weakest paragraph using the Band 8 version", "Re-plan yesterday's essay from memory in 5 min with the planner", "Read your corrections list once"], essayType: null, t1: null }
      : writingDayA ? { title: `Writing · Task 2 ${essayType.replace("-", " and ")} essay (60 min)`, steps: ["10 min: plan it with the Structures planner (paraphrase, two ideas, examples)", "30 min: write it on the page under the clock", "20 min: read the marking, rewrite the weakest paragraph"], essayType, t1: null }
      : { title: `Writing · Task 1 ${t1} (60 min)`, steps: ["15 min: one workbook practice: the guided steps, then the model answer", "20 min: Task 1 under the clock (overview paragraph is compulsory)", "25 min: marking and corrections; then write the introduction for two Task 2 prompts (two sentences each)"], essayType: null, t1 };
    const lr = leave ? { module: lrMod, title: dow === 1 || dow === 3 ? `${lrMod === "listening" ? "Listening" : "Reading"} · full test (as part of the exam day)` : `${lrMod === "listening" ? "Listening" : "Reading"} · review yesterday's errors (30 min)`, steps: [] }
      : dow === 0 ? { module: lrMod, title: `${lrMod === "listening" ? "Listening" : "Reading"} · full test (Sunday, 60 min)`, steps: [`${testRange}: one full test under exam conditions`, "Error log straight after"] }
      : { module: lrMod, title: `${lrMod === "listening" ? "Listening" : "Reading"} · one ${lrMod === "listening" ? "part" : "passage"} (30 min)`, steps: [`${testRange}: ${lrMod === "listening" ? "Part " + ((Math.floor(n / 2) % 4) + 1) : "Passage " + ((Math.floor(n / 2) % 3) + 1)}`, "Mark, then write one word per lost mark in the error log: spelling, missed, misread"] };
    return { week, speaking, writing, lr, leave };
  }
  IELTS.dayPlan = dayPlan;
  function syncLabel() {
    const st = IELTS.syncState;
    if (st === "pending") return "Checking sign-in…";
    if (st === "synced") return `Progress saved to your account${IELTS.auth.user() ? " (" + esc(IELTS.auth.user().email) + ")" : ""}: it follows you to any device where you open this page signed in.`;
    if (st === "signed-out") return IELTS.auth.enabled ? "Not signed in: progress is saved in this browser only. Sign in from the sidebar to keep it across devices." : "Not signed in: progress is saved in this browser only. Sign in to claude.ai to keep it across devices.";
    if (st === "error") return "Could not reach account storage; progress is saved in this browser for now and will sync when it reconnects.";
    return "Progress is saved in this browser.";
  }
  // ---------- sign-in (self-hosted mode) ----------
  const SKIP_KEY = "ielts_skip_signin";
  IELTS.state.gate = () => IELTS.auth.enabled && !IELTS.userId && IELTS.syncState !== "local" && !sessionStorage.getItem(SKIP_KEY) && IELTS.syncState !== "pending";
  route("signin", (app) => {
    app.className = "auth";
    let mode = "in";
    const wrap = el(`<div style="display:contents"><div class="panel">
        <div class="brand">${Shell.MARK}<span class="word">Band 8</span></div>
        <h1>Eight is a habit, not a hope.</h1>
        <p>Timed Listening, Reading, Writing and Speaking tests built to the Cambridge standard, marked on the official criteria, with every lost mark logged so the next attempt is better than the last.</p>
        <svg class="art" viewBox="0 0 520 150" aria-hidden="true"><g stroke="rgba(255,255,255,.18)" stroke-width="1">${[0,1,2,3,4].map(i=>`<line x1="${20+i*120}" y1="20" x2="${20+i*120}" y2="120"/>`).join("")}</g><g fill="rgba(255,255,255,.5)" font-family="-apple-system, Inter, Segoe UI, sans-serif" font-weight="600" font-size="14">${[5,6,7,8,9].map((b,i)=>`<text x="${20+i*120}" y="142" text-anchor="middle">${b}</text>`).join("")}</g><g stroke="rgba(255,255,255,.25)" stroke-width="1">${[40,66,92,118].map(y=>`<line x1="20" y1="${y}" x2="500" y2="${y}"/>`).join("")}</g><g stroke="#7C80F0" stroke-width="6" stroke-linecap="round">${[[40,260,330],[66,260,345],[92,200,290],[118,200,300]].map(([y,a,b])=>`<line x1="${a}" y1="${y}" x2="${b}" y2="${y}"/>`).join("")}</g><g fill="#fff">${[[40,330],[66,345],[92,290],[118,300]].map(([y,x])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join("")}</g><g stroke="#E09F3E" stroke-width="3" stroke-linecap="round">${[[40,380],[66,380],[92,320],[118,320]].map(([y,x])=>`<line x1="${x}" y1="${y-8}" x2="${x}" y2="${y+8}"/>`).join("")}</g><g fill="rgba(255,255,255,.7)" font-family="-apple-system, Inter, Segoe UI, sans-serif" font-size="12">${[["Listening",40],["Reading",66],["Writing",92],["Speaking",118]].map(([t,y])=>`<text x="0" y="${y+4}" dx="0">${t}</text>`).join("")}</g></svg>
        <div class="foot">Original tests · official timings · progress that follows you to every device</div>
      </div>
      <div class="form"><div class="box">
        <div class="seg"><button class="on" data-m="in">Sign in</button><button data-m="up">Create account</button></div>
        <h2 id="ttl">Welcome back</h2><p class="sub" id="sub">Your scores and marked work are waiting.</p>
        <div id="nmrow" class="hidden"><label for="nm">Your name</label><input id="nm" type="text" autocomplete="name" placeholder="As it should appear on the test screens"></div>
        <label for="em">Email</label><input id="em" type="email" autocomplete="email" placeholder="you@example.com">
        <label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password" placeholder="At least 8 characters">
        <div class="status" id="status"></div>
        <button class="btn" id="go">Sign in</button>
        <button class="btn quiet" id="link">Email me a sign-in link instead</button>
        <div class="guest"><span>Just looking?</span><button id="skip">Continue without an account</button></div>
      </div></div></div>`);
    const st = $("#status", wrap); const say = (m, bad) => { st.textContent = m; st.className = "status " + (bad ? "bad" : "ok"); };
    const creds = () => [$("#em", wrap).value.trim(), $("#pw", wrap).value];
    const setMode = m => { mode = m; $$(".seg button", wrap).forEach(b => b.classList.toggle("on", b.dataset.m === m)); $("#nmrow", wrap).classList.toggle("hidden", m !== "up"); $("#ttl", wrap).textContent = m === "up" ? "Create your account" : "Welcome back"; $("#sub", wrap).textContent = m === "up" ? "Your progress will follow you to any device." : "Your scores and marked work are waiting."; $("#go", wrap).textContent = m === "up" ? "Create account" : "Sign in"; $("#pw", wrap).autocomplete = m === "up" ? "new-password" : "current-password"; say(""); };
    $$(".seg button", wrap).forEach(b => b.onclick = () => setMode(b.dataset.m));
    $("#go", wrap).onclick = async () => {
      const [e, p] = creds();
      if (mode === "in") { if (!e || !p) return say("Enter your email and password.", true); try { say("Signing in…"); await IELTS.auth.signInWithPassword(e, p); } catch (err) { say(err.message || "Sign-in failed", true); } return; }
      const nm = $("#nm", wrap).value.trim();
      if (!nm) return say("Enter your name so the test screens can show it.", true);
      if (!e || p.length < 8) return say("Enter your email and a password of at least 8 characters.", true);
      try { say("Creating account…"); const r = await IELTS.auth.signUp(e, p, nm); settings.name = nm; localStorage.setItem("ielts_pending_name", nm); saveSettings(); say(r && r.session ? "Account created. Signing you in…" : "Account created. If a confirmation email arrives, open the link, then sign in with your email and password."); } catch (err) { say(err.message || "Could not create the account", true); }
    };
    $("#pw", wrap).addEventListener("keydown", e => { if (e.key === "Enter") $("#go", wrap).click(); });
    $("#link", wrap).onclick = async () => { const [e] = creds(); if (!e) return say("Enter your email first.", true); try { await IELTS.auth.signInWithEmail(e); say("Check your email for the sign-in link."); } catch (err) { say(err.message || "Could not send the link", true); } };
    $("#skip", wrap).onclick = () => { sessionStorage.setItem(SKIP_KEY, "1"); go("home"); };
    app.appendChild(wrap);
  });
  // ---------- target bands (asked once after the account is created; changeable any time) ----------
  const PRESETS = [
    { id: "uni65", name: "University entry", bands: { listening: 6.5, reading: 6.5, writing: 6.5, speaking: 6.5 }, who: "Most degree courses in the US, UK, Canada and Australia: 6.5 overall, nothing below 6.0." },
    { id: "uni70", name: "Competitive courses", bands: { listening: 7, reading: 7, writing: 7, speaking: 7 }, who: "Top universities and US graduate schools: 7.0 overall, 6.5 to 7.0 in each." },
    { id: "clb9", name: "Canada Express Entry, CLB 9", bands: { listening: 8, reading: 7, writing: 7, speaking: 7 }, who: "Maximum language points for Canadian permanent residence." },
    { id: "health", name: "Health professions", bands: { listening: 7.5, reading: 7, writing: 7, speaking: 7.5 }, who: "Doctors and nurses (UK GMC and NMC, Australian AHPRA, US state boards): 7.0 in each, 7.5 overall." },
    { id: "neha", name: "Scholarships and top-tier admissions", bands: { listening: 8, reading: 8, writing: 7.5, speaking: 7.5 }, who: "8.0 overall stands out anywhere." },
    { id: "eight", name: "Band 8 in every module", bands: { listening: 8, reading: 8, writing: 8, speaking: 8 }, who: "Elite programmes and a few professional bodies." },
    { id: "custom", name: "Set my own", bands: null, who: "5.0 to 9.0 in half bands, per module." }
  ];
  route("targets", (app) => {
    const cur = Object.assign({}, IELTS.DEFAULT_TARGETS, settings.targets || {});
    const first = !settings.targets;
    const wrap = el(`<div class="home targets"><div class="breadcrumb"><a href="#home">Home</a> › Target bands</div>
      <h1>${first ? "What are you aiming for?" : "Your target bands"}</h1>
      <p class="muted" style="max-width:66ch">${first ? "Pick a requirement or set your own. Everything on the site is measured against these four numbers; change them any time in Settings." : "Change the four numbers the site measures you against."}</p>
      <div class="presets">${PRESETS.map(p => `<button class="preset" data-id="${p.id}"><b>${esc(p.name)}</b><span class="nums">${p.bands ? ["listening", "reading", "writing", "speaking"].map(m => `<span><i>${m[0].toUpperCase()}</i>${p.bands[m].toFixed(1)}</span>`).join("") : "<span class='muted'>L · R · W · S</span>"}</span><span class="who">${esc(p.who)}</span></button>`).join("")}</div>
      <div class="card custom"><h3>Your four targets</h3><div class="sliders">${["listening", "reading", "writing", "speaking"].map(m => `<label><span class="m">${m[0].toUpperCase() + m.slice(1)}</span><input type="range" min="5" max="9" step="0.5" data-m="${m}" value="${cur[m]}"><b data-v="${m}">${cur[m].toFixed(1)}</b></label>`).join("")}</div>
        <p class="muted" id="overall">Overall ${IELTS.overallTarget().toFixed(1)}</p>
        <div class="row" style="margin-top:12px"><button class="btn primary" id="save">${first ? "Save and start" : "Save targets"}</button>${first ? "" : `<a class="btn" href="#home">Cancel</a>`}</div></div>
    </div>`);
    const sliders = $$("input[type=range]", wrap);
    const paint = () => { const t = {}; sliders.forEach(s => { t[s.dataset.m] = +s.value; $(`[data-v=${s.dataset.m}]`, wrap).textContent = (+s.value).toFixed(1); }); const o = Math.round((t.listening + t.reading + t.writing + t.speaking) / 4 * 2) / 2; $("#overall", wrap).textContent = `Overall ${o.toFixed(1)}`; let hit = false; $$(".preset", wrap).forEach(b => { const p = PRESETS.find(x => x.id === b.dataset.id); const on = !hit && !!p.bands && ["listening", "reading", "writing", "speaking"].every(m => p.bands[m] === t[m]); if (on) hit = true; b.classList.toggle("on", on); }); return t; };
    sliders.forEach(s => s.oninput = paint); paint();
    $$(".preset", wrap).forEach(b => b.onclick = () => { const p = PRESETS.find(x => x.id === b.dataset.id); if (p.bands) { sliders.forEach(s => s.value = p.bands[s.dataset.m]); paint(); } else { $(".custom", wrap).scrollIntoView({ behavior: "smooth", block: "center" }); sliders[0].focus(); } });
    $("#save", wrap).onclick = () => { settings.targets = paint(); saveSettings(); IELTS.toast("Targets saved"); go("home"); };
    app.appendChild(wrap);
  });
  route("plan", (app) => {
    const wrap = el(`<div class="home"><div class="breadcrumb"><a href="#home">Home</a> › Study plan</div>
      <h1>The road to 8 and 9 January</h1>
      <p class="muted" style="max-width:70ch">Two and a half hours every day, the same shape, so nothing depends on motivation: 60 minutes Speaking, 60 minutes Writing, 30 minutes Listening or Reading (alternating; a full test on Sundays). Leave days from 28 December become full exam days with review days between them.</p>
      <div class="card" style="margin-bottom:14px"><h3>Targets</h3><p>${IELTS.targetsText()} · overall ${IELTS.overallTarget().toFixed(1)} · <a href="#targets">change</a></p>
      <h3>The daily shape</h3><ul><li><b>Speaking, 60 min, with Claude as examiner.</b> Weeks 1-2 build Parts 1, 2 and 3 in turn; from week 2 a full three-part mock twice a week; week 3 alternates mock days and correction days. Open a set from this site, press "Start in Claude", speak.</li><li><b>Writing, 60 min.</b> Essay days (Task 2, planned with the Structures planner, written under the clock, then the weakest paragraph rewritten) alternate with Task 1 days (20 minutes timed, then structure work). Marking on the page after every task.</li><li><b>Listening or Reading, 30 min.</b> One part or one passage from the week's tests, marked, then the error log. Sunday: a full test instead.</li></ul>
      <h3>Writing rules that apply from day one</h3><ul><li>Introduction is two sentences: paraphrase the question, then your opinion or the outline required by the essay type. No background sentence, no "This essay will discuss".</li><li>Each body paragraph: topic sentence, explanation, example; two developed ideas beat four thin ones.</li><li>Use the structure for the essay type (see Writing › Structures). Using the wrong structure is the commonest avoidable loss.</li><li>Task 1 always has an overview with no numbers in it.</li></ul>
      <h3>Checkpoint rule</h3><p>Sunday evening, compare the week's checkpoint with the result. A module below its mark takes the Listening/Reading slot on two days of the following week; nothing else changes.</p></div>
      <div class="schedule" id="weeks"></div>
      <div class="card" style="margin-top:14px"><h3>What "done" means each day</h3><p>Speaking: a mock or a set completed with corrections written down. Writing: the task marked and the weakest paragraph rewritten. Listening or Reading: the part marked and the error log filled in. Three ticks, then stop; the plan works by repetition, not by long days.</p></div>
    </div>`);
    const weeks = $("#weeks", wrap); const now = new Date();
    SCHEDULE.forEach(w => { const on = now >= new Date(w.from + "T00:00:00") && now <= new Date(w.to + "T23:59:59"); weeks.appendChild(el(`<div class="wk ${on ? "now" : ""}"><b>${w.title}</b><span class="muted">${new Date(w.from + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – ${new Date(w.to + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span><ul style="margin:6px 0 0 16px;padding:0">${w.items.map(i => `<li>${i}</li>`).join("")}</ul></div>`)); });
    app.appendChild(wrap);
  });
  route("home", (app) => {
    if (IELTS.userId && !settings.targets && IELTS.syncState === "synced") return go("targets");
    const days = Math.ceil((EXAM_DATE - Date.now()) / 86400000);
    const all = getAttempts();
    const latest = m => { const a = all.filter(x => x.module === m && x.band); return a.length ? a[a.length - 1].band : null; };
    const tgt = m => IELTS.TARGETS[m];
    const hour = new Date().getHours(); const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const first = (settings.name || "").split(" ")[0];
    const today = new Date(); const week = SCHEDULE.find(w => today >= new Date(w.from + "T00:00:00") && today <= new Date(w.to + "T23:59:59")) || (today < new Date(SCHEDULE[0].from + "T00:00:00") ? SCHEDULE[0] : SCHEDULE[SCHEDULE.length - 1]);
    const plan = dayPlan(today);
    const MODS = [["listening", "Listening", "4 parts, 40 questions, about 30 minutes. Played once, as in the exam. 22 tests."], ["reading", "Reading", "3 passages, 40 questions, 60 minutes. Highlight, note, review. 22 tests."], ["writing", "Writing", "Task 1 report and Task 2 essay, 60 minutes. Marked on the four criteria."], ["speaking", "Speaking", "Three parts with Claude as the examiner, in voice mode. Bands and corrections at the end."]];
    const pct = b => ((Math.min(9, Math.max(5, b)) - 5) / 4 * 100);
    const lanes = MODS.map(([m, n], i) => { const b = latest(m); const t = tgt(m); return `<div class="lane" style="top:${18 + i * 50}px"><div class="rail"></div>${b ? `<div class="fill" style="left:0;width:${pct(b)}%"></div>` : ""}<div class="goal" style="left:${pct(t)}%" title="Target ${t}"></div><div class="dot ${b ? "" : "none"}" style="left:${b ? pct(b) : 0}%"></div><div class="val ${b ? "" : "none"}" style="left:${b ? pct(b) : 0}%">${b ? "Band " + b : "no test yet"}</div><div class="name">${n}</div></div>`; }).join("");
    const ticks = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => `<div class="tick ${Number.isInteger(b) ? "major" : ""}" style="left:${pct(b)}%">${Number.isInteger(b) ? `<span>${b}</span>` : ""}</div>`).join("");
    const gaps = MODS.map(([m, n]) => { const b = latest(m); return b ? [n, tgt(m) - b] : null; }).filter(Boolean);
    const foot = gaps.length ? (gaps.every(g => g[1] <= 0) ? "Every module is at or above its target. Hold it there with one full test a week." : `Furthest from target: ${gaps.sort((x, y) => y[1] - x[1])[0][0]}, ${gaps[0][1].toFixed(1)} band${gaps[0][1] === 1 ? "" : "s"} to go.`) : "Take one test in each module this week to place your markers on the line.";
    const recent = all.slice(-6).reverse();
    const draft = IELTS.loadDraft();
    const wrap = el(`<div class="home">
      ${draft ? `<div class="card resume"><div><b>Unfinished test</b><div class="muted">${esc(IELTS.draftSummary(draft))} · saved ${IELTS.fmtDate(draft.savedAt)}</div></div><div class="row"><button class="btn primary" id="resume-draft">Resume</button><button class="btn" id="drop-draft">Discard</button></div></div>` : ""}
      <div class="greet"><div><h1>${greet}${first ? ", " + esc(first) : ""}.</h1><div class="date">${today.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} · ${days > 0 ? `${days} days to the written exam (9 January, 5 pm) · Speaking on 8 January, 2:40 pm` : "Exam day"}</div></div><div class="sync">${syncLabel()}</div></div>
      <div class="bandline"><div class="head"><h2>Where you stand</h2><div class="legend"><a href="#targets" style="color:var(--bl-ink-3)">Targets: ${IELTS.targetsText().replace(/[a-z]+ /gi, m => m[0] + " ")}</a><span><i style="background:var(--bl-teal)"></i>Latest band</span><span><i style="background:var(--bl-saffron);border-radius:2px;width:4px"></i>Target</span></div></div>
        <div class="scale"><div class="axis">${ticks}</div>${lanes}</div><div class="foot">${foot}</div></div>
      <div class="today">
        <div class="card"><h3>Today · 2½ hours</h3><div class="when">${esc(week.title)} · <a href="#plan">full plan</a></div>
          <div class="block"><b>${esc(plan.speaking.title)}</b><ul>${plan.speaking.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
          <div class="block"><b>${esc(plan.writing.title)}</b><ul>${plan.writing.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
          <div class="block"><b>${esc(plan.lr.title)}</b>${plan.lr.steps.length ? `<ul>${plan.lr.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}</div></div>
        <div class="card"><h3>Start now</h3><div class="next" style="margin-top:10px">
          <button class="btn primary" data-go="speaking" data-claude="1">Speaking: start today's set in Claude<span>›</span></button>
          ${plan.writing.t1 ? `<button class="btn" data-go="writing-cat" data-task="1" data-cat="${T1_CAT[plan.writing.t1] || "line"}">Writing: Task 1 ${esc(plan.writing.t1)} questions (workbook first, then one under the clock)<span>›</span></button>` : ""}
          ${plan.writing.essayType ? `<button class="btn" data-go="writing-cat" data-task="2" data-cat="${plan.writing.essayType}">Writing: ${esc(plan.writing.essayType.replace("-", " and "))} essay questions (plan it first, then write)<span>›</span></button>` : (/full test/.test(plan.writing.title) ? `<button class="btn" data-go="writing" data-view="full">Writing: full timed test (Task 1 then Task 2)<span>›</span></button>` : /review|rewrite|re-plan|read your/.test(plan.writing.title) ? `<button class="btn" data-go="my-writing">Writing: your essays, corrections and Band 8 rewrites<span>›</span></button>` : /nothing/.test(plan.writing.title) ? "" : `<button class="btn" data-go="writing" data-view="parts">Writing: single task<span>›</span></button>`)}
          <button class="btn" data-go="vocab">Daily words: ten new + recap drill (10 min)<span>›</span></button>
          <button class="btn" data-go="${plan.lr.module}" data-view="${plan.lr.title.includes("full") ? "full" : "parts"}">${esc(plan.lr.title.split(" · ")[0])}: ${plan.lr.title.includes("full") ? "full test" : "one " + (plan.lr.module === "listening" ? "part" : "passage")}<span>›</span></button></div></div>
      </div>
      <div class="modules">${MODS.map(([m, n, d]) => `<div class="module"><h2>${n}<span class="band">${latest(m) ? `<b>${latest(m)}</b> · target ${tgt(m)}` : "target " + tgt(m)}</span></h2><div class="desc">${d}</div><div class="actions"><button class="btn primary" data-go="${m}" data-full="1">${m === "speaking" ? "Open a set" : "Full timed test"}</button><button class="btn" data-go="${m}">${m === "speaking" ? "Today's set in Claude" : m === "writing" ? "Structures, single task, drills" : m === "listening" ? "Practice by part" : "Practice by passage"}</button></div></div>`).join("")}</div>
      ${recent.length ? `<div class="section"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Recent attempts</h2><a class="btn small" href="#progress">All progress</a></div><table class="rtable recent" style="margin-top:12px"><tr><th>When</th><th>Test</th><th>Result</th></tr>${recent.map(a => `<tr><td>${IELTS.fmtDate(a.date)}</td><td>${esc(a.testTitle || a.module)}${a.scope && a.scope !== "full" ? ` <span class="muted">(${esc(a.scope)})</span>` : ""}</td><td>${a.band ? `<span class="band-pill">${a.band}</span>` : "<span class='muted'>unmarked</span>"}${a.raw != null ? ` <span class="muted">${a.raw}/40</span>` : ""}</td></tr>`).join("")}</table></div>` : ""}
    </div>`);
    if (IELTS.coach) { const nx = $(".today .next", wrap); if (nx) { const row = el(`<div class="coachrow"><div class="muted">Want Claude to know where you stand? This opens a chat with your bands, weak question types and recent corrections already in it.</div></div>`); row.appendChild(IELTS.coach.button("Coach me in Claude")); nx.after(row); } }
    if (draft) { $("#resume-draft", wrap).onclick = () => go(draft.module + "-instr", { testId: draft.testId, scope: draft.scope }); $("#drop-draft", wrap).onclick = () => { IELTS.clearDraft(); IELTS.render(); }; }
    $$("[data-go]", wrap).forEach(b => b.onclick = () => {
      const m = b.dataset.go; const sets = window.SPEAKING_SETS || [];
      const todaySet = sets.length ? sets[Math.floor((Date.now() / 86400000)) % sets.length] : null;
      if (m === "speaking") return b.dataset.claude && todaySet ? go("speaking-set", { id: todaySet.id }) : go("speaking");
      if (m === "writing-structures") return go("writing-structures", { type: b.dataset.type });
      if (m === "writing-cat") return go("writing-cat", { task: +b.dataset.task, cat: b.dataset.cat });
      if (b.dataset.view) return go(m, { view: b.dataset.full ? "full" : b.dataset.view });
      go(m, b.dataset.full ? { view: "full" } : (m === "listening" || m === "reading") ? { view: "parts" } : {});
    });
    app.appendChild(wrap);
  });
})();
