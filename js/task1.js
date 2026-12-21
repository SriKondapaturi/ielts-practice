// Task 1 workbook: method, word list and eight guided practices (from the IELTS Advantage Task 1 Workbook).
(function () {
  const { route, go, el, $, $$, esc, toast, topbar, copyText } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };
  const WB = () => window.TASK1_WORKBOOK;
  const store = () => { const s = IELTS.settings; s.t1wb = s.t1wb || {}; return s.t1wb; };
  const save = () => IELTS.saveSettings();
  const table = (head, rows) => `<table class="wtable">${head ? `<tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i === 0 ? "k" : ""}">${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;

  function hubHtml(tab) {
    const M = WB().method, W = WB().words;
    if (tab === "method") return `
      <div class="card"><h3>The four paragraphs</h3><p class="muted">Every Task 1 question uses the same four paragraphs and the same five steps, whatever the chart shows.</p>
        <div class="t1paras">${M.paragraphs.map(([n, len, d], i) => `<div class="para-row"><div class="pname p${i}">${IELTS.paraIcon(n)}${esc(n)}<small>${esc(len)}</small></div><div class="pdesc">${esc(d)}</div></div>`).join("")}</div>
        <p class="muted">${esc(M.paragraphsNote)}</p></div>
      <div class="card"><h3>The 5 steps</h3><ol class="method">${M.steps.map(s => `<li><b>${esc(s)}</b></li>`).join("")}</ol><p class="muted">Practice 1 walks through all five, one screen at a time.</p></div>
      <div class="card"><h3>Your 20 minutes</h3><div class="minutes">${M.minutes.map(([m, t], i) => `<div class="m${i}"><b>${esc(m)}</b><span>${esc(t)}</span></div>`).join("")}</div><p class="muted">${esc(M.minutesNote)}</p></div>
      <div class="card"><h3>The 6 band-killers</h3><p class="muted">Avoid these and you're already ahead.</p><div class="killers">${M.killers.map(([h, d], i) => `<div><b>✕ ${i + 1} · ${esc(h)}</b><span>${esc(d)}</span></div>`).join("")}</div></div>
      <div class="card"><h3>One method, seven question types</h3><div class="row">${M.types.map((t, i) => `<span class="tag">${i + 1} ${esc(t)}</span>`).join("")}</div><p class="muted">Same 4 paragraphs. Same 5 steps.</p></div>
      <div class="card"><h3>Check your answer</h3><ul class="plain">${M.checklist.map(c => `<li>☐ ${esc(c)}</li>`).join("")}</ul></div>
      <div class="card"><h3>What to do next</h3><ol class="method">${M.habits.map(h => `<li>${esc(h)}</li>`).join("")}</ol><p class="muted">On test day, do Task 2 first. For Task 1, spend 5 minutes planning, 12 writing and 3 checking, and use the checklist above.</p></div>`;
    if (tab === "words") return `
      <p class="muted" style="max-width:70ch">${esc(W.intro)}</p>
      <div class="card"><h3>Going up and going down</h3>${table(W.updown.head, W.updown.rows)}<p class="muted">${esc(W.updown.note)}</p></div>
      <div class="card"><h3>How big or how fast?</h3>${table(W.size.head, W.size.rows)}<p class="muted">${esc(W.size.note)}</p></div>
      <div class="card"><h3>Approximations</h3><div class="row">${W.approx.words.map(w => `<span class="tag">${esc(w)}</span>`).join("")}</div><p class="muted">${esc(W.approx.note)}</p></div>
      <div class="card"><h3>${esc(W.trends.title)}</h3>${table(W.trends.head, W.trends.rows)}</div>
      <div class="card"><h3>${esc(W.change.title)}</h3>${table(W.change.head, W.change.rows)}</div>
      <div class="card"><h3>${esc(W.compare.title)}</h3>${table(W.compare.head, W.compare.rows)}<p class="muted">${esc(W.compare.note)}</p></div>
      <div class="card"><h3>${esc(W.tenses.title)}</h3>${table(W.tenses.head, W.tenses.rows)}</div>
      <div class="card"><h3>${esc(W.fractions.title)}</h3><p class="muted">${esc(W.fractions.note)}</p><div class="twocol">${table(["Figure", "Say"], W.fractions.rows.slice(0, 7))}${table(["Figure", "Say"], W.fractions.rows.slice(7))}</div><p class="muted">${esc(W.fractions.note2)}</p></div>
      <div class="card"><h3>${esc(W.process.title)}</h3><p class="muted">${esc(W.process.note)}</p><ol class="method">${W.process.questions.map(q => `<li>${esc(q)}</li>`).join("")}</ol><ul class="plain">${W.process.bullets.map(([h, d]) => `<li><b>${esc(h)}:</b> ${esc(d)}</li>`).join("")}</ul></div>
      <div class="card"><h3>${esc(W.maps.title)}</h3><ul class="plain">${W.maps.bullets.map(([h, d]) => `<li><b>${esc(h)}:</b> ${esc(d)}</li>`).join("")}</ul></div>`;
    return "";
  }

  route("task1", (app, p) => {
    app.appendChild(topbar({ title: "Task 1 workbook", buttons: [homeBtn()] }));
    const tab = (p && p.tab) || "practices";
    const wrap = el(`<div class="home structures task1wb"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#writing">Writing</a> › Task 1 workbook</div>
      <h1>Task 1 workbook</h1>
      <p class="muted" style="max-width:70ch">The IELTS Advantage Task 1 method, rebuilt for the screen: one method for all seven question types, the 20-word list, and eight practices with guided steps, answer keys and model answers. Do the steps, then write the full answer in 20 minutes and get it marked.</p>
      <div class="viewswitch">${[["practices", "Practices"], ["method", "The method"], ["words", "Word list"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}">${l}</button>`).join("")}</div>
      <div id="pane"></div></div>`);
    $$(".viewswitch button", wrap).forEach(b => b.onclick = () => go("task1", { tab: b.dataset.tab }));
    const pane = $("#pane", wrap);
    if (tab === "practices") {
      pane.innerHTML = `<div class="testlist" id="list"></div>`;
      const done = IELTS.getAttempts("writing");
      WB().practices.forEach(pr => {
        const st = store()[pr.id] || {}; const stepsDone = Object.keys(st).filter(k => /^s\d/.test(k)).length;
        const last = done.filter(a => a.testId === pr.id).slice(-1)[0];
        const c = el(`<div class="t"><b>Practice ${pr.n} · ${esc(pr.title)}</b> <span class="muted">${esc(pr.kind)}</span><div class="meta">${esc(pr.prompt.split("\n")[0])}</div><div class="meta">${stepsDone ? `${stepsDone} of ${pr.steps.length} steps done` : "Not started"}${last && last.band ? ` · Written: Band ${last.band} (${IELTS.fmtDate(last.date)})` : ""}</div><button class="btn primary">${stepsDone ? "Continue" : "Start"}</button></div>`);
        $("button", c).onclick = () => go("task1-practice", { id: pr.id });
        $("#list", pane).appendChild(c);
      });
    } else pane.innerHTML = hubHtml(tab);
    app.appendChild(wrap);
  });

  route("task1-practice", (app, p) => {
    const pr = WB().practices.find(x => x.id === (p && p.id)); if (!pr) return go("task1");
    app.appendChild(topbar({ title: `Practice ${pr.n} · ${pr.title}`, buttons: [homeBtn()] }));
    const st = store()[pr.id] = store()[pr.id] || {};
    let step = p && p.step != null ? (String(p.step) === "model" ? "model" : (+p.step || 0)) : (st.cur || 0);
    const wrap = el(`<div class="home structures task1wb"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#task1">Task 1 workbook</a> › Practice ${pr.n}</div>
      <h1>Practice ${pr.n} · ${esc(pr.title)}</h1><p class="muted">${esc(pr.lead)}</p>
      <div class="card qcard"><div class="qhead">WRITING TASK 1 <span class="muted">You should spend about 20 minutes on this task.</span></div><div class="prompt">${esc(pr.prompt)}</div><div class="muted" style="margin:6px 0">Write at least 150 words.</div><div class="figure">${pr.svg || ""}${pr.tableHtml || ""}</div></div>
      <div class="stepnav">${pr.steps.map((s, i) => `<button class="${i === step ? "on" : ""} ${st["s" + i] ? "done" : ""}" data-i="${i}">${i + 1}. ${esc(s.title)}</button>`).join("")}<button data-i="model" class="${step === "model" ? "on" : ""}">Model answer</button></div>
      <div id="pane"></div></div>`);
    $$(".stepnav button", wrap).forEach(b => b.onclick = () => go("task1-practice", { id: pr.id, step: b.dataset.i }));
    const pane = $("#pane", wrap);
    const written = IELTS.getAttempts("writing").filter(a => a.testId === pr.id);
    if (step === "model") {
      const ok = written.length || Object.keys(st).some(k => /^s\d/.test(k));
      pane.innerHTML = ok ? `<div class="card"><h3>Model answer <span class="muted">${pr.model.words} words</span></h3><p class="muted">Every model answer has four paragraphs and 150–200 words. This is a possible answer, so your wording can be different: check that you found the same main features and followed the method.</p>${pr.model.paras.map((pg, i) => `<div class="para-row"><div class="pname p${i}">${IELTS.paraIcon(pg.label)}${esc(pg.label)}</div><div class="ptext">${esc(pg.text)}</div></div>`).join("")}
        ${written.length ? `<h3 style="margin-top:18px">Your latest answer <span class="muted">${IELTS.wordCount(written[written.length - 1].texts.task1 || "")} words${written[written.length - 1].band ? " · Band " + written[written.length - 1].band : ""}</span></h3><div class="essay-view">${esc(written[written.length - 1].texts.task1 || "")}</div><div class="row" style="margin-top:8px"><button class="btn" id="open">Open the marking</button></div>` : ""}
        <div class="row" style="margin-top:12px"><button class="btn" id="copy">Copy model answer</button></div></div>`
        : `<div class="card"><h3>Do the steps first</h3><p>The model answer unlocks after you have done at least one step or written the answer. The workbook's own rule: do the task, then check your work.</p><button class="btn primary" id="go0">Start step 1</button></div>`;
      const g0 = $("#go0", pane); if (g0) g0.onclick = () => go("task1-practice", { id: pr.id, step: 0 });
      const cp = $("#copy", pane); if (cp) cp.onclick = () => copyText(pr.model.paras.map(x => x.text).join("\n\n"));
      const op = $("#open", pane); if (op) op.onclick = () => go("writing-mark", { id: written[written.length - 1].id });
    } else {
      const s = pr.steps[step]; const key = "s" + step; const saved = st[key] || {};
      if (s.checklist) {
        const M = WB().method; const ck = saved.ck || {};
        pane.innerHTML = `<div class="card"><h3>${esc(s.title)}</h3><div class="checks">${M.checklist.map((c, i) => `<label class="ck"><input type="checkbox" data-k="${i}" ${ck[i] ? "checked" : ""}> ${esc(c)}</label>`).join("")}</div><p class="muted">Then compare your answer with the model answer.</p><div class="row"><button class="btn primary" id="write">Write the full answer in 20 minutes</button><button class="btn" id="model">Model answer</button></div></div>`;
        $$("input", pane).forEach(c => c.onchange = () => { ck[c.dataset.k] = c.checked; st[key] = { ck, done: true }; save(); });
      } else if (s.write) {
        pane.innerHTML = `<div class="card"><h3>${esc(s.title)}</h3><p>${esc(s.lead || "Write the full answer on the exam screen, under the 20-minute clock, then compare it with the model answer.")}</p><p class="muted">The exam screen shows this chart and question exactly as above. When the time is up your answer is marked on the four criteria, and the marker is told the key features of this chart.</p><div class="row"><button class="btn primary" id="write">Write it now (20 min, timed)</button>${written.length ? `<button class="btn" id="model">Model answer and your answer</button>` : ""}</div>${written.length ? `<p class="muted" style="margin-top:8px">Written ${written.length} time${written.length > 1 ? "s" : ""}; latest ${written[written.length - 1].band ? "Band " + written[written.length - 1].band : "unmarked"}.</p>` : ""}</div>`;
        st[key] = st[key] || {}; if (written.length) { st[key].done = true; save(); }
      } else {
        const vals = saved.vals || [];
        pane.innerHTML = `<div class="card"><h3>${esc(s.title)}</h3>${s.lead ? `<p>${esc(s.lead)}</p>` : ""}
          <div class="fields">${s.fields.map((f, i) => `<label class="fld"><span>${esc(f)}</span>${s.long ? `<textarea rows="4" data-i="${i}">${esc(vals[i] || "")}</textarea>` : `<input type="text" data-i="${i}" value="${esc(vals[i] || "")}">`}</label>`).join("")}</div>
          <div class="row" style="margin-top:10px"><button class="btn primary" id="reveal">${saved.revealed ? "Hide answers" : "Check against the answers"}</button><button class="btn" id="next">Next step</button><span class="muted" id="st"></span></div>
          <div id="ans" class="${saved.revealed ? "" : "hidden"}"><h3 style="margin-top:14px">Answers</h3>${s.answers.map((a, i) => `<div class="akey"><b>${esc(s.fields[i] || "")}</b><div>${esc(a)}</div></div>`).join("")}${s.note ? `<p class="muted">${esc(s.note)}</p>` : ""}</div></div>`;
        const collect = () => { const v = []; $$("[data-i]", pane).forEach(x => v[+x.dataset.i] = x.value); st[key] = Object.assign(st[key] || {}, { vals: v, done: v.some(x => x && x.trim()) }); save(); };
        pane.addEventListener("input", () => { collect(); $("#st", pane).textContent = "Saved"; });
        $("#reveal", pane).onclick = () => { collect(); st[key].revealed = !st[key].revealed; save(); go("task1-practice", { id: pr.id, step }); };
        $("#next", pane).onclick = () => { collect(); st.cur = Math.min(step + 1, pr.steps.length - 1); save(); go("task1-practice", { id: pr.id, step: step + 1 < pr.steps.length ? step + 1 : "model" }); };
      }
      const w = $("#write", pane); if (w) w.onclick = () => go("writing-instr", { testId: pr.id, scope: "T1" });
      const m = $("#model", pane); if (m) m.onclick = () => go("task1-practice", { id: pr.id, step: "model" });
      st.cur = typeof step === "number" ? step : st.cur; save();
    }
    app.appendChild(wrap);
  });
})();
