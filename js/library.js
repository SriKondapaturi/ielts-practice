// My writing: every writing attempt with its text, bands, corrections and rewrite, kept with the account.
// Also the place to paste feedback obtained in Claude chat so it is stored with the essay.
(function () {
  const { route, go, el, $, $$, esc, toast, modal, topbar, copyText, wordCount, fmtDate, saveAttempt } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };
  const W = () => IELTS.writingMark || {};

  function titleOf(a) {
    if (a.drill) return `${a.testTitle || "Drill"} · ${{ intro: "Introduction", body: "Body paragraph", overview: "Overview" }[a.drill.kind] || "Drill"}`;
    return `${a.testTitle || a.testId || "Writing"}${a.scope && a.scope !== "full" ? " · " + (a.scope === "T1" ? "Task 1" : "Task 2") : " · Full test"}`;
  }
  function promptOf(a) {
    if (a.drill && a.drill.item) return a.drill.item.prompt || "";
    const t = W().getTest ? W().getTest({ testId: a.testId, prompt: a.customPrompt, type: a.customType }) : null;
    if (!t) return a.customPrompt || "";
    return [a.scope !== "T2" && t.task1 ? "Task 1: " + t.task1.prompt.split("\n")[0] : "", a.scope !== "T1" && t.task2 ? "Task 2: " + t.task2.prompt : ""].filter(Boolean).join("\n");
  }
  function exportText(list) {
    return list.map(a => {
      const m = a.marking || {}; const tasks = m.tasks || [];
      return `==== ${titleOf(a)} · ${fmtDate(a.date)}${a.band ? " · Band " + a.band : ""} ====\n${promptOf(a)}\n\n` +
        Object.entries(a.texts || {}).map(([k, v]) => `--- ${k.toUpperCase()} (${wordCount(v || "")} words) ---\n${v || ""}`).join("\n\n") +
        (tasks.length ? "\n\n--- MARKING ---\n" + tasks.map(tk => `${tk.task === "drill" ? "Drill" : "Task " + tk.task}: ${Object.entries(tk.bands || {}).map(([k, v]) => k + " " + v).join(", ")}\n${tk.summary || ""}\n` + (tk.corrections || []).map(c => `• ${c.original} → ${c.corrected}${c.note ? " (" + c.note + ")" : ""}`).join("\n") + (tk.weakestParagraph ? `\nBand 8 version of the weakest paragraph:\n${tk.weakestParagraph.improved}` : "") + (tk.improved ? `\nBand 8 version:\n${tk.improved}` : "")).join("\n\n") : "") +
        (m.chatFeedback ? "\n\n--- FEEDBACK (pasted from Claude chat) ---\n" + m.chatFeedback : "");
    }).join("\n\n\n");
  }
  function download(name, text) { const b = new Blob([text], { type: "text/plain" }); const u = URL.createObjectURL(b); const x = document.createElement("a"); x.href = u; x.download = name; document.body.appendChild(x); x.click(); x.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); }

  route("my-writing", (app, p) => {
    app.appendChild(topbar({ title: "My writing", buttons: [homeBtn()] }));
    const all = IELTS.getAttempts("writing").slice().reverse();
    const filter = (p && p.f) || "all";
    const list = all.filter(a => filter === "all" ? true : filter === "t1" ? (!a.drill && a.scope !== "T2") : filter === "t2" ? (!a.drill && a.scope !== "T1") : filter === "drill" ? !!a.drill : true);
    const synced = IELTS.syncState === "synced";
    const wrap = el(`<div class="home library"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#writing">Writing</a> › My writing</div>
      <h1>My writing</h1>
      <p class="muted" style="max-width:70ch">Everything you have written here, with the bands, the corrections and the Band 8 rewrite, kept for good. ${synced ? "Saved to your account, so it is on every device you sign in on." : "<b>Saved in this browser only.</b> Sign in and it is kept with your account and shown on every device."}</p>
      <div class="row" style="margin:8px 0 14px"><div class="viewswitch">${[["all", "All"], ["t2", "Task 2"], ["t1", "Task 1"], ["drill", "Drills"]].map(([k, l]) => `<button class="${filter === k ? "on" : ""}" data-f="${k}">${l}</button>`).join("")}</div><span style="flex:1"></span><button class="btn" id="export">Download everything as text</button></div>
      <div id="list"></div></div>`);
    $$(".viewswitch button", wrap).forEach(b => b.onclick = () => go("my-writing", { f: b.dataset.f }));
    $("#export", wrap).onclick = () => download("my-ielts-writing.txt", exportText(all));
    const box = $("#list", wrap);
    if (!list.length) box.innerHTML = `<div class="card"><b>Nothing here yet.</b><div class="muted">Every essay, Task 1 report and drill you submit is kept here automatically, whether it was marked on the page, in Claude chat, or not at all.</div><div class="row" style="margin-top:10px"><a class="btn primary" href="#writing">Write something</a></div></div>`;
    list.forEach(a => {
      const m = a.marking || {}; const tasks = m.tasks || [];
      const bands = tasks.length ? tasks.map(tk => `<span class="tag">${tk.task === "drill" ? "Drill" : "T" + tk.task}: ${["TA", "CC", "LR", "GRA"].map(k => (tk.bands || {})[k] || "–").join(" / ")}</span>`).join(" ") : "";
      const card = el(`<div class="card entry"><div class="ehead"><div><b>${esc(titleOf(a))}</b><div class="muted">${fmtDate(a.date)} · ${Object.values(a.texts || {}).reduce((n, v) => n + wordCount(v || ""), 0)} words${a.plan ? " · planned" : ""}</div></div><div class="eband">${a.band ? `<div class="big">${esc(a.band)}</div><div class="muted">band</div>` : `<div class="muted">unmarked</div>`}</div></div>
        <div class="muted" style="font-size:13px;margin:4px 0 8px">${bands}</div>
        <div class="prompt-line muted">${esc(promptOf(a)).replace(/\n/g, "<br>")}</div>
        <details><summary>Your text</summary>${Object.entries(a.texts || {}).map(([k, v]) => `<div class="muted" style="margin-top:8px"><b>${k === "task1" ? "Task 1" : k === "task2" ? "Task 2" : "Text"}</b> · ${wordCount(v || "")} words</div><div class="essay-view">${esc(v || (a.imported ? "Essay text not kept on the site; it stays in the Claude chat." : "(empty)"))}</div>`).join("")}</details>
        ${tasks.length ? `<details><summary>Marking: corrections and Band 8 rewrite</summary><div id="mk"></div></details>` : ""}
        ${m.chatFeedback ? `<details open><summary>Feedback pasted from Claude chat</summary><div class="essay-view">${esc(m.chatFeedback)}</div></details>` : ""}
        <details><summary>${m.chatFeedback || tasks.length ? "Add or replace feedback from Claude chat" : "Paste feedback from Claude chat"}</summary><p class="muted">Paste the whole reply. If it contains the JSON block from the marking prompt, the bands and corrections are read from it; otherwise the text is kept as it is.</p><textarea rows="6" class="paste" placeholder="Paste here"></textarea><div class="row" style="margin-top:6px"><button class="btn primary" data-save>Save with this essay</button><button class="btn" data-copyp>Copy the marking prompt</button></div></details>
        <div class="row" style="margin-top:10px"><button class="btn" data-open>Open</button><button class="btn" data-copy>Copy my text</button><button class="btn" data-copyall>Copy text + corrections</button></div></div>`);
      if (tasks.length && W().renderMarking) W().renderMarking($("#mk", card), a, m);
      $("[data-open]", card).onclick = () => go("writing-mark", { id: a.id });
      $("[data-copy]", card).onclick = () => copyText(Object.values(a.texts || {}).filter(Boolean).join("\n\n"));
      $("[data-copyall]", card).onclick = () => copyText(exportText([a]));
      $("[data-copyp]", card).onclick = () => { if (W().buildPrompt) copyText(W().buildPrompt(a) + "\n\nAfter the JSON, also write the feedback in plain English so I can read it."); };
      $("[data-save]", card).onclick = async () => {
        const text = $(".paste", card).value.trim(); if (!text) return toast("Nothing pasted yet");
        const data = W().parseJson ? W().parseJson(text) : null;
        if (data && data.tasks && W().storeResult) { await W().storeResult(a, data); a.marking.chatFeedback = text.replace(/\{[\s\S]*\}/, "").trim() || undefined; await saveAttempt(a); toast("Bands and corrections saved with the essay"); }
        else { a.marking = Object.assign(a.marking || {}, { chatFeedback: text }); if (!a.marking.overall) a.marking.overall = a.band || null; await saveAttempt(a); toast("Feedback saved with the essay"); }
        go("my-writing", { f: filter });
      };
      box.appendChild(card);
    });
    app.appendChild(wrap);
  });
})();
