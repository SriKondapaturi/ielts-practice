// Band 8 model answers for the Writing tests and planner prompts, behind a "try it yourself first" gate.
// Rule set by Govardhana: a full model answer is limited to two per day; a single paragraph (introduction, one body
// paragraph, the overview) is free, because she may only need to see how one part is built.
(function () {
  const { route, go, el, $, $$, esc, toast, modal, topbar, copyText, wordCount, fmtDate } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };
  const DAILY = 2;
  const today = () => new Date().toISOString().slice(0, 10);
  const usage = () => { const s = IELTS.settings; if (!s.modelUse || s.modelUse.date !== today()) s.modelUse = { date: today(), count: 0, keys: [] }; return s.modelUse; };
  const left = () => Math.max(0, DAILY - usage().count);
  const unlocked = key => usage().keys.includes(key);
  const get = key => (window.MODEL_ANSWERS || {})[key];

  // Which model answers exist for an attempt or a test
  function keysFor(a) {
    const out = [];
    if (!a) return out;
    if (a.testId && /^W\d+$/.test(a.testId)) { if (a.scope !== "T2") out.push([a.testId + ":T1", "Task 1"]); if (a.scope !== "T1") out.push([a.testId + ":T2", "Task 2"]); }
    if (a.testId === "CUSTOM" || a.customPrompt) { const i = (IELTS.PLAN_PROMPTS || []).findIndex(x => x[1] === (a.customPrompt || "")); if (i >= 0) out.push(["PLAN:" + i, "Task 2"]); }
    return out.filter(([k]) => get(k));
  }

  // The gate: ask what she needs before showing anything
  async function offer(key, opts) {
    const m = get(key); if (!m) return toast("No model answer for this one yet.");
    const t1 = key.endsWith(":T1");
    const partLabels = t1 ? [["0", "Just the introduction sentence"], ["1", "Just the overview"], ["2", "One details paragraph"]] : [["0", "Just the introduction"], ["1", "One body paragraph"], ["3", "Just the conclusion"]];
    const n = left(); const already = unlocked(key);
    const html = `<h2>Band 8 model answer</h2><p>Seeing the model before you write makes the practice easier than the exam. What do you need right now?</p>
      <div class="modelopts">${partLabels.map(([v, l]) => `<button class="btn" data-part="${v}">${l}</button>`).join("")}
      <button class="btn primary" data-part="all" ${!already && !n ? "disabled" : ""}>The whole answer, to study the structure${already ? "" : ` (${n} of ${DAILY} left today)`}</button></div>
      <p class="muted" style="margin-top:8px">${already ? "You opened this one today, so it stays open." : n ? "A single paragraph is always free. Two whole answers a day: that limit is there so the model stays a guide, not a crutch." : "Today's two whole answers are used. Single paragraphs are still free; the full answers come back tomorrow."}</p>`;
    const root = $("#modal-root");
    const bg = el(`<div class="modal-bg"><div class="modal">${html}<div class="acts"><button class="btn" id="later">Later: I'll write mine first</button></div></div></div>`);
    $("#later", bg).onclick = () => root.innerHTML = "";
    $$("[data-part]", bg).forEach(b => b.onclick = () => {
      const part = b.dataset.part; root.innerHTML = "";
      if (part === "all" && !already) { const u = usage(); u.count++; u.keys.push(key); IELTS.saveSettings(); }
      go("model-answer", Object.assign({ key, part }, opts || {}));
    });
    root.innerHTML = ""; root.appendChild(bg);
  }

  route("model-answer", (app, p) => {
    const m = get(p.key); if (!m) return go("writing");
    const t1 = p.key.endsWith(":T1");
    const full = p.part === "all" && unlocked(p.key);
    const partIdx = full ? null : Math.min(+p.part || 0, m.paras.length - 1);
    const title = p.key.startsWith("PLAN:") ? "Planner prompt" : p.key.replace(":T1", " · Task 1").replace(":T2", " · Task 2").replace(/^W(\d+)/, "Writing Test $1");
    const prompt = p.key.startsWith("PLAN:") ? (IELTS.PLAN_PROMPTS || [])[+p.key.slice(5)][1] : (() => { const t = (window.WRITING_TESTS || []).find(x => x.id === p.key.split(":")[0]); return t ? (t1 ? t.task1.prompt.split("\n")[0] : t.task2.prompt) : ""; })();
    const mine = p.attempt ? IELTS.getAttempts("writing").find(a => a.id === p.attempt) : null;
    app.appendChild(topbar({ title: "Band 8 model answer", buttons: [homeBtn()] }));
    const wrap = el(`<div class="home structures modelpage"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#writing">Writing</a> › Model answer</div>
      <h1>${esc(title)} <span class="muted" style="font-size:16px;font-weight:500">${m.type ? esc(m.type) + " · " : ""}${m.words} words</span></h1>
      <div class="card qbox">${esc(prompt)}</div>
      ${full ? `<div class="card"><h3>The plan it was written from</h3><ul class="plain">${(m.plan || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      <div class="card"><h3>${full ? "The answer, paragraph by paragraph" : esc(m.paras[partIdx].label)}</h3>
        ${m.paras.map((pg, i) => full || i === partIdx ? `<div class="para-row"><div class="pname p${i}">${IELTS.paraIcon(pg.label)}${esc(pg.label)}</div><div class="ptext"><div class="mtext">${esc(pg.text)}</div><div class="mnote"><b>What it does:</b> ${esc(pg.note || "")}${pg.steal && pg.steal.length ? `<div class="steal">Worth borrowing: ${pg.steal.map(s => `<span class="tag">${esc(s)}</span>`).join(" ")}</div>` : ""}</div></div></div>` : "").join("")}
        ${full ? "" : `<div class="row" style="margin-top:12px"><button class="btn" id="other">Show a different paragraph</button><button class="btn primary" id="all" ${left() || unlocked(p.key) ? "" : "disabled"}>The whole answer${unlocked(p.key) ? "" : ` (${left()} of ${DAILY} left today)`}</button></div>`}
      </div>
      ${full ? `<p class="muted" style="font-size:13px">Examples and figures in model answers are illustrative, as in exam writing: use the technique, not the statistics.</p><div class="card"><h3>Why this is Band 8</h3>${Object.entries(m.why || {}).map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join("")}</div>` : ""}
      ${mine && mine.texts ? `<div class="card"><h3>Your answer, for comparison <span class="muted">${wordCount((t1 ? mine.texts.task1 : mine.texts.task2) || "")} words${mine.band ? " · Band " + mine.band : ""}</span></h3><div class="essay-view">${esc((t1 ? mine.texts.task1 : mine.texts.task2) || "(empty)")}</div></div>` : ""}
      <div class="row"><button class="btn" id="copy">Copy ${full ? "the model answer" : "this paragraph"}</button><a class="btn" href="#writing">Back to Writing</a></div></div>`);
    const o = $("#other", wrap); if (o) o.onclick = () => offer(p.key, { attempt: p.attempt });
    const al = $("#all", wrap); if (al) al.onclick = () => { if (!unlocked(p.key)) { if (!left()) return; const u = usage(); u.count++; u.keys.push(p.key); IELTS.saveSettings(); } go("model-answer", { key: p.key, part: "all", attempt: p.attempt }); };
    $("#copy", wrap).onclick = () => copyText(full ? m.paras.map(x => x.text).join("\n\n") : m.paras[partIdx].text);
    app.appendChild(wrap);
  });

  // A small button to drop onto other pages
  function button(key, opts, label) { if (!get(key)) return null; const b = el(`<button class="btn modelbtn">${esc(label || "See a Band 8 model answer")}</button>`); b.onclick = () => offer(key, opts); return b; }
  IELTS.models = { offer, button, keysFor, get, left, DAILY };
})();
