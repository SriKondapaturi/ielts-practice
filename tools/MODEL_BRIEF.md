# Brief: Band 8 model answers for the Writing tests

Audience: one candidate (target 7.5 to 8) who follows the IELTS Advantage method. A model answer must be something a strong candidate could realistically produce in exam time: natural, precise, simple where simple is right. No memorised linkers ("To commence with", "In this contemporary epoch", "vividly substantiates"), no rhetorical questions, no idioms. British spelling.

## Output format (JavaScript, one file per agent)

```js
window.MODEL_ANSWERS = window.MODEL_ANSWERS || {};
Object.assign(window.MODEL_ANSWERS, {
  "W1:T2": {
    type: "advantages",                 // T2 only: the essay type from the test data
    words: 284,                          // actual word count of the four/five paragraphs together
    plan: ["Position: ...", "Body 1: ...", "Body 2: ..."],   // the 3-6 line plan the answer was written from
    paras: [
      { label: "Introduction", text: "...", note: "Sentence 1 paraphrases the question (X -> Y). Sentence 2 gives the opinion/outline.", steal: ["phrase worth reusing", "another"] },
      { label: "1st supporting paragraph", text: "...", note: "...", steal: ["..."] },
      { label: "2nd supporting paragraph", text: "...", note: "...", steal: ["..."] },
      { label: "Conclusion", text: "...", note: "...", steal: [] }
    ],
    why: { TR: "one or two sentences on why this meets Band 8 Task Response", CC: "...", LR: "...", GRA: "..." }
  }
});
```

Keys: `W1:T1` … `W8:T1`, `W1:T2` … `W8:T2`, `PLAN:0` … `PLAN:9` (index into PLAN_PROMPTS in js/structures.js). For Task 1 use `why: { TA, CC, LR, GRA }` and the labels Introduction / Overview / Details 1 / Details 2.

`note` is written to the candidate in plain English (second person is fine): what the paragraph does and which sentence does what. `steal` holds 1-3 short phrases (not whole sentences) she could reuse in other essays.

## Task 2 rules (from her IELTS Advantage Writing Structures Guide; read js/structures.js STRUCTURES for the exact slot list per type)
- Introduction: exactly two sentences. 1 paraphrase of the question. 2 the opinion (opinion, positive/negative), or both views plus the opinion (discussion), or the outline (advantages, problem/solution, two-part). No background sentence. No "This essay will discuss".
- Two body paragraphs, each: topic sentence, explanation (why), example (specific and plausible: a country, a study, a named company, a situation), optional link back.
- Conclusion: one or two sentences that restate the position; nothing new.
- 260 to 300 words. Follow the paragraph names in STRUCTURES for the type (e.g. discussion: view 1, view 2 + opinion; problem-solution: problems, solutions).
- Use the test's `ideas` if they fit, but the essay must read as one argument, not a list.

## Task 1 rules (from her IELTS Advantage Task 1 Workbook)
- Four paragraphs, no conclusion, 150 to 200 words, blank line between paragraphs.
- Introduction: one sentence that paraphrases the question statement (direct synonyms only; keep words with no synonym; include the dates).
- Overview: starts with "Overall," and gives 2-4 key features with no figures (dates are fine). For a process: number of stages, man-made or natural, linear or cyclical, start and end, what is produced. For a map: the big changes (what became what) and what has not changed.
- Details 1 and Details 2: 3-4 sentences each, data in every sentence (graph values approximated: "just over 70%", table figures exact), say what was measured ("CD use fell", not "CDs fell"). Group logically: the big movers vs the stable ones; chart 1 vs chart 2; stages 1-4 vs 5-8; north vs south of a map.
- Tenses follow the dates (past simple; present perfect for past-to-today maps; present simple for a process with no date; "is expected to" for predictions). Man-made processes in the passive, natural ones in the active.
- Read the chart data from the SVG in data/writing.js (values are in the series arrays, tables in tableHtml, maps/processes in the box labels) and from `keyFeatures`; every figure quoted must be correct.

## Checks before you finish
- Count the words with a script; `words` must match.
- Run `node -e "new Function(require('fs').readFileSync('data/<file>','utf8'))"` for syntax.
- Load it in node with a fake window and print each key with its word count.
- Re-read every answer once as an examiner: no sentence longer than 35 words, no figure wrong, no claim the chart does not support.
