// Reports Reading questions whose "evidence" (verbatim passage fragment that justifies the answer) is missing or not found.
const fs = require("fs"), vm = require("vm");
const NEED = new Set(["tfng", "ynng", "mcq", "endings", "matchfeatures", "summary-box"]);
const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
let missing = 0, bad = 0, ok = 0;
for (const f of process.argv.slice(2)) {
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(f, "utf8"), ctx);
  for (const t of (ctx.window.READING_TESTS || [])) for (const ps of t.passages) {
    const text = norm(ps.paragraphs.join(" \n "));
    for (const g of ps.questionGroups) for (const q of g.questions || []) {
      if (!q.evidence) { if (NEED.has(g.type)) { missing++; console.log(`${t.id} P${ps.number} q${q.n} (${g.type}): evidence missing`); } continue; }
      const e = norm(q.evidence);
      if (!text.includes(e)) { bad++; console.log(`${t.id} P${ps.number} q${q.n}: evidence not verbatim: "${q.evidence}"`); }
      else if (e.split(" ").length > 40) { bad++; console.log(`${t.id} P${ps.number} q${q.n}: evidence too long (${e.split(" ").length} words)`); }
      else ok++;
    }
  }
}
console.log(`evidence ok=${ok} missing=${missing} bad=${bad}`);
