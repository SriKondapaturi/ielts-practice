// "Coach me in Claude": a compact progress brief for Claude chat, so it can coach her from real data.
(function () {
  const { el, $, esc, toast, copyText, fmtDate } = IELTS;
  const avg = xs => xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null;
  const TYPE = () => (window.Questions && Questions.TYPE_LABEL) || {};

  function brief() {
    const s = IELTS.settings; const all = IELTS.getAttempts();
    const days = Math.max(0, Math.ceil((IELTS.EXAM_DATE - Date.now()) / 86400000));
    const L = [];
    L.push(`You are my personal IELTS Academic coach. I am ${s.name || "the candidate"}; my Speaking test is on ${IELTS.SPEAKING_DATE.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} at 2:40 pm and my Listening, Reading and Writing exam is on ${IELTS.EXAM_DATE.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} from 5 to 8 pm (${days} days away) and my target is ${IELTS.targetsText()}. Below is my real progress exported from my practice website (Band 8). Use it: relate what I say to my actual numbers, weak question types and corrections; be specific, not generic; do not repeat advice I have already been given unless I am still making the mistake. Start by asking me what I want to do in this session (speaking practice as the examiner, marking a piece of writing, vocabulary, or questions), then coach me from the data. Keep answers short unless I ask for detail.`);
    L.push("");
    L.push(`PROGRESS SUMMARY (exported ${new Date().toLocaleDateString("en-GB")})`);
    [["listening", "Listening"], ["reading", "Reading"], ["writing", "Writing"], ["speaking", "Speaking"]].forEach(([m, name]) => {
      const at = all.filter(a => a.module === m && a.band); if (!at.length) { L.push(`${name}: no marked attempts yet.`); return; }
      const bands = at.map(a => a.band); const last3 = bands.slice(-3);
      L.push(`${name}: ${at.length} marked attempts; latest ${bands[bands.length - 1]} (${fmtDate(at[at.length - 1].date)}), best ${Math.max(...bands)}, average of last three ${avg(last3)}; target ${IELTS.TARGETS[m]}.`);
    });
    // question types
    const byType = {}; all.filter(a => (a.module === "reading" || a.module === "listening") && a.byType).forEach(a => Object.entries(a.byType).forEach(([k, v]) => { const key = a.module + "|" + k; byType[key] = byType[key] || { c: 0, t: 0 }; byType[key].c += v.correct; byType[key].t += v.total; }));
    const weak = Object.entries(byType).filter(([k, v]) => v.t >= 6).map(([k, v]) => [k, Math.round(100 * v.c / v.t), v]).sort((a, b) => a[1] - b[1]).slice(0, 6);
    if (weak.length) L.push("Weakest question types (accuracy across all attempts): " + weak.map(([k, pct, v]) => `${k.split("|")[0]} ${k.split("|")[1]} ${pct}% (${v.c}/${v.t})`).join("; ") + ".");
    // writing
    const wr = all.filter(a => a.module === "writing" && a.criteria);
    if (wr.length) {
      const crit = {}; ["TA", "CC", "LR", "GRA"].forEach(k => crit[k] = avg(wr.map(a => a.criteria[k]).filter(x => x > 0)));
      L.push(`Writing criteria averages: TA/TR ${crit.TA}, CC ${crit.CC}, LR ${crit.LR}, GRA ${crit.GRA}. Weakest: ${Object.entries(crit).filter(([k, v]) => v).sort((a, b) => a[1] - b[1])[0][0]}.`);
      const corr = []; wr.slice(-5).forEach(a => (a.marking && a.marking.tasks || []).forEach(tk => (tk.corrections || []).forEach(c => corr.push(`"${c.original}" -> "${c.corrected}"${c.note ? " (" + c.note + ")" : ""}`))));
      if (corr.length) L.push("Recent writing corrections (last five marked pieces):\n- " + corr.slice(-15).join("\n- "));
      const pri = wr.slice(-3).map(a => a.marking && a.marking.priority).filter(Boolean); if (pri.length) L.push("Examiner priorities from the last marked pieces: " + pri.join(" | "));
    }
    if (IELTS.writingCats) { // average band per Task 1 figure type and Task 2 essay type
      const wc = IELTS.writingCats; const wa = all.filter(a => a.module === "writing" && a.band != null);
      [[1, "Task 1 by figure type"], [2, "Task 2 by essay type"]].forEach(([task, label]) => {
        const items = task === 1 ? wc.task1Items() : wc.task2Items(); const cats = task === 1 ? wc.T1_CATS : wc.T2_CATS; const key = x => task === 1 ? x.kind : x.cat;
        const rows = cats.map(([id, name]) => { const bands = []; wa.forEach(a => { if (a.scope === (task === 1 ? "T2" : "T1") || /^drill/.test(a.scope || "")) return; const it = items.find(x => key(x) === id && x.id === a.testId && (x.id !== "CUSTOM" || (x.custom && x.custom.prompt === a.customPrompt))); if (!it) return; const tk = ((a.marking || {}).tasks || []).find(t => String(t.task) === String(task)); const b = tk && tk.overall != null ? tk.overall : (a.scope !== "full" ? a.band : null); if (b != null) bands.push(+b); }); return bands.length ? `${name} ${(bands.reduce((x, y) => x + y, 0) / bands.length).toFixed(1)} (${bands.length})` : null; }).filter(Boolean);
        if (rows.length) L.push(`Writing ${label} (average band, attempts): ` + rows.join("; ") + ".");
      });
    }
    const sp = all.filter(a => a.module === "speaking" && a.criteria);
    if (sp.length) { const crit = {}; ["FC", "LR", "GRA", "P"].forEach(k => crit[k] = avg(sp.map(a => a.criteria[k]).filter(x => x > 0))); L.push(`Speaking criteria averages: FC ${crit.FC}, LR ${crit.LR}, GRA ${crit.GRA}, P ${crit.P || "n/a"}.`); const sc = []; sp.slice(-3).forEach(a => (a.marking && a.marking.corrections || []).forEach(c => sc.push(`"${c.original}" -> "${c.corrected}"`))); if (sc.length) L.push("Recent speaking corrections: " + sc.slice(-10).join("; ")); }
    // error log
    const reviewed = (s.reviewed || {}); let errs = 0, unrev = 0; all.forEach(a => { if ((a.module === "reading" || a.module === "listening") && a.results) a.results.filter(r => !r.correct).forEach(r => { errs++; if (!reviewed[`${a.id}:${r.n}`]) unrev++; }); });
    if (errs) L.push(`Error log: ${errs} lost marks recorded, ${unrev} not yet reviewed.`);
    // skills
    try { const sk = JSON.parse(localStorage.getItem("ielts_skills") || "{}"); const parts = Object.entries(sk).map(([k, v]) => { const last = v[v.length - 1]; return `${k} ${last.score}/${last.total}`; }); if (parts.length) L.push("Question-type drills (last scores): " + parts.join(", ") + "."); } catch (e) { }
    // vocab
    const vs = IELTS.vocabSummary && IELTS.vocabSummary(); if (vs) L.push(`Vocabulary: ${vs.learned} words started, ${vs.due} due for recap, today's set ${vs.todayDone ? "done" : "not done"}${vs.setTopic ? " (" + vs.setTopic + ")" : ""}.`);
    // plan
    try { const dp = IELTS.dayPlan && IELTS.dayPlan(new Date()); if (dp) L.push(`Study plan today (week ${dp.week + 1}): ${dp.speaking.title}; ${dp.writing.title}; ${dp.lr.title}.`); } catch (e) { }
    // recent attempts
    const recent = all.slice(-8).reverse().map(a => `${fmtDate(a.date)} ${a.module} ${a.testTitle || ""}${a.scope && a.scope !== "full" ? " " + a.scope : ""}: ${a.band != null ? "band " + a.band : a.raw != null ? a.raw + "/" + a.total : "unmarked"}`);
    if (recent.length) L.push("Most recent attempts:\n- " + recent.join("\n- "));
    return L.join("\n");
  }

  function open(extra) {
    const text = brief() + (extra ? "\n\n" + extra : "");
    const url = "https://claude.ai/new?q=" + encodeURIComponent(text);
    if (url.length > 7500) { copyText(text); toast("Your progress brief is copied. Paste it into the new Claude chat."); window.open("https://claude.ai/new", "_blank"); return; }
    window.open(url, "_blank");
  }
  function button(label) { const b = el(`<button class="btn primary coachbtn">${esc(label || "Coach me in Claude")}</button>`); b.onclick = () => open(); b.title = "Opens Claude with your progress summary so it can coach you from real data"; return b; }
  IELTS.coach = { brief, open, button };
})();
