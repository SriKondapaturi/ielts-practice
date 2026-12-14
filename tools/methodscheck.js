// Checks the method pages: every type present, counts, drill shapes, word limits, listening scripts.
const fs = require("fs"), vm = require("vm");
const ctx = { window: {} }; for (const f of process.argv.slice(2)) vm.runInNewContext(fs.readFileSync(f, "utf8"), ctx);
const M = ctx.window.METHODS || { reading: [], listening: [] };
const NEED = { reading: ["tfng", "ynng", "headings", "matchinfo", "matchfeatures", "endings", "mcq", "mcq-multi", "sentence", "short", "notes", "table", "summary", "summary-box", "flowchart", "diagram"], listening: ["notes", "table", "sentence", "flowchart", "short", "mcq", "mcq-multi", "matchfeatures", "diagram"] };
let bad = 0; const say = s => { bad++; console.log("! " + s); };
const limitWords = s => { const m = /NO MORE THAN (ONE|TWO|THREE) WORDS?/i.exec(s || ""); if (/ONE WORD ONLY/i.test(s || "")) return 1; return m ? { ONE: 1, TWO: 2, THREE: 3 }[m[1].toUpperCase()] : null; };
for (const mod of ["reading", "listening"]) {
  const have = (M[mod] || []).map(m => m.type);
  NEED[mod].forEach(t => { if (!have.includes(t)) say(`${mod}: missing type ${t}`); });
  (M[mod] || []).forEach(m => {
    const d = m.drill || {}; const items = d.items || [];
    const info = `${mod}/${m.type}: steps ${(m.steps || []).length}, traps ${(m.traps || []).length}, examples ${(m.examples || []).length}, drill ${d.kind} x${items.length}`;
    console.log(info);
    if ((m.steps || []).length < 4) say(`${mod}/${m.type}: fewer than 4 steps`);
    if ((m.traps || []).length < 3) say(`${mod}/${m.type}: fewer than 3 traps`);
    if ((m.examples || []).length < 2) say(`${mod}/${m.type}: fewer than 2 examples`);
    if (items.length < 6) say(`${mod}/${m.type}: fewer than 6 drill items`);
    if (!m.instruction || !m.inShort || !m.looksLike || !m.testTip) say(`${mod}/${m.type}: missing instruction/inShort/looksLike/testTip`);
    (m.examples || []).forEach((ex, i) => { if (!(ex.walkthrough || []).length) say(`${mod}/${m.type} example ${i + 1}: no walkthrough`); if (mod === "listening" && (!ex.script || !ex.speakers)) say(`${mod}/${m.type} example ${i + 1}: no script/speakers`); if (mod === "reading" && !ex.text) say(`${mod}/${m.type} example ${i + 1}: no text`); });
    items.forEach((it, i) => {
      const tag = `${mod}/${m.type} item ${i + 1}`;
      if (mod === "listening" && (!it.script || !it.speakers)) say(`${tag}: no script/speakers`);
      if (mod === "reading" && !it.text) say(`${tag}: no text`);
      if (d.kind === "choice") { if (!Array.isArray(it.options) || typeof it.answer !== "number" || it.answer >= it.options.length) say(`${tag}: bad choice item`); }
      else if (d.kind === "tfng" || d.kind === "ynng") { const ok = d.kind === "tfng" ? ["TRUE", "FALSE", "NOT GIVEN"] : ["YES", "NO", "NOT GIVEN"]; if (!ok.includes(it.answer)) say(`${tag}: answer ${it.answer} not in ${ok}`); if (!it.statement) say(`${tag}: no statement`); }
      else if (d.kind === "match") { if (!it.options || !it.names || !it.answers || it.names.length !== it.answers.length) say(`${tag}: bad match item`); }
      else { const answers = Array.isArray(it.answer) ? it.answer : [it.answer]; const lim = limitWords(it.limit); answers.forEach(a => { const n = String(a).trim().split(/\s+/).filter(x => !/^\d[\d.,:]*$/.test(x)).length; if (lim && n > lim) say(`${tag}: answer "${a}" exceeds ${it.limit}`); }); if (mod === "reading" && it.text && !answers.some(a => it.text.toLowerCase().includes(String(a).toLowerCase()))) say(`${tag}: answer "${answers[0]}" not in text`); if (!it.task || (!/_{3,}/.test(it.task) && m.type !== "short")) say(`${tag}: task has no ______ gap`); }
      if (!it.why) say(`${tag}: no why`);
    });
  });
}
console.log(bad ? `${bad} problems` : "methodscheck OK");
