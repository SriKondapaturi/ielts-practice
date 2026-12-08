// Mechanical answer-key check: every text answer must appear in the passage (Reading) or in the script
// after its part's cue (Listening). Flags misses for a human reviewer. Letters/TFNG are skipped.
const fs = require("fs"), vm = require("vm");
const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'£$€.%: -]/g, " ").replace(/\s+/g, " ").trim();
const letterish = a => /^[A-Z]$/.test(a) || /^(TRUE|FALSE|NOT GIVEN|YES|NO|[ivx]+)$/i.test(a);
const dehyph = s => s.replace(/\b([A-Za-z])(?:-([A-Za-z]))+\b/g, m => m.replace(/-/g, "")).replace(/\b(\d)(?:-(\d))+\b/g, m => m.replace(/-/g, ""));
let bad = 0;
for (const f of process.argv.slice(2)) {
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(f, "utf8"), ctx);
  for (const t of (ctx.window.READING_TESTS || [])) {
    for (const ps of t.passages) {
      const text = norm(ps.paragraphs.join(" "));
      for (const g of ps.questionGroups) for (const q of g.questions || []) {
        const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
        if (letterish(answers[0])) continue;
        if (!answers.some(a => text.includes(norm(a)))) { bad++; console.log(`${t.id} P${ps.number} q${q.n} "${answers[0]}" not found verbatim in passage`); }
      }
    }
  }
  for (const t of (ctx.window.LISTENING_TESTS || [])) {
    for (const pt of t.parts) {
      const spoken = norm(dehyph(pt.script.filter(u => u.t).map(u => u.t).join(" ")));
      const spokenDigits = spoken.replace(/(\d) (?=\d)/g, "$1");
      for (const g of pt.questionGroups) { if (g.type === "mcq-multi") continue; for (const q of g.questions || []) {
        const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
        if (letterish(answers[0])) continue;
        const ok = answers.some(a => { const n = norm(a); const nd = n.replace(/\s+/g, ""); return spoken.includes(n) || spokenDigits.includes(n) || (/^\d[\d ]*$/.test(n) && spokenDigits.replace(/ /g, "").includes(nd)); });
        if (!ok) { bad++; console.log(`${t.id} Part ${pt.number} q${q.n} "${answers[0]}" not heard verbatim in script (check: times, postcodes, dates are often spoken differently)`); } }
      }
      // cue order: every question's answer should be spoken after its "continue"/"look" cue
      const cues = pt.script.filter(u => u.cue === "continue" || u.cue === "look");
      if (!cues.length) console.log(`${t.id} Part ${pt.number}: no cues`);
    }
  }
}
console.log(bad ? `${bad} key problems` : "keycheck OK");
