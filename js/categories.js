// Writing practice by question type: Task 1 by figure kind, Task 2 by essay type.
// Every question in the site (tests, workbook, planner prompts, banks) is listed under its category and opens
// the normal exam screen, so the answer is marked there with the same four criteria.
(function () {
  const { route, go, el, $, $$, esc, topbar, fmtDate } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };

  const T1_CATS = [["line", "Line graphs", "Trends over time: rise, fall, peak, level off."], ["bar", "Bar charts", "Comparisons between categories, often at two or three points in time."], ["pie", "Pie charts", "Proportions of a whole, usually two pies to compare."], ["table", "Tables", "Many numbers: pick the biggest, the smallest and the pattern."], ["mixed", "Combination charts", "Two figures in one question: treat each separately, then link them."], ["process", "Process diagrams", "Stages in order: man-made or natural, linear or cyclical."], ["map", "Maps", "One place at two dates: what was replaced, added, removed, kept."]];
  const T2_CATS = [["opinion", "Opinion: agree or disagree", "One clear position, two reasons, concede briefly if at all."], ["positive-negative", "Positive or negative development", "Judge a trend; the opinion structure with a verdict."], ["discussion", "Discuss both views", "Both sides, each with reason and example, then your own view."], ["advantages", "Advantages and disadvantages", "Two paragraphs, one per side; say which outweighs if asked."], ["problem-solution", "Problems and solutions", "Causes or problems, then matching solutions."], ["two-part", "Two-part question", "Answer each question in its own paragraph."]];

  const isPosNeg = p => /positive or negative/i.test(p || "");
  function t2cat(type, prompt) { if (type === "positive-negative" || (type === "opinion" && isPosNeg(prompt))) return "positive-negative"; return type; }

  function task1Items() {
    const out = [];
    (window.WRITING_TESTS || []).forEach(t => out.push({ id: t.id, scope: "T1", kind: t.task1.kind, title: `Writing Test ${t.id.slice(1)} · Task 1`, prompt: t.task1.prompt.split("\n")[0], difficulty: t.difficulty, source: "test", model: t.id + ":T1" }));
    ((window.TASK1_WORKBOOK || {}).practices || []).forEach(pr => out.push({ id: pr.id, scope: "T1", kind: pr.kind, title: `Workbook practice ${pr.n} · ${pr.title}`, prompt: pr.prompt.split("\n")[0], difficulty: "standard", source: "workbook", wb: true }));
    (window.TASK1_BANK || []).forEach(b => out.push({ id: b.id, scope: "T1", kind: b.kind, title: b.title, prompt: b.prompt.split("\n")[0], difficulty: b.difficulty || "standard", source: "bank" }));
    return out;
  }
  function task2Items() {
    const out = [];
    (window.WRITING_TESTS || []).forEach(t => out.push({ id: t.id, scope: "T2", cat: t2cat(t.task2.type, t.task2.prompt), type: t.task2.type, topic: t.task2.topic, title: `Writing Test ${t.id.slice(1)} · Task 2`, prompt: t.task2.prompt, difficulty: t.difficulty, source: "test", model: t.id + ":T2" }));
    (IELTS.PLAN_PROMPTS || []).forEach(([type, prompt], i) => out.push({ id: "CUSTOM", custom: { prompt, type }, scope: "T2", cat: t2cat(type, prompt), type, title: `Planner prompt ${i + 1}`, prompt, difficulty: "standard", source: "planner", model: "PLAN:" + i }));
    (window.TASK2_BANK || []).forEach(b => out.push({ id: b.id, scope: "T2", cat: t2cat(b.type, b.prompt), type: b.type, topic: b.topic, title: `Practice question ${b.id.replace("T2B", "")}`, prompt: b.prompt, difficulty: b.difficulty || "standard", source: "bank" }));
    (window.HISTORY_IMPORT || []).filter(x => x.testId === "CUSTOM" && x.customPrompt && !/not saved/.test(x.customPrompt)).forEach(x => out.push({ id: "CUSTOM", custom: { prompt: x.customPrompt, type: x.customType }, scope: "T2", cat: t2cat(x.customType, x.customPrompt), type: x.customType, title: "Written in Claude chat", prompt: x.customPrompt, difficulty: "standard", source: "chat" }));
    return out;
  }
  // Attempts that answered a given item
  function attemptsFor(item) {
    return IELTS.getAttempts("writing").filter(a => {
      if (item.id === "CUSTOM") return a.testId === "CUSTOM" && a.customPrompt === item.custom.prompt;
      if (a.testId !== item.id) return false;
      if (item.scope === "T1") return a.scope !== "T2" && ((a.texts && a.texts.task1) || a.imported);
      return a.scope !== "T1" && ((a.texts && a.texts.task2) || a.imported);
    });
  }
  function bandFor(a, scope) { const tk = ((a.marking || {}).tasks || []).find(t => String(t.task) === (scope === "T1" ? "1" : "2")); return tk && tk.overall != null ? tk.overall : (a.scope !== "full" ? a.band : null); }

  route("writing-cats", (app, p) => {
    const task = String((p && p.task) || "2") === "1" ? 1 : 2;
    app.appendChild(topbar({ title: task === 1 ? "Task 1 by question type" : "Task 2 by essay type", buttons: [homeBtn()] }));
    const cats = task === 1 ? T1_CATS : T2_CATS; const items = task === 1 ? task1Items() : task2Items();
    const wrap = el(`<div class="home structures wcats"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#writing">Writing</a> › ${task === 1 ? "Task 1 types" : "Task 2 types"}</div>
      <h1>${task === 1 ? "Task 1 by question type" : "Task 2 by essay type"}</h1>
      <p class="muted" style="max-width:70ch">${task === 1 ? "Pick a figure type, choose a question, write it on the exam screen and get it marked there. Your band for each type builds up a profile of where you lose marks." : "Pick an essay type, choose a question, plan it if you like, write it on the exam screen and get it marked there."}</p>
      <div class="viewswitch"><button class="${task === 1 ? "on" : ""}" data-t="1">Task 1 types</button><button class="${task === 2 ? "on" : ""}" data-t="2">Task 2 types</button></div>
      <div class="testlist" id="cats"></div></div>`);
    $$(".viewswitch button", wrap).forEach(b => b.onclick = () => go("writing-cats", { task: b.dataset.t }));
    cats.forEach(([key, name, blurb]) => {
      const mine = items.filter(it => (task === 1 ? it.kind : it.cat) === key);
      const bands = []; let done = 0; mine.forEach(it => { const at = attemptsFor(it); if (at.length) done++; at.forEach(a => { const b = bandFor(a, it.scope); if (b) bands.push(b); }); });
      const avg = bands.length ? (Math.round(bands.reduce((x, y) => x + y, 0) / bands.length * 2) / 2) : null;
      const c = el(`<div class="t"><b>${esc(name)}</b> <span class="muted">${mine.length} question${mine.length === 1 ? "" : "s"}</span><div class="meta">${esc(blurb)}</div><div class="meta">${done ? `${done} of ${mine.length} attempted${avg ? ` · average band ${avg}` : ""}` : "Not attempted yet"}</div><button class="btn primary" ${mine.length ? "" : "disabled"}>Open questions</button></div>`);
      $("button", c).onclick = () => go("writing-cat", { task, cat: key });
      $("#cats", wrap).appendChild(c);
    });
    app.appendChild(wrap);
  });

  route("writing-cat", (app, p) => {
    const task = String(p.task) === "1" ? 1 : 2; const cats = task === 1 ? T1_CATS : T2_CATS; const cat = cats.find(c => c[0] === p.cat) || cats[0];
    const items = (task === 1 ? task1Items() : task2Items()).filter(it => (task === 1 ? it.kind : it.cat) === cat[0]);
    app.appendChild(topbar({ title: cat[1], buttons: [homeBtn()] }));
    const wrap = el(`<div class="home structures wcats"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#writing">Writing</a> › <a href="#writing-cats" id="bc">${task === 1 ? "Task 1 types" : "Task 2 types"}</a> › ${esc(cat[1])}</div>
      <h1>${esc(cat[1])}</h1><p class="muted">${esc(cat[2])} ${task === 1 ? "Each question opens on the exam screen (20 minutes, or untimed), is marked on the four criteria, and the marker knows the key features of the figure." : "Each question opens on the exam screen (40 minutes, or untimed) and is marked on the four criteria against the structure for this type."}</p>
      <div class="row" style="margin:6px 0 14px">${task === 2 ? `<button class="btn" id="struct">Structure for this type</button>` : `<a class="btn" href="#task1">Task 1 method</a>`}${task === 1 ? `<button class="btn" id="meth">How to write a ${esc(cat[1].toLowerCase().replace(/s$/, ""))}</button>` : ""}</div>
      <div class="qlist"></div></div>`);
    $("#bc", wrap).onclick = e => { e.preventDefault(); go("writing-cats", { task }); };
    const st = $("#struct", wrap); if (st) st.onclick = () => go("writing-structures", { type: cat[0] === "positive-negative" ? "opinion" : cat[0] });
    const mt = $("#meth", wrap); if (mt) mt.onclick = () => go("task1", { tab: "method" });
    const list = $(".qlist", wrap);
    items.forEach(it => {
      const at = attemptsFor(it); const last = at[at.length - 1]; const bands = at.map(a => bandFor(a, it.scope)).filter(Boolean);
      const card = el(`<div class="card q"><div class="qtop"><div><b>${esc(it.title)}</b> <span class="tag">${esc(it.difficulty)}</span>${it.topic && it.topic !== it.title ? ` <span class="tag">${esc(it.topic)}</span>` : ""}${it.source === "workbook" ? ` <span class="tag">workbook</span>` : ""}</div><div class="qstat">${bands.length ? `<b>${Math.max(...bands)}</b><span class="muted">best of ${at.length}</span>` : `<span class="muted">not attempted</span>`}</div></div>
        <div class="qprompt">${esc(it.prompt)}</div>
        <div class="row" style="margin-top:10px"><button class="btn primary" data-write>${at.length ? "Write it again" : "Write it"}</button>${task === 2 ? `<button class="btn" data-plan>Plan it first</button>` : ""}${it.wb ? `<button class="btn" data-wb>Guided steps</button>` : ""}${last ? `<button class="btn" data-last>Last marking (${fmtDate(last.date)})</button>` : ""}<span data-model></span></div></div>`);
      const instr = () => go("writing-instr", it.id === "CUSTOM" ? { testId: "CUSTOM", scope: "T2", prompt: it.custom.prompt, type: it.custom.type } : { testId: it.id, scope: it.scope });
      $("[data-write]", card).onclick = instr;
      const pl = $("[data-plan]", card); if (pl) pl.onclick = () => go("writing-structures", { type: it.cat === "positive-negative" ? "opinion" : it.type, tab: "plan", prompt: it.prompt });
      const wb = $("[data-wb]", card); if (wb) wb.onclick = () => go("task1-practice", { id: it.id });
      const ls = $("[data-last]", card); if (ls) ls.onclick = () => go("writing-mark", { id: last.id });
      if (it.model && IELTS.models) { const b = IELTS.models.button(it.model, last ? { attempt: last.id } : {}, "Band 8 model"); if (b) $("[data-model]", card).appendChild(b); }
      list.appendChild(card);
    });
    if (!items.length) list.innerHTML = `<div class="card">No questions of this type yet.</div>`;
    app.appendChild(wrap);
  });

  // What to do after a marked attempt: the category it belongs to and the next unattempted question of that kind.
  function nextStep(a) {
    const task = a.scope === "T1" ? 1 : a.scope === "T2" ? 2 : (a.marking && a.marking.tasks && a.marking.tasks.length === 1 ? a.marking.tasks[0].task : 2);
    const items = task === 1 ? task1Items() : task2Items();
    const it = items.find(x => x.id === a.testId && (x.id !== "CUSTOM" || (x.custom && x.custom.prompt === a.customPrompt)));
    if (!it) return null;
    const key = x => task === 1 ? x.kind : x.cat;
    const cats = task === 1 ? T1_CATS : T2_CATS; const cat = cats.find(c => c[0] === key(it)); if (!cat) return null;
    const pool = items.filter(x => key(x) === key(it) && x !== it);
    const next = pool.find(x => !attemptsFor(x).length) || pool[0] || null;
    return { task, cat: { id: cat[0], name: cat[1] }, item: it, next };
  }
  IELTS.writingCats = { task1Items, task2Items, T1_CATS, T2_CATS, t2cat, nextStep };
})();
