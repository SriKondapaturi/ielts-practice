// "How to answer": a method page for every Listening and Reading question type, with worked examples and a drill,
// then straight into a real test. Content lives in data/methods-*.js (window.METHODS).
(function () {
  const { route, go, el, $, $$, esc, toast, topbar, state } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };
  const M = () => window.METHODS || { reading: [], listening: [] };
  const find = (mod, type) => (M()[mod] || []).find(m => m.type === type);
  const KEY = "ielts_methods";
  const prog = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const mark = (mod, type, what, val) => { const p = prog(); p[mod + ":" + type] = Object.assign(p[mod + ":" + type] || {}, { [what]: val }); localStorage.setItem(KEY, JSON.stringify(p)); };
  const ORDER = { reading: ["tfng", "ynng", "headings", "matchinfo", "matchfeatures", "endings", "mcq", "mcq-multi", "sentence", "short", "notes", "table", "summary", "summary-box", "flowchart", "diagram"], listening: ["notes", "table", "sentence", "flowchart", "short", "mcq", "mcq-multi", "matchfeatures", "diagram"] };
  const GROUPS = { reading: [["Decide: is it in the text?", ["tfng", "ynng"]], ["Match", ["headings", "matchinfo", "matchfeatures", "endings"]], ["Choose", ["mcq", "mcq-multi", "summary-box"]], ["Complete with words from the passage", ["sentence", "short", "notes", "table", "summary", "flowchart", "diagram"]]], listening: [["Write what you hear", ["notes", "table", "sentence", "flowchart", "short"]], ["Choose", ["mcq", "mcq-multi"]], ["Match and label", ["matchfeatures", "diagram"]]] };
  const Speech = () => window.Speech;

  // How often each type appears across the site's tests (for the "where you'll meet it" line)
  function frequency(mod, type) {
    const tests = mod === "reading" ? (window.READING_TESTS || []) : (window.LISTENING_TESTS || []);
    let n = 0, q = 0; tests.forEach(t => (t.passages || t.parts || []).forEach(ps => ps.questionGroups.forEach(g => { if (g.type === type) { n++; q += (g.range[1] - g.range[0] + 1); } })));
    return { groups: n, questions: q, tests: tests.length };
  }
  function testsWith(mod, type) {
    const tests = mod === "reading" ? (window.READING_TESTS || []) : (window.LISTENING_TESTS || []);
    return tests.filter(t => (t.passages || t.parts || []).some(ps => ps.questionGroups.some(g => g.type === type))).map(t => t.id);
  }

  // ---------- hub ----------
  route("methods", (app, p) => {
    const mod = (p && p.m) === "listening" ? "listening" : "reading";
    app.appendChild(topbar({ title: "How to answer", buttons: [homeBtn()] }));
    const pr = prog();
    const wrap = el(`<div class="home structures methods"><div class="breadcrumb"><a href="#home">Home</a> › How to answer</div>
      <h1>How to answer every question type</h1>
      <p class="muted" style="max-width:72ch">One page per question type: the exact method, the traps, worked examples with the reasoning spelt out, then a short drill. Read the method, do the drill, open a test. Tick a type off once the drill is clean.</p>
      <div class="viewswitch">${[["reading", "Reading"], ["listening", "Listening"], ["writing", "Writing"], ["speaking", "Speaking"]].map(([k, l]) => `<button class="${mod === k ? "on" : ""}" data-m="${k}">${l}</button>`).join("")}</div>
      <div id="pane"></div></div>`);
    $$(".viewswitch button", wrap).forEach(b => b.onclick = () => { if (b.dataset.m === "writing") return go("writing"); if (b.dataset.m === "speaking") return go("speaking"); go("methods", { m: b.dataset.m }); });
    const pane = $("#pane", wrap);
    const entries = M()[mod] || [];
    if (!entries.length) pane.innerHTML = `<div class="card">Method pages for ${mod} are not loaded.</div>`;
    GROUPS[mod].forEach(([gname, types]) => {
      const sec = el(`<div class="section"><h2>${esc(gname)}</h2><div class="testlist"></div></div>`);
      types.forEach(t => {
        const m = find(mod, t); if (!m) return;
        const st = pr[mod + ":" + t] || {}; const f = frequency(mod, t);
        const c = el(`<div class="t ${st.drill ? "done" : ""}"><b>${esc(m.name)}</b> ${st.drill ? `<span class="tag ok">drill ${st.drill}</span>` : ""}<div class="meta">${esc(m.inShort || "")}</div><div class="meta">${f.questions} questions across ${f.groups} sets in the ${f.tests} tests</div><button class="btn primary">${st.read ? "Open again" : "Learn the method"}</button></div>`);
        $("button", c).onclick = () => go("method", { m: mod, t });
        $(".testlist", sec).appendChild(c);
      });
      pane.appendChild(sec);
    });
    app.appendChild(wrap);
  });

  // ---------- one type ----------
  function exampleHtml(mod, ex, i) {
    const listen = mod === "listening";
    return `<div class="card example"><h3>${esc(ex.title || "Worked example " + (i + 1))}</h3>
      ${listen ? `<div class="row"><button class="btn primary" data-play="${i}">Play the recording</button><button class="btn" data-transcript="${i}">Show transcript</button><span class="muted" data-stat="${i}"></span></div><div class="transcript hidden" data-tr="${i}">${(ex.script || []).map(([s, t]) => `<p><b>${esc((ex.speakers[s] || {}).name || s)}:</b> ${esc(t)}</p>`).join("")}</div>` : `<div class="extract">${esc(ex.text || "")}</div>`}
      <div class="qbox">${esc(ex.task || "").replace(/\n/g, "<br>")}</div>
      <details class="walk"><summary>Show the answer and the reasoning</summary><div class="answer">Answer: <b>${esc(Array.isArray(ex.answer) ? ex.answer.join(" / ") : ex.answer)}</b></div><ol class="method">${(ex.walkthrough || []).map(s => `<li>${esc(s)}</li>`).join("")}</ol></details></div>`;
  }

  route("method", (app, p) => {
    const mod = p.m === "listening" ? "listening" : "reading"; const m = find(mod, p.t); if (!m) return go("methods", { m: mod });
    app.appendChild(topbar({ title: m.name, buttons: [homeBtn()] }));
    mark(mod, m.type, "read", true);
    const order = ORDER[mod].filter(t => find(mod, t)); const idx = order.indexOf(m.type);
    const st = prog()[mod + ":" + m.type] || {};
    const tests = testsWith(mod, m.type);
    const wrap = el(`<div class="home structures methods methodpage"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#methods" id="bc">How to answer</a> › ${esc(m.name)}</div>
      <h1>${esc(m.name)} <span class="muted" style="font-size:15px;font-weight:500">${mod === "reading" ? "Reading" : "Listening"}</span></h1>
      <p class="lead">${esc(m.inShort || "")}</p>
      <div class="card"><div class="instrline">${esc(m.instruction || "")}</div><p>${esc(m.looksLike || "")}</p></div>
      <div class="card"><h3>The method</h3><ol class="method big">${(m.steps || []).map(([h, b]) => `<li><b>${esc(h)}</b><div>${esc(b)}</div></li>`).join("")}</ol>${m.timing ? `<p class="muted"><b>Time:</b> ${esc(m.timing)}</p>` : ""}${m.grammar ? `<p class="muted"><b>Form:</b> ${esc(m.grammar)}</p>` : ""}</div>
      <div class="card"><h3>The traps</h3><div class="killers">${(m.traps || []).map(([h, b]) => `<div><b>${esc(h)}</b><span>${esc(b)}</span></div>`).join("")}</div></div>
      <h2>Worked examples</h2>
      <div id="examples">${(m.examples || []).map((ex, i) => exampleHtml(mod, ex, i)).join("")}</div>
      <div class="card next"><h3>Now practise it</h3><p>${(m.drill && m.drill.items || []).length} items with an explanation after each one. ${st.drill ? `Your last run: ${st.drill}.` : ""}</p><div class="row"><button class="btn primary" id="drill">Start the drill</button>${tests.length ? `<button class="btn" id="test">Take a test with this type</button>` : ""}</div>${m.testTip ? `<p class="muted" style="margin-top:8px"><b>In the test:</b> ${esc(m.testTip)}</p>` : ""}</div>
      <div class="row pager">${idx > 0 ? `<button class="btn" id="prev">‹ ${esc(find(mod, order[idx - 1]).name)}</button>` : ""}<span style="flex:1"></span>${idx < order.length - 1 ? `<button class="btn" id="nxt">${esc(find(mod, order[idx + 1]).name)} ›</button>` : ""}</div></div>`);
    $("#bc", wrap).onclick = e => { e.preventDefault(); go("methods", { m: mod }); };
    $$("[data-transcript]", wrap).forEach(b => b.onclick = () => { const tr = $(`[data-tr="${b.dataset.transcript}"]`, wrap); tr.classList.toggle("hidden"); b.textContent = tr.classList.contains("hidden") ? "Show transcript" : "Hide transcript"; });
    $$("[data-play]", wrap).forEach(b => b.onclick = async () => {
      const ex = m.examples[+b.dataset.play]; const stat = $(`[data-stat="${b.dataset.play}"]`, wrap);
      const S = Speech(); if (!S || !("speechSynthesis" in window)) { stat.textContent = "No speech voices here: read the transcript."; return; }
      b.disabled = true; await S.init(); const asg = S.assign(ex.speakers); stat.textContent = "Playing…"; const ab = { aborted: false }; state.cleanup = () => { S.stop(); ab.aborted = true; };
      for (const [s, t] of ex.script) { if (ab.aborted) return; await S.speak(t, asg[s]); }
      stat.textContent = "Finished."; b.disabled = false;
    });
    $("#drill", wrap).onclick = () => go("method-drill", { m: mod, t: m.type });
    const tb = $("#test", wrap); if (tb) tb.onclick = () => go(mod, { view: "full" });
    const pv = $("#prev", wrap); if (pv) pv.onclick = () => go("method", { m: mod, t: order[idx - 1] });
    const nx = $("#nxt", wrap); if (nx) nx.onclick = () => go("method", { m: mod, t: order[idx + 1] });
    app.appendChild(wrap);
  });

  // ---------- drill ----------
  const norm = s => String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'£$€.:%\/ -]/g, " ").replace(/\s+/g, " ").trim();
  route("method-drill", (app, p) => {
    const mod = p.m === "listening" ? "listening" : "reading"; const m = find(mod, p.t); if (!m || !m.drill) return go("methods", { m: mod });
    const d = m.drill; const listen = mod === "listening";
    const S = Speech(); let ab = null; state.cleanup = () => { if (S) S.stop(); if (ab) ab.aborted = true; };
    const stimulus = (item, node) => {
      if (!listen) return `<div class="extract">${esc(item.text || "")}</div>`;
      return `<div class="row" style="margin:6px 0"><button class="btn primary" id="play">Play the recording</button><span class="muted" id="pstat">Read the task first, then play. It plays once.</span></div><div class="transcript hidden" id="tr">${(item.script || []).map(([s, t]) => `<p><b>${esc((item.speakers[s] || {}).name || s)}:</b> ${esc(t)}</p>`).join("")}</div>`;
    };
    const wirePlay = (item, node) => {
      const pb = $("#play", node); if (!pb) return;
      pb.onclick = async () => { pb.disabled = true; if (!S || !("speechSynthesis" in window)) { $("#pstat", node).textContent = "No speech voices here: read the transcript."; $("#tr", node).classList.remove("hidden"); return; } await S.init(); const asg = S.assign(item.speakers); ab = { aborted: false }; $("#pstat", node).textContent = "Playing…"; for (const [s, t] of item.script) { if (ab.aborted) return; await S.speak(t, asg[s]); } $("#pstat", node).textContent = "Finished. Answer now."; };
    };
    const afterHtml = (item) => `${item.why ? `<p>${esc(item.why)}</p>` : ""}${item.trap ? `<p class="trap"><b>Trap:</b> ${esc(item.trap)}</p>` : ""}${listen ? `<details><summary>Transcript</summary><div class="transcript">${(item.script || []).map(([s, t]) => `<p><b>${esc((item.speakers[s] || {}).name || s)}:</b> ${esc(t)}</p>`).join("")}</div></details>` : ""}`;
    IELTS.runDrill(app, {
      id: "method:" + mod + ":" + m.type, title: m.name + " · drill", method: (m.steps || []).slice(0, 4), items: d.items, shuffle: false, back: mod, backLabel: mod === "reading" ? "Reading tests" : "Listening tests",
      onDone: (score, total) => mark(mod, m.type, "drill", `${score}/${total}`),
      render(item, i, cb) {
        let node;
        if (d.kind === "tfng" || d.kind === "ynng") {
          const opts = d.kind === "ynng" ? ["YES", "NO", "NOT GIVEN"] : ["TRUE", "FALSE", "NOT GIVEN"];
          node = el(`<div class="item">${stimulus(item)}<div class="stmt">${esc(item.statement || item.task || "")}</div><div class="row opts">${opts.map(o => `<button class="btn opt" data-v="${o}">${o}</button>`).join("")}</div></div>`);
          $$("button.opt", node).forEach(b => b.onclick = () => { b.classList.add("picked"); cb(b.dataset.v); });
        } else if (d.kind === "choice") {
          node = el(`<div class="item">${stimulus(item)}<div class="stmt">${esc(item.task || "").replace(/\n/g, "<br>")}</div><div class="hopts">${(item.options || []).map((o, k) => `<button class="btn opt" data-v="${k}">${esc(o)}</button>`).join("")}</div></div>`);
          $$("button.opt", node).forEach(b => b.onclick = () => { b.classList.add("picked"); cb(+b.dataset.v); });
        } else if (d.kind === "match") {
          const letters = Object.keys(item.options || {});
          node = el(`<div class="item">${stimulus(item)}<div class="lopts">${letters.map(L => `<div><b>${L}</b> ${esc(item.options[L])}</div>`).join("")}</div><div class="lmatch">${(item.names || []).map((n, k) => `<div class="opt"><span>${esc(n)}</span><select data-k="${k}"><option value=""></option>${letters.map(L => `<option value="${L}">${L}</option>`).join("")}</select></div>`).join("")}</div><div class="row"><button class="btn primary" id="check">Check answers</button></div></div>`);
          $("#check", node).onclick = () => { $("#check", node).disabled = true; cb($$("select", node).map(s => s.value)); };
        } else {
          node = el(`<div class="item">${stimulus(item)}<div class="stmt">${esc(item.task || "").replace(/\n/g, "<br>")}</div>${item.limit ? `<div class="muted small">${esc(item.limit)}</div>` : ""}<div class="row" style="margin:8px 0"><input type="text" id="ans" autocomplete="off" placeholder="Your answer" style="font:inherit;font-size:16px;padding:8px 10px;border:1px solid var(--bl-hair);border-radius:8px;min-width:240px"><button class="btn primary" id="check">Check</button></div></div>`);
          const inp = $("#ans", node); $("#check", node).onclick = () => { $("#check", node).disabled = true; inp.disabled = true; cb(inp.value); }; inp.onkeydown = e => { if (e.key === "Enter") $("#check", node).click(); };
        }
        wirePlay(item, node);
        return node;
      },
      check(item, given) {
        if (d.kind === "tfng" || d.kind === "ynng") return { correct: given === item.answer, answerText: item.answer, html: afterHtml(item) };
        if (d.kind === "choice") return { correct: given === item.answer, answerText: item.options[item.answer], html: afterHtml(item) };
        if (d.kind === "match") { const hits = given.filter((g, k) => g === item.answers[k]).length; const rows = item.names.map((n, k) => `<li><b>${esc(n)}</b>: ${item.answers[k]} ${given[k] === item.answers[k] ? "✓" : `✗ (you chose ${esc(given[k] || "nothing")})`} <span class="muted">${esc((item.why || [])[k] || "")}</span></li>`).join(""); return { correct: hits === item.answers.length, answerText: item.answers.join(", "), html: `<p>${hits} of ${item.answers.length} right.</p><ul class="trap">${rows}</ul>${afterHtml(Object.assign({}, item, { why: null }))}` }; }
        const answers = Array.isArray(item.answer) ? item.answer : [item.answer]; const g = norm(given);
        const correct = answers.some(a => norm(a) === g);
        return { correct, answerText: answers[0], html: `${given && !correct && answers.some(a => norm(a).replace(/[^a-z0-9]/g, "") === g.replace(/[^a-z0-9]/g, "")) ? "<p><b>Right idea, wrong form.</b> Check the spelling, the number of words, or the hyphen.</p>" : ""}${afterHtml(item)}` };
      }
    });
  });

  // Links other pages can use
  IELTS.hasMethod = (mod, type) => !!find(mod, type);
  IELTS.methodsForTest = (mod, test) => { const types = []; (test.passages || test.parts || []).forEach(ps => ps.questionGroups.forEach(g => { if (!types.includes(g.type)) types.push(g.type); })); return types.filter(t => find(mod, t)).map(t => [t, find(mod, t).name]); };
})();
