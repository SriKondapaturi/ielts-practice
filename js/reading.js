/* Reading module */
(function () {
  const { $, $$, esc, el, toast, modal, Timer, topbar, timerElement, updateTimerEl, showTimeWarning, bandFor, indicativeBand, saveAttempt, route, go, state, guardLeave, fmtTime, settings } = IELTS;

  const tests = () => window.READING_TESTS || [];
  const PASSAGE_WORDS = { 1: "Reading Passage 1", 2: "Reading Passage 2", 3: "Reading Passage 3" };

  // ---------- menu ----------
  route("reading", (app, p) => {
    const view = (p && p.view) || (state.menuView && state.menuView.reading) || "full"; state.menuView = Object.assign({}, state.menuView, { reading: view });
    app.appendChild(topbar({ title: "Academic Reading", buttons: [homeBtn()] }));
    const wrap = el(`<div class="home"><div class="breadcrumb"><a href="#home">Home</a> › Reading</div>
      <h1>Academic Reading</h1>
      <p class="muted">Three passages, 40 questions, 60 minutes. The real test gives no extra time to transfer answers.</p>
      <div class="viewswitch" role="tablist"><button class="${view === "full" ? "on" : ""}" data-view="full">Full tests</button><button class="${view === "parts" ? "on" : ""}" data-view="parts">Practice by passage</button><button class="${view === "skills" ? "on" : ""}" data-view="skills">Question-type clinic</button><button data-view="methods">How to answer</button></div>
      <div class="section ${view === "skills" ? "" : "hidden"}"><h2>Question-type clinic</h2><p class="muted">Guided drills with an explanation after every answer. Warm up here before a test, or come back when a type costs you marks.</p><div class="testlist" id="skills"></div></div>
      <div class="section ${view === "full" ? "" : "hidden"}"><h2>Full tests</h2><p class="muted">Newest tests are at the top.</p><div class="testlist" id="full"></div></div>
      <div class="section ${view === "parts" ? "" : "hidden"}"><h2>Practice by passage</h2><p class="muted">One passage, 20 minutes. Passage 1 is the easiest, Passage 3 the hardest; pick the one you want to train, then the test.</p><div class="partpick" id="partpick"></div><div class="testlist" id="single"></div></div>
    </div>`);
    $$(".viewswitch button", wrap).forEach(b => b.onclick = () => b.dataset.view === "methods" ? go("methods", { m: "reading" }) : go("reading", { view: b.dataset.view }));
    (IELTS.SKILL_DRILLS || []).filter(d => d.id !== "lmatch").forEach(d => { const c = el(`<div class="t"><b>${esc(d.title)}</b> <span class="muted">${esc(d.sub)}</span><div class="meta">${esc(d.blurb)}</div><button class="btn primary">Start drill</button></div>`); $("button", c).onclick = () => go("skill-" + d.id); $("#skills", wrap).appendChild(c); });
    const done = IELTS.getAttempts("reading");
    tests().slice().reverse().forEach(t => {
      const prev = done.filter(a => a.testId === t.id && a.scope === "full");
      const last = prev[prev.length - 1];
      const card = el(`<div class="t"><b>${esc(t.title)}</b> ${IELTS.diffTag(t)}<div class="meta">${t.passages.map(p => esc(p.title)).join(" · ")}</div><div class="meta">${last ? `Last: ${last.raw}/40, Band ${last.band} (${IELTS.fmtDate(last.date)})` : "Not attempted"}</div><button class="btn primary">Start full test</button></div>`);
      $("button", card).onclick = () => go("reading-instr", { testId: t.id, scope: "full" });
      $("#full", wrap).appendChild(card);
    });
    const passNames = { 1: "descriptive, factual", 2: "lettered paragraphs, headings", 3: "argument, Yes/No/Not Given" };
    let partSel = (p && p.part) || (state.menuView && state.menuView.readingPart) || 1;
    const pick = $("#partpick", wrap);
    function paintParts() {
      state.menuView = Object.assign({}, state.menuView, { readingPart: partSel });
      pick.innerHTML = [1, 2, 3].map(n => `<button class="pp ${+partSel === n ? "on" : ""}" data-n="${n}"><b>Passage ${n}</b><span>${passNames[n]}</span></button>`).join("");
      $$(".pp", pick).forEach(b => b.onclick = () => { partSel = +b.dataset.n; paintParts(); });
      const list = $("#single", wrap); list.innerHTML = "";
      tests().forEach(t => { const ps = t.passages.find(x => x.number === +partSel); if (!ps) return; const prev = done.filter(a => a.testId === t.id && a.scope === "P" + ps.number); const last = prev[prev.length - 1];
        const pc = el(`<div class="t"><b>${esc(t.title)} · Passage ${ps.number}</b> ${IELTS.diffTag(t)}<div class="meta">${esc(ps.title)} · ${ps.questionGroups.map(g => Questions.TYPE_LABEL[g.type]).filter((v, i, a) => a.indexOf(v) === i).join(", ")}</div><div class="meta">${last ? `Last: ${last.raw}/${last.results ? last.results.length : 13} (${IELTS.fmtDate(last.date)})` : "Not attempted"}</div><button class="btn primary">Practise this passage</button></div>`);
        $("button", pc).onclick = () => go("reading-instr", { testId: t.id, scope: "P" + ps.number }); list.appendChild(pc); });
    }
    paintParts();
    app.appendChild(wrap);
  });

  function homeBtn() { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; }

  // ---------- instructions ----------
  route("reading-instr", (app, p) => {
    const t = tests().find(x => x.id === p.testId); if (!t) return go("reading");
    const single = p.scope !== "full";
    app.appendChild(topbar({ title: t.title, buttons: [homeBtn()] }));
    const minutes = single ? 20 : 60;
    const box = el(`<div class="instr"><div class="box">
      <h1>IELTS Academic Reading</h1>
      <p><b>Time: ${minutes} minutes</b></p>
      <h3>INSTRUCTIONS TO CANDIDATES</h3>
      <ul>
        <li>Answer <b>all</b> the questions.</li>
        <li>You can change your answers at any time during the test.</li>
        <li>Spelling matters: an answer with a spelling mistake is marked wrong.</li>
        <li>Do not write more than the number of words allowed for each answer.</li>
      </ul>
      <h3>INFORMATION FOR CANDIDATES</h3>
      <ul>
        <li>There are ${single ? "13 or 14" : "40"} questions in this ${single ? "part" : "test"}.</li>
        <li>Each question carries one mark.</li>
        <li>${single ? "This part has one passage." : "There are three parts to the test, each with one passage."}</li>
        <li>The test clock will show you when you have 10 minutes and 5 minutes left. Your answers are submitted automatically when time runs out.</li>
        <li>Select text in the passage to highlight it or add a note, as in the computer-delivered test.</li>
      </ul>
      <div class="start"><button class="btn primary" id="start">Start test</button><button class="btn" id="back">Back</button></div>
    </div></div>`);
    const draft = IELTS.loadDraft("reading", t.id, p.scope);
    if (draft) { const n = Object.keys(draft.answers || {}).filter(k => draft.answers[k] !== "" && draft.answers[k] != null).length; const res = el(`<div class="opts" style="border-color:var(--accent)"><b>Unfinished attempt found</b> · ${n} answered · ${IELTS.fmtTime(Math.max(0, Math.round(draft.remaining)))} left on the clock <button class="btn primary small" id="resume">Resume</button> <button class="btn small" id="discard">Start again</button></div>`); $(".start", box).before(res); $("#resume", res).onclick = () => go("reading-exam", Object.assign({}, p, { resume: 1 })); $("#discard", res).onclick = () => { IELTS.clearDraft(); res.remove(); }; }
    if (IELTS.methodsForTest) { const ts = IELTS.methodsForTest("reading", t); if (ts.length) { const row = el(`<div class="opts methodrow"><b>Question types in this test</b> <span class="muted">Open a method page if one is new to you; it takes two minutes.</span><div class="row"></div></div>`); ts.forEach(([ty, nm]) => { const b = el(`<button class="btn small">${esc(nm)}</button>`); b.onclick = () => go("method", { m: "reading", t: ty }); $(".row", row).appendChild(b); }); $(".start", box).before(row); } }
    $("#start", box).onclick = () => { IELTS.clearDraft(); go("reading-exam", p); };
    $("#back", box).onclick = () => go("reading");
    app.appendChild(box);
  });

  // ---------- exam ----------
  route("reading-exam", (app, p) => {
    const t = tests().find(x => x.id === p.testId); if (!t) return go("reading");
    const single = p.scope !== "full";
    const passages = single ? t.passages.filter(x => "P" + x.number === p.scope) : t.passages;
    const seconds = single ? 20 * 60 : 60 * 60;
    const answers = {}; const flags = new Set(); let cur = passages[0]; let curQ = passages[0].questionGroups[0].range[0];
    const draft = p.resume ? IELTS.loadDraft("reading", t.id, p.scope) : null;
    if (draft) { Object.assign(answers, draft.answers || {}); (draft.flags || []).forEach(f => flags.add(f)); }
    const allGroups = passages.flatMap(x => x.questionGroups);
    const qnums = allGroups.flatMap(g => { const [a, b] = g.range; const arr = []; for (let i = a; i <= b; i++) arr.push(i); return arr; });
    let finished = false;

    app.className = "exam";
    const tel = timerElement();
    const helpBtn = el(`<button class="tbtn">Help</button>`);
    const hideBtn = el(`<button class="tbtn">Hide</button>`);
    const finishBtn = el(`<button class="tbtn">Finish</button>`);
    app.appendChild(topbar({ title: `${t.title}${single ? " · Passage " + cur.number : ""}`, timerEl: tel, buttons: [IELTS.displayButton(), hideBtn, helpBtn, finishBtn] }));
    const partbar = el(`<div class="partbar"><b></b><span class="pb-text"></span><span class="spacer" style="flex:1"></span><span class="mobile-switch"><button class="btn small" data-m="passage">Passage</button><button class="btn small" data-m="questions">Questions</button></span></div>`);
    app.appendChild(partbar);
    const body = el(`<div class="body"><div class="pane left"><div class="passage"></div></div><div class="splitter"></div><div class="pane right"></div></div>`);
    app.appendChild(body);
    const nav = el(`<div class="navbar"><div class="parts"></div><label class="review-toggle"><input type="checkbox" id="revflag"> Review</label><div class="arrows"><button class="btn small" id="prev">◀</button><button class="btn small" id="next">▶</button></div></div>`);
    app.appendChild(nav);
    app.classList.add("mob-questions");
    $$(".mobile-switch button", partbar).forEach(b => b.onclick = () => { app.classList.remove("mob-passage", "mob-questions"); app.classList.add(b.dataset.m === "passage" ? "mob-passage" : "mob-questions"); });

    // hide timer toggle (as in CD-IELTS)
    hideBtn.onclick = () => { tel.style.visibility = tel.style.visibility === "hidden" ? "visible" : "hidden"; hideBtn.textContent = tel.style.visibility === "hidden" ? "Show" : "Hide"; };
    helpBtn.onclick = () => modal(`<h2>Help</h2><ul><li>Select any text in the passage to <b>highlight</b> it or add a <b>note</b>. Click a highlight to remove it.</li><li>Use the number buttons at the bottom to move between questions. Black means answered. A yellow border means you flagged it for review.</li><li>For headings, sentence endings and word-list summaries, <b>drag</b> an option onto the question, or pick it from the list.</li><li>Tick <b>Review</b> to flag the current question.</li><li><b>Settings</b> changes the text size and colours, as in the real test.</li><li>Drag the grey bar between the passage and the questions to resize them.</li><li>The clock turns orange at 10 minutes and red at 5 minutes. Answers are submitted automatically at zero.</li></ul>`);

    // splitter
    const left = $(".pane.left", body), right = $(".pane.right", body), split = $(".splitter", body);
    let dragging = false;
    split.addEventListener("mousedown", () => { dragging = true; document.body.style.userSelect = "none"; });
    window.addEventListener("mousemove", e => { if (!dragging) return; const r = body.getBoundingClientRect(); const pct = Math.min(75, Math.max(25, ((e.clientX - r.left) / r.width) * 100)); left.style.flex = `0 0 ${pct}%`; });
    window.addEventListener("mouseup", () => { dragging = false; document.body.style.userSelect = ""; });

    // passage render with highlighting
    const highlights = draft && draft.highlights ? draft.highlights : {}; // passage number -> innerHTML (to persist highlights across part switches)
    let lastSave = 0;
    function persist(force) { if (finished) return; const now = Date.now(); if (!force && now - lastSave < 4000) return; lastSave = now; IELTS.saveDraft({ module: "reading", testId: t.id, testTitle: t.title, scope: p.scope, answers, flags: [...flags], highlights, remaining: timer ? timer.remaining : seconds, cur: cur.number }); }
    function renderPassage(ps) {
      const pass = $(".passage", left);
      if (highlights[ps.number]) { pass.innerHTML = highlights[ps.number]; return; }
      const paras = ps.paragraphs.map((txt, i) => `<p>${ps.lettered ? `<span class="pl">${String.fromCharCode(65 + i)}</span>` : ""}${esc(txt)}</p>`).join("");
      pass.innerHTML = `<h2>${esc(ps.title)}</h2>${ps.subtitle ? `<div class="subtitle">${esc(ps.subtitle)}</div>` : ""}${paras}`;
    }
    let menu = null;
    function removeMenu() { if (menu) { menu.remove(); menu = null; } }
    left.addEventListener("mouseup", (e) => {
      setTimeout(() => {
        removeMenu();
        const sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return;
        const range = sel.getRangeAt(0); if (!left.contains(range.commonAncestorContainer)) return;
        const rect = range.getBoundingClientRect();
        menu = el(`<div class="hl-menu"><button data-a="hl">Highlight</button><button data-a="note">Note</button><button data-a="clear">Clear</button></div>`);
        menu.style.left = Math.max(8, rect.left + window.scrollX) + "px"; menu.style.top = (rect.top + window.scrollY - 36) + "px";
        document.body.appendChild(menu);
        menu.onmousedown = ev => ev.preventDefault();
        menu.onclick = async (ev) => {
          const a = ev.target.dataset.a; if (!a) return;
          if (a === "clear") { clearHighlightsInRange(range); }
          else {
            let note = "";
            if (a === "note") { removeMenu(); note = await promptNote(); if (note == null) { sel.removeAllRanges(); return; } }
            wrapRange(range, a === "note" ? "note" : "", note);
          }
          sel.removeAllRanges(); removeMenu(); highlights[cur.number] = $(".passage", left).innerHTML; persist(true);
        };
      }, 10);
    });
    left.addEventListener("click", (e) => {
      const m = e.target.closest("mark"); if (!m || (window.getSelection() && !window.getSelection().isCollapsed)) return;
      if (m.title) toast("Note: " + m.title, 4000);
      modal(`<h2>${m.classList.contains("note") ? "Note" : "Highlight"}</h2>${m.title ? `<p>${esc(m.title)}</p>` : ""}<p class="muted">"${esc(m.textContent.slice(0, 160))}${m.textContent.length > 160 ? "…" : ""}"</p>`, [{ label: "Remove", value: "rm", cls: "danger" }, { label: "Close", value: false }]).then(v => { if (v === "rm") { unwrap(m); highlights[cur.number] = $(".passage", left).innerHTML; } });
    });
    document.addEventListener("mousedown", (e) => { if (menu && !menu.contains(e.target)) removeMenu(); });
    function promptNote() {
      return new Promise(resolve => {
        const root = $("#modal-root");
        const bg = el(`<div class="modal-bg"><div class="modal"><h2>Add a note</h2><textarea style="width:100%;height:90px"></textarea><div class="acts"><button class="btn" id="c">Cancel</button><button class="btn primary" id="s">Save</button></div></div></div>`);
        $("#c", bg).onclick = () => { root.innerHTML = ""; resolve(null); };
        $("#s", bg).onclick = () => { const v = $("textarea", bg).value.trim(); root.innerHTML = ""; resolve(v); };
        root.innerHTML = ""; root.appendChild(bg); $("textarea", bg).focus();
      });
    }
    function wrapRange(range, cls, title) {
      const walker = document.createTreeWalker(range.commonAncestorContainer, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let n = walker.currentNode.nodeType === 3 ? walker.currentNode : walker.nextNode();
      while (n) { if (range.intersectsNode(n) && n.textContent.trim()) nodes.push(n); n = walker.nextNode(); }
      nodes.forEach(tn => {
        let start = tn === range.startContainer ? range.startOffset : 0;
        let end = tn === range.endContainer ? range.endOffset : tn.textContent.length;
        if (end <= start) return;
        const r2 = document.createRange(); r2.setStart(tn, start); r2.setEnd(tn, end);
        const m = document.createElement("mark"); if (cls) m.className = cls; if (title) m.title = title;
        try { r2.surroundContents(m); } catch (e) { }
      });
    }
    function unwrap(m) { const parent = m.parentNode; while (m.firstChild) parent.insertBefore(m.firstChild, m); parent.removeChild(m); parent.normalize(); }
    function clearHighlightsInRange(range) { $$("mark", left).forEach(m => { if (range.intersectsNode(m)) unwrap(m); }); }

    // questions
    const ctx = {
      answers, review: false,
      onChange: (n, v) => { if (typeof n === "string") { answers[n] = v; } else answers[n] = v; paintNav(); persist(); },
      onFocus: (n) => { if (qnums.includes(n)) { curQ = n; paintNav(); $("#revflag", nav).checked = flags.has(n); } }
    };
    function renderQuestions(ps) {
      right.innerHTML = "";
      ps.questionGroups.forEach(g => right.appendChild(Questions.renderGroup(g, ctx)));
      $$(".q", right).forEach(q => q.classList.toggle("current", +q.dataset.q === curQ));
    }
    function showPassage(ps) {
      cur = ps;
      $("b", partbar).textContent = `Part ${ps.number}`;
      $(".pb-text", partbar).textContent = ` Read the text and answer Questions ${ps.questionGroups[0].range[0]}–${ps.questionGroups[ps.questionGroups.length - 1].range[1]}.`;
      renderPassage(ps); renderQuestions(ps); left.scrollTop = 0; right.scrollTop = 0; paintNav();
    }
    // nav palette
    function paintNav() {
      const parts = $(".parts", nav); parts.innerHTML = "";
      passages.forEach(ps => {
        const [a] = ps.questionGroups[0].range, b = ps.questionGroups[ps.questionGroups.length - 1].range[1];
        const tab = el(`<div class="ptab ${ps === cur ? "open" : "collapsed"}"><span class="pname">Part ${ps.number}</span><span class="nums"></span></div>`);
        $(".pname", tab).onclick = () => { if (ps !== cur) { curQ = a; showPassage(ps); } };
        const nums = $(".nums", tab);
        for (let i = a; i <= b; i++) {
          const answered = isAnswered(i);
          const bt = el(`<button class="num ${answered ? "done" : ""} ${flags.has(i) ? "flag" : ""} ${i === curQ ? "cur" : ""}">${i}</button>`);
          bt.onclick = () => jumpTo(i, ps);
          nums.appendChild(bt);
        }
        if (ps !== cur) { tab.innerHTML = `<span class="pname">Part ${ps.number}</span><span class="muted" style="font-size:12px">${countAnswered(a, b)} of ${b - a + 1}</span>`; $(".pname", tab).onclick = () => { curQ = a; showPassage(ps); }; }
        parts.appendChild(tab);
      });
      $$(".q", right).forEach(q => q.classList.toggle("current", +q.dataset.q === curQ));
      $("#revflag", nav).checked = flags.has(curQ);
    }
    function isAnswered(i) {
      const g = allGroups.find(g => i >= g.range[0] && i <= g.range[1]);
      if (g && g.type === "mcq-multi") { const ch = answers["multi" + g.range[0]] || []; return ch.length > (i - g.range[0]); }
      return answers[i] != null && String(answers[i]).trim() !== "";
    }
    function countAnswered(a, b) { let c = 0; for (let i = a; i <= b; i++) if (isAnswered(i)) c++; return c; }
    function jumpTo(i, ps) {
      curQ = i; if (ps && ps !== cur) showPassage(ps);
      const target = right.querySelector(`[data-q="${i}"]`);
      if (target) { target.scrollIntoView({ block: "center", behavior: "smooth" }); const inp = target.matches("input,select") ? target : target.querySelector("input,select"); if (inp && window.innerWidth > 860) inp.focus({ preventScroll: true }); }
      app.classList.remove("mob-passage"); app.classList.add("mob-questions");
      paintNav();
    }
    $("#prev", nav).onclick = () => { const i = qnums.indexOf(curQ); if (i > 0) jumpTo(qnums[i - 1], passages.find(ps => inPassage(ps, qnums[i - 1]))); };
    $("#next", nav).onclick = () => { const i = qnums.indexOf(curQ); if (i < qnums.length - 1) jumpTo(qnums[i + 1], passages.find(ps => inPassage(ps, qnums[i + 1]))); };
    const inPassage = (ps, n) => ps.questionGroups.some(g => n >= g.range[0] && n <= g.range[1]);
    $("#revflag", nav).onchange = (e) => { e.target.checked ? flags.add(curQ) : flags.delete(curQ); paintNav(); persist(true); };

    // timer
    const timer = new Timer(seconds, {
      onTick: r => { updateTimerEl(tel, r); if (r % 5 === 0) persist(true); },
      onWarn: w => showTimeWarning(w),
      onEnd: () => { toast("Time is up. Your answers have been submitted."); finish(true); }
    });
    if (draft && draft.remaining != null) timer.remaining = Math.max(5, draft.remaining);
    timer.start(); guardLeave(true); state.examActive = "reading-exam"; persist(true);
    state.cleanup = () => { timer.pause(); guardLeave(false); removeMenu(); };

    finishBtn.onclick = async () => {
      const un = qnums.filter(i => !isAnswered(i)).length;
      const ok = await modal(`<h2>Finish the test?</h2><p>${un ? `You have <b>${un}</b> unanswered question${un > 1 ? "s" : ""}.` : "All questions are answered."} Time remaining: ${fmtTime(timer.remaining)}.</p><p class="muted">In the real test you cannot finish early, but you can here. Your answers will be marked now.</p>`, [{ label: "Keep working", value: false }, { label: "Submit answers", value: true, cls: "primary" }]);
      if (ok) finish(false);
    };

    async function finish(auto) {
      if (finished) return; finished = true; timer.pause(); guardLeave(false); IELTS.clearDraft(); state.examActive = null;
      const results = Questions.markAll(allGroups, answers);
      const raw = results.filter(r => r.correct).length;
      const band = single ? indicativeBand(raw, results.length, "reading") : bandFor(raw, "reading");
      const bt = Questions.byType(results);
      const attempt = { module: "reading", testId: t.id, testTitle: t.title, scope: p.scope, raw, total: results.length, band, byType: bt, results: results.map(r => ({ n: r.n, given: r.given, expected: r.expected, correct: r.correct, type: r.type })), timeUsed: Math.round(seconds - timer.remaining), auto: !!auto };
      await saveAttempt(attempt);
      state.lastReading = { attempt, test: t, passages, answers, highlights };
      go("reading-results", { id: attempt.id });
    }
    showPassage(draft && draft.cur ? passages.find(x => x.number === draft.cur) || passages[0] : passages[0]);
    if (draft) toast("Resumed where you left off.");
  });

  // ---------- results ----------
  route("reading-results", (app, p) => {
    const a = IELTS.getAttempts("reading").find(x => x.id === p.id) || (state.lastReading && state.lastReading.attempt);
    if (!a) return go("reading");
    const t = tests().find(x => x.id === a.testId);
    app.appendChild(topbar({ title: "Reading results", buttons: [homeBtn()] }));
    const single = a.scope !== "full";
    const bt = a.byType || {};
    const wrap = el(`<div class="results">
      <div class="breadcrumb"><a href="#home">Home</a> › <a href="#reading">Reading</a> › Results</div>
      <h1>${esc(a.testTitle || "")}${single ? " · Passage " + a.scope.slice(1) : ""}</h1>
      <div class="score">
        <div class="sc"><div class="v">${a.raw} / ${a.total}</div><div class="l">Correct answers</div></div>
        <div class="sc"><div class="v">${a.band}</div><div class="l">${single ? "Indicative band (scaled to 40)" : "Band score (official Academic table)"}</div></div>
        <div class="sc"><div class="v">${fmtTime(a.timeUsed || 0)}</div><div class="l">Time used${a.auto ? " (auto-submitted)" : ""}</div></div>
      </div>
      <div class="row" style="margin-bottom:18px"><button class="btn primary" id="review">Review answers in the passage</button><button class="btn" id="again">Try again</button><a class="btn" href="#progress">Progress</a></div>
      <h2>By question type</h2>${Questions.typeTable(bt)}<div id="weak"></div>
      <h2 style="margin-top:22px">All answers</h2>${Questions.resultsTable(a.results)}
      <p class="muted" style="margin-top:14px">Band 8 needs 35 of 40 on a full test. Band 7 needs 30. Spelling and word limits count.</p>
    </div>`);
    { const wc = IELTS.weakTypeCard && IELTS.weakTypeCard(bt, "reading"); if (wc) $("#weak", wrap).appendChild(wc); }
    if (t) { const rows = $$("table.rtable tr", wrap).slice(1); rows.forEach((tr, i) => { const r = a.results[i]; if (!r) return; const td = document.createElement("td"); if (r.type !== "mcq-multi") { const b = el(`<button class="btn small">${r.correct ? "See in passage" : "Show me the answer"}</button>`); b.onclick = () => { state.reviewData = a; go("reading-review", { id: a.id, q: r.n }); }; td.appendChild(b); } tr.appendChild(td); }); const th = document.createElement("th"); th.textContent = ""; $("table.rtable tr", wrap).appendChild(th); }
    $("#again", wrap).onclick = () => go("reading-instr", { testId: a.testId, scope: a.scope });
    { // Next test of this module that has not been done yet (full tests only), after the current one.
      const done = new Set(IELTS.getAttempts("reading").filter(x => x.scope === "full").map(x => x.testId)); const all = tests(); const i = all.findIndex(t => t.id === a.testId);
      const nxt = all.slice(i + 1).concat(all.slice(0, i)).find(t => !done.has(t.id) && t.id !== a.testId);
      if (nxt && a.scope === "full") { const b = el(`<button class="btn">Next test · ${esc(nxt.title)}</button>`); b.onclick = () => go("reading-instr", { testId: nxt.id, scope: "full" }); $("#again", wrap).after(b); }
    }
    $("#review", wrap).onclick = () => {
      if (!t) return toast("Test content not found");
      state.reviewData = a; go("reading-review", { id: a.id });
    };
    app.appendChild(wrap);
  });

  route("reading-review", (app, p) => {
    const a = IELTS.getAttempts("reading").find(x => x.id === p.id); if (!a) return go("reading");
    const t = tests().find(x => x.id === a.testId); if (!t) return go("reading");
    const single = a.scope !== "full";
    const passages = single ? t.passages.filter(x => "P" + x.number === a.scope) : t.passages;
    const answers = {}; a.results.forEach(r => { if (r.type === "mcq-multi") { const g = passages.flatMap(x => x.questionGroups).find(g => g.type === "mcq-multi" && r.n >= g.range[0] && r.n <= g.range[1]); if (g) answers["multi" + g.range[0]] = String(r.given).split(",").map(s => s.trim()).filter(Boolean); } else answers[r.n] = r.given; });
    app.className = "exam";
    const back = el(`<button class="tbtn">Back to results</button>`); back.onclick = () => go("reading-results", { id: a.id });
    app.appendChild(topbar({ title: "Review · " + (a.testTitle || ""), buttons: [back, homeBtn()] }));
    const partbar = el(`<div class="partbar"><b>Review</b><span class="pb-text">Correct answers are shown in green; your incorrect answers in red.</span><span style="flex:1"></span><span class="mobile-switch"><button class="btn small" data-m="passage">Passage</button><button class="btn small" data-m="questions">Questions</button></span></div>`);
    app.appendChild(partbar);
    const body = el(`<div class="body"><div class="pane left"><div class="passage"></div></div><div class="splitter"></div><div class="pane right"></div></div>`);
    app.appendChild(body); app.classList.add("mob-questions");
    $$(".mobile-switch button", partbar).forEach(b => b.onclick = () => { app.classList.remove("mob-passage", "mob-questions"); app.classList.add(b.dataset.m === "passage" ? "mob-passage" : "mob-questions"); });
    const nav = el(`<div class="navbar"><div class="parts"></div></div>`); app.appendChild(nav);
    const ctx = { answers, review: true, results: a.results, onChange() { }, onFocus() { } };
    const NOEV = { "mcq-multi": 1 };
    // Where in the passage the answer to question n is justified: { para: index, frag: text|null }
    function locate(ps, n) {
      const g = ps.questionGroups.find(g => n >= g.range[0] && n <= g.range[1]); if (!g || NOEV[g.type]) return null;
      const q = (g.questions || []).find(x => x.n === n); if (!q) return null;
      const paras = ps.paragraphs; const lower = paras.map(t => t.toLowerCase());
      const find = (frag) => { if (!frag) return null; const f = String(frag).toLowerCase().replace(/\s+/g, " ").trim(); for (let i = 0; i < lower.length; i++) { const k = lower[i].replace(/\s+/g, " ").indexOf(f); if (k >= 0) return { para: i, frag: paras[i].replace(/\s+/g, " ").substr(k, f.length) }; } return null; };
      if (q.evidence) { const r = find(q.evidence); if (r) return r; }
      if (g.type === "headings" && q.paragraph) return { para: q.paragraph.charCodeAt(0) - 65, frag: null };
      if (g.type === "matchinfo" && /^[A-Z]$/.test(String(q.answer))) return { para: String(q.answer).charCodeAt(0) - 65, frag: null };
      const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
      for (const a of answers) { if (/^[A-Z]$/.test(String(a)) || /^(TRUE|FALSE|NOT GIVEN|YES|NO|[ivx]+)$/i.test(String(a))) continue; const r = find(a); if (r) { const txt = paras[r.para]; const k = txt.toLowerCase().indexOf(String(a).toLowerCase()); const s = Math.max(txt.lastIndexOf(". ", k) + 1, 0); let e = txt.indexOf(". ", k); e = e < 0 ? txt.length : e + 1; return { para: r.para, frag: txt.slice(s, e).trim(), word: String(a) }; } }
      return null;
    }
    let current = null;
    function highlight(n) {
      $$(".passage mark.ev, .passage p.ev", body).forEach(m => { if (m.tagName === "P") m.classList.remove("ev"); else m.replaceWith(document.createTextNode(m.textContent)); });
      $$(".passage p", body).forEach(p => p.normalize());
      $$(".pane.right .q.ev", body).forEach(q => q.classList.remove("ev"));
      const loc = locate(current, n); const qel = $(`.pane.right .q[data-q="${n}"]`, body); if (qel) { qel.classList.add("ev"); qel.scrollIntoView({ block: "center", behavior: "smooth" }); }
      if (!loc) { toast("No passage reference is marked for this question yet."); return; }
      const p = $$(".passage p", body)[loc.para]; if (!p) return;
      if (loc.frag) {
        const html = p.innerHTML; const f = esc(loc.frag); const k = html.indexOf(f);
        if (k >= 0) { let inner = f; if (loc.word) { const w = esc(loc.word); const kw = inner.toLowerCase().indexOf(w.toLowerCase()); if (kw >= 0) inner = inner.slice(0, kw) + `<b>${inner.substr(kw, w.length)}</b>` + inner.slice(kw + w.length); } p.innerHTML = html.slice(0, k) + `<mark class="ev">${inner}</mark>` + html.slice(k + f.length); }
        else p.classList.add("ev");
      } else p.classList.add("ev");
      app.classList.remove("mob-questions"); app.classList.add("mob-passage");
      const target = $("mark.ev", p) || p; target.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    function show(ps) {
      current = ps;
      $(".passage", body).innerHTML = `<h2>${esc(ps.title)}</h2>${ps.subtitle ? `<div class="subtitle">${esc(ps.subtitle)}</div>` : ""}${ps.paragraphs.map((txt, i) => `<p>${ps.lettered ? `<span class="pl">${String.fromCharCode(65 + i)}</span>` : ""}${esc(txt)}</p>`).join("")}`;
      const right = $(".pane.right", body); right.innerHTML = ""; ps.questionGroups.forEach(g => right.appendChild(Questions.renderGroup(g, ctx)));
      $$(".q[data-q]", right).forEach(qd => { const n = +qd.dataset.q; const g = ps.questionGroups.find(g => n >= g.range[0] && n <= g.range[1]); if (!g || NOEV[g.type]) return; const b = el(`<button class="btn small showev" title="Show where the answer is in the passage">Show in passage</button>`); b.onclick = () => highlight(n); qd.appendChild(b); });
      $(".parts", nav).innerHTML = ""; passages.forEach(x => { const b = el(`<button class="btn small ${x === ps ? "primary" : ""}">Part ${x.number}</button>`); b.onclick = () => show(x); $(".parts", nav).appendChild(b); });
    }
    const startN = p.q ? +p.q : null;
    const startPs = startN ? passages.find(ps => ps.questionGroups.some(g => startN >= g.range[0] && startN <= g.range[1])) : null;
    show(startPs || passages[0]);
    if (startN && startPs) setTimeout(() => highlight(startN), 150);
  });
})();
