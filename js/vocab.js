// Daily words: ten new words a day from the bank, plus a recap drill of earlier words on a spaced schedule.
(function () {
  const { route, go, el, $, $$, esc, toast, topbar, copyText } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };
  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = (d, n) => { const x = new Date(d + "T00:00:00"); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
  const INTERVALS = [1, 3, 7, 14, 30];
  const bank = () => (window.VOCAB || []).concat((IELTS.settings.vocab && IELTS.settings.vocab.custom) || []);
  const V = () => { const s = IELTS.settings; if (!s.vocab) s.vocab = { pos: 1, start: today(), words: {}, custom: [], days: {} }; return s.vocab; };
  const save = () => IELTS.saveSettings();
  const sets = () => { const m = {}; bank().forEach(w => { (m[w.set] = m[w.set] || []).push(w); }); return m; };
  const setCount = () => Math.max(...Object.keys(sets()).map(Number), 0);
  const todaySet = () => { const v = V(); const d = v.days[today()]; const n = d ? d.set : v.pos; return { n, words: sets()[n] || [] }; };
  const due = () => { const v = V(); const t = today(); return bank().filter(w => v.words[w.w] && v.words[w.w].due && v.words[w.w].due <= t && !(v.days[t] && v.days[t].set === w.set)); };
  const learnedCount = () => Object.keys(V().words).length;

  function card(w, full) {
    return `<div class="vcard"><div class="vhead"><b>${esc(w.w)}</b> <span class="muted">${esc(w.pos || "")}</span><span class="tag">${esc(w.topic || "")}</span></div>
      <div class="vmean">${esc(w.meaning)}</div>
      <div class="vex">“${esc(w.example)}”</div>
      ${full ? `<div class="vrow">${w.syn && w.syn.length ? `<span><b>Also:</b> ${esc(w.syn.join(", "))}</span>` : ""}${w.coll && w.coll.length ? `<span><b>Goes with:</b> ${esc(w.coll.join(" · "))}</span>` : ""}</div>${w.trap ? `<div class="vtrap">${esc(w.trap)}</div>` : ""}` : ""}</div>`;
  }

  route("vocab", (app, p) => {
    app.appendChild(topbar({ title: "Daily words", buttons: [homeBtn()] }));
    const v = V(); const tab = (p && p.tab) || "today";
    const ts = todaySet(); const dueList = due();
    const wrap = el(`<div class="home structures vocab"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#writing">Writing</a> › Daily words</div>
      <h1>Daily words</h1>
      <p class="muted" style="max-width:70ch">Ten new words a day, each with its meaning, an essay sentence, what it goes with and the usual trap. The next day they come back in the recap drill, then again after 3, 7, 14 and 30 days until you know them. ${learnedCount()} of ${bank().length} words started.</p>
      <div class="viewswitch">${[["today", `Today's 10${ts.words.length ? " · " + esc(ts.words[0].topic) : ""}`], ["recap", `Recap drill${dueList.length ? " · " + dueList.length + " due" : ""}`], ["all", "All words"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}">${l}</button>`).join("")}</div>
      <div id="pane"></div></div>`);
    $$(".viewswitch button", wrap).forEach(b => b.onclick = () => go("vocab", { tab: b.dataset.tab }));
    const pane = $("#pane", wrap);

    if (tab === "today") {
      const done = v.days[today()] && v.days[today()].done;
      if (!ts.words.length) pane.innerHTML = `<div class="card"><b>You have been through the whole bank.</b><div class="muted">The recap drill keeps the words coming back. Add your own words under All words.</div></div>`;
      else pane.innerHTML = `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Set ${ts.n} · ${esc(ts.words[0].topic)}</h3><span class="muted">${done ? "Done today" : "Read each one, say the example aloud, then press Done"}</span></div>
        <div class="vgrid">${ts.words.map(w => card(w, true)).join("")}</div>
        <div class="row" style="margin-top:12px"><button class="btn primary" id="done" ${done ? "disabled" : ""}>${done ? "Done: these come back tomorrow" : "Done with today's 10"}</button><button class="btn" id="copy">Copy the list</button>${dueList.length ? `<button class="btn" id="torecap">Recap drill (${dueList.length} due)</button>` : ""}</div>
        <p class="muted" style="margin-top:8px">Use three of them in today's essay. A word you have written once is a word you own.</p></div>`;
      const d = $("#done", pane); if (d) d.onclick = () => { const t = today(); ts.words.forEach(w => { if (!v.words[w.w]) v.words[w.w] = { box: 0, due: addDays(t, 1), seen: t }; }); v.days[t] = { set: ts.n, done: true }; if (v.pos === ts.n) v.pos = ts.n + 1; save(); toast("Saved. Tomorrow's recap will test these ten."); go("vocab", { tab: "today" }); };
      const c = $("#copy", pane); if (c) c.onclick = () => copyText(ts.words.map(w => `${w.w} (${w.pos}): ${w.meaning}\n  e.g. ${w.example}`).join("\n"));
      const r = $("#torecap", pane); if (r) r.onclick = () => go("vocab", { tab: "recap" });
    }

    if (tab === "recap") {
      if (!dueList.length) pane.innerHTML = `<div class="card"><b>Nothing due right now.</b><div class="muted">${learnedCount() ? "Come back tomorrow: yesterday's words are due the next day, then after 3, 7, 14 and 30 days." : "Do today's ten first; they come back here tomorrow."}</div></div>`;
      else {
        const list = dueList.slice().sort((a, b) => (v.words[a.w].due < v.words[b.w].due ? -1 : 1)).slice(0, 30);
        let i = 0, right = 0; const results = [];
        pane.innerHTML = `<div class="card"><div class="drill-head"><span id="pos"></span><span id="sc"></span></div><div id="stage"></div></div>`;
        const stage = $("#stage", pane);
        const finish = () => {
          $("#pos", pane).textContent = "Finished";
          stage.innerHTML = `<div class="done"><div class="big">${right} / ${list.length}</div><p>${right === list.length ? "All of them. They move further out in the schedule." : "The ones you missed come back tomorrow; the rest move further out."}</p><ul class="plain">${results.map(([w, ok]) => `<li>${ok ? "✓" : "✗"} <b>${esc(w.w)}</b> <span class="muted">${esc(w.meaning)}</span></li>`).join("")}</ul><div class="row"><a class="btn primary" href="#vocab">Today's words</a></div></div>`;
        };
        const paint = () => {
          if (i >= list.length) return finish();
          const w = list[i]; $("#pos", pane).textContent = `Word ${i + 1} of ${list.length}`; $("#sc", pane).textContent = i ? `${right} right so far` : "";
          const blank = w.example.replace(new RegExp("\\b" + w.w.split(" ")[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*", "i"), m => "_".repeat(Math.max(4, m.length)));
          stage.innerHTML = `<div class="item"><div class="muted small">${esc(w.topic || "")} · ${esc(w.pos || "")} · starts with “${esc(w.w[0])}”</div>
            <div class="vmean" style="font-size:17px;margin:8px 0">${esc(w.meaning)}</div><div class="vex">“${esc(blank)}”</div>
            <div class="row" style="margin:10px 0"><input type="text" id="guess" placeholder="Type the word" autocomplete="off" style="font:inherit;font-size:16px;padding:8px 10px;border:1px solid var(--bl-hair);border-radius:8px;min-width:220px"><button class="btn primary" id="check">Check</button><button class="btn" id="show">Show me</button></div>
            <div id="fb"></div></div>`;
          const g = $("#guess", stage); g.focus();
          const reveal = (auto) => {
            const typed = g.value.trim().toLowerCase(); const ok = auto != null ? auto : (typed === w.w.toLowerCase() || (typed.length > 3 && w.w.toLowerCase().startsWith(typed)));
            $("#check", stage).disabled = true; $("#show", stage).disabled = true; g.disabled = true;
            $("#fb", stage).innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><div class="verdict">${ok ? "Yes." : "It was:"} <b>${esc(w.w)}</b></div>${card(w, true)}<div class="row" style="margin-top:10px">${ok ? `<button class="btn primary" id="next">Next</button>` : `<span class="muted">Did you know it before you saw it?</span><button class="btn" id="knew">I knew it</button><button class="btn primary" id="next">Not yet</button>`}</div></div>`;
            const grade = (known) => { const rec = v.words[w.w] || (v.words[w.w] = { box: 0 }); if (known) { rec.box = Math.min((rec.box || 0) + 1, INTERVALS.length - 1); right++; } else rec.box = 0; rec.due = addDays(today(), INTERVALS[rec.box]); rec.seen = today(); results.push([w, known]); save(); i++; paint(); };
            $("#next", stage).onclick = () => grade(ok); const k = $("#knew", stage); if (k) k.onclick = () => grade(true);
          };
          $("#check", stage).onclick = () => reveal(); g.onkeydown = e => { if (e.key === "Enter") reveal(); }; $("#show", stage).onclick = () => reveal(false);
        };
        paint();
      }
    }

    if (tab === "all") {
      const S = sets(); const q = (p && p.q) || "";
      pane.innerHTML = `<div class="card"><div class="row"><input type="text" id="q" placeholder="Search a word or meaning" value="${esc(q)}" style="font:inherit;padding:8px 10px;border:1px solid var(--bl-hair);border-radius:8px;flex:1"><button class="btn" id="add">Add my own word</button></div>
        <div id="addbox" class="hidden" style="margin-top:10px"><div class="fields"><label class="fld"><span>Word</span><input id="nw"></label><label class="fld"><span>Meaning</span><input id="nm"></label><label class="fld"><span>Example sentence</span><input id="ne"></label><label class="fld"><span>Synonyms (comma separated)</span><input id="ns"></label><label class="fld"><span>Topic</span><input id="nt" value="My words"></label></div><div class="row" style="margin-top:8px"><button class="btn primary" id="saveword">Save word</button></div></div></div>
        <div id="sets"></div>`;
      const box = $("#sets", pane);
      const paintSets = (filter) => {
        box.innerHTML = "";
        Object.keys(S).map(Number).sort((a, b) => a - b).forEach(n => {
          const ws = S[n].filter(w => !filter || (w.w + " " + w.meaning + " " + (w.syn || []).join(" ")).toLowerCase().includes(filter.toLowerCase()));
          if (!ws.length) return;
          const started = ws.filter(w => v.words[w.w]).length;
          const d = el(`<details class="card" ${filter ? "open" : ""}><summary><b>Set ${n} · ${esc(ws[0].topic)}</b> <span class="muted">${started}/${S[n].length} started${n === ts.n ? " · today" : ""}</span></summary><div class="vlist">${ws.map(w => `<div class="vline"><b>${esc(w.w)}</b> <span class="muted">${esc(w.pos || "")}</span> ${esc(w.meaning)}${v.words[w.w] ? ` <span class="tag">box ${(v.words[w.w].box || 0) + 1}</span>` : ""}</div>`).join("")}</div></details>`);
          box.appendChild(d);
        });
      };
      paintSets(q);
      $("#q", pane).oninput = e => paintSets(e.target.value);
      $("#add", pane).onclick = () => $("#addbox", pane).classList.toggle("hidden");
      $("#saveword", pane).onclick = () => { const w = $("#nw", pane).value.trim(); if (!w) return toast("Type the word"); v.custom = v.custom || []; v.custom.push({ set: 100 + Math.floor(v.custom.length / 10), topic: $("#nt", pane).value.trim() || "My words", w: w.toLowerCase(), pos: "", meaning: $("#nm", pane).value.trim(), example: $("#ne", pane).value.trim(), syn: $("#ns", pane).value.split(",").map(x => x.trim()).filter(Boolean), coll: [] }); v.words[w.toLowerCase()] = { box: 0, due: addDays(today(), 1), seen: today() }; save(); toast("Added; it comes up in tomorrow's recap"); go("vocab", { tab: "all" }); };
    }
    app.appendChild(wrap);
  });

  IELTS.vocabSummary = () => { const v = IELTS.settings.vocab; if (!v) return null; const ts = todaySet(); return { learned: learnedCount(), due: due().length, todayDone: !!(v.days[today()] && v.days[today()].done), setTopic: ts.words[0] ? ts.words[0].topic : "" }; };
})();
