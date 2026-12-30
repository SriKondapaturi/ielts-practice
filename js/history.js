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

  async function importAll() {
    const list = pending(); if (!list.length) { toast("Already imported"); return; }
    for (const x of list) await IELTS.saveAttempt(toAttempt(x));
    toast(`Imported ${list.length} attempts`); go("progress");
  }

  // Button for the Progress page: shown only while something is left to import.
  IELTS.historyImportButton = function () {
    if (!pending().length) return null;
    const b = el(`<button class="btn">Add practice done in Claude chat (Dec 13 to 29)</button>`); b.onclick = () => go("import-history"); return b;
  };

  route("import-history", (app) => {
    const left = pending(), done = importedIds().size, ids = importedIds();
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
