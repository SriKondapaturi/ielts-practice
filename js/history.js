// Import of practice done in Claude chat (13 to 29 Dec 2026) into the signed-in account.
(function () {
  const { route, go, el, $, esc, toast, fmtDate } = IELTS;
  const items = () => window.HISTORY_IMPORT || [];
  const importedIds = () => new Set(IELTS.getAttempts().filter(a => /^IMP-/.test(a.id)).map(a => a.id));
  const pending = () => items().filter(x => !importedIds().has(x.id));

  function toAttempt(x) {
    const a = { id: x.id, module: x.module, date: new Date(x.date).getTime(), testId: x.testId, testTitle: x.testTitle, scope: x.scope, band: x.band, criteria: x.criteria, imported: true };
    if (x.module === "writing") {
      a.texts = x.texts || {}; a.timeUsed = x.timeUsed; a.untimed = x.timeUsed == null;
      if (x.customPrompt) { a.customPrompt = x.customPrompt; a.customType = x.customType; }
      const task = x.scope === "T2" ? 2 : 1;
      a.marking = { overall: x.band, priority: x.note, chatFeedback: x.note, tasks: [{ task, bands: x.criteria || {}, overall: x.band, summary: "Marked in Claude chat on " + new Date(x.date).toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + ". The essay text stays in that chat." + (x.criteria ? "" : " Criterion bands were not recorded there; only the task band."), corrections: (x.corrections || []).map(([original, corrected]) => ({ original, corrected })) }] };
    } else { a.notes = x.notes; }
    return a;
  }

  function needsRepair() { const have = IELTS.getAttempts(); return items().filter(x => { const a = have.find(y => y.id === x.id); return a && x.testId && !a.testId; }); }
  async function importAll() {
    const list = pending().concat(needsRepair()); if (!list.length) { toast("Already imported"); return; }
    const user = IELTS.auth && IELTS.auth.user();
    if (!user) { const r = await IELTS.modal(`<h2>Sign in first</h2><p>These attempts should go into the candidate's own account, so that they follow her to any device. Sign in, then come back to this page.</p>`, [{ label: "Sign in", value: true, cls: "primary" }, { label: "Cancel", value: false }]); if (r) { sessionStorage.removeItem("ielts_skip_signin"); go("signin"); } return; }
    const ok = await IELTS.modal(`<h2>Import into ${esc(user.email || "this account")}?</h2><p>${list.length} attempts will be added to this account. Do this only on the candidate's own account.</p>`, [{ label: "Import", value: true, cls: "primary" }, { label: "Cancel", value: false }]); if (!ok) return;
    for (const x of list) await IELTS.saveAttempt(toAttempt(x));
    toast(`Imported ${list.length} attempts`); go("progress");
  }

  // Button for the Progress page: shown only while something is left to import.
  IELTS.historyImportButton = function () {
    if (!pending().length && !needsRepair().length) return null;
    const b = el(`<button class="btn">Add practice done in Claude chat (Dec 13 to 29)</button>`); b.onclick = () => go("import-history"); return b;
  };

  // Section for the Speaking page: sessions done in Claude chat.
  IELTS.chatSpeakingSection = function () {
    const done = IELTS.getAttempts("speaking").filter(a => a.imported).sort((a, b) => b.date - a.date);
    if (!done.length) return null;
    const wrap = el(`<div class="section"><h2>Done in Claude chat</h2><p class="muted">Speaking sessions marked in Claude between 27 and 29 December. Open one to read the corrections.</p><div class="testlist" id="chatsp"></div></div>`);
    done.forEach(a => {
      const c = el(`<div class="t"><b>${esc(a.testTitle.replace(" (in Claude)", ""))}</b><div class="meta">${IELTS.fmtDate(a.date)} · Band ${a.band}: ${Object.entries(a.criteria || {}).filter(([k, v]) => v > 0).map(([k, v]) => `${k} ${v}`).join(", ")}</div><button class="btn">Open feedback</button></div>`);
      $("button", c).onclick = () => IELTS.modal(`<h2>${esc(a.testTitle)}</h2><p>Band ${a.band}</p><div class="essay-view">${esc(a.notes || "")}</div>`);
      $("#chatsp", wrap).appendChild(c);
    });
    return wrap;
  };

  route("import-history", (app) => {
    const left = pending().concat(needsRepair()), done = importedIds().size, ids = importedIds();
    const by = (m, sc) => items().filter(x => x.module === m && (!sc || x.scope === sc));
    const row = x => `<div class="imp-row"><span>${fmtDate(new Date(x.date).getTime())}</span><b>${esc(x.testTitle)}</b><span>${x.band != null ? "Band " + x.band : ""}</span><span class="muted">${ids.has(x.id) ? "imported" : ""}</span></div>`;
    const block = (title, arr) => `<div class="card"><h3>${title}</h3>${arr.map(row).join("")}</div>`;
    const user = IELTS.auth && IELTS.auth.user();
    const wrap = el(`<div class="home imp"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#progress">Progress</a> › Practice done in Claude chat</div>
      <h1>Practice done in Claude chat</h1>
      <p>Between 13 and 29 December you wrote seven Task 1 answers, six Task 2 essays and did seven Speaking sessions in Claude chat. Importing adds them to this account with the bands and feedback given there, so Progress, My writing and the question-type pages show the whole picture.</p>
      <p class="muted">${user ? `Signed in as ${esc(user.email || "this account")}. Attempts go into this account.` : "Sign in first so the attempts are saved to the right account."}</p>
      <div id="act"></div>
      ${block("Writing Task 1", by("writing", "T1"))}${block("Writing Task 2", by("writing", "T2"))}${block("Speaking", by("speaking"))}
      <p class="muted">Importing twice does nothing: each attempt has a fixed id.</p></div>`);
    if (left.length) { const b = el(`<button class="btn primary">Import ${left.length} attempts</button>`); b.onclick = importAll; $("#act", wrap).appendChild(b); }
    else $("#act", wrap).innerHTML = `<p>All ${done} attempts imported.</p>`;
    app.appendChild(wrap);
  });
})();
