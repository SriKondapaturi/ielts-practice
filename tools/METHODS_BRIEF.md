# Brief: "How to answer" methods for every Listening and Reading question type

Reader: one candidate at Band 6.5–7 aiming at 7.5–8, who will read a method page, do the short drill, then open a real test. Voice: plain, short sentences, second person, concrete. No motivational filler. British spelling. Each page must teach something a coursebook would charge for: the exact procedure, the traps examiners set, and worked examples that show the procedure being applied sentence by sentence.

## File format

One file per agent, e.g. data/methods-reading-a.js:

```js
window.METHODS = window.METHODS || { reading: [], listening: [] };
window.METHODS.reading.push({
  type: "sentence",                       // the question-type key used in the test data (see list below)
  name: "Sentence completion",
  instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",   // official wording as it appears in the exam
  inShort: "One sentence: what this type tests and what wins marks.",
  looksLike: "Two or three sentences describing what the candidate sees on screen and how the questions relate to the passage (in order? paraphrased? etc.).",
  steps: [ ["Read the sentence and predict", "Text of the step, 1-3 sentences. Say exactly what to do and why."], ... ],   // 4-7 steps
  traps: [ ["Name of the trap", "What it looks like and how to beat it."], ... ],   // 3-6
  grammar: "Optional: the grammar check for this type (e.g. the completed sentence must be grammatical; the word must fit the gap's part of speech).",
  timing: "One line: how long to spend, and when to move on.",
  examples: [
    {
      title: "Worked example 1",
      text: "A short passage extract (60-120 words) written for this example. Original text, Cambridge style.",
      task: "The question exactly as it would appear, including options if any (use \\n for line breaks).",
      answer: "the answer",
      walkthrough: [ "Step-by-step reasoning, one string per step, naming the words in the text that decide it.", ... ]
    },
    ... // 2-3 examples; make the second one harder; make at least one show a trap
  ],
  drill: {
    kind: "text" | "choice" | "tfng" | "ynng",
    items: [
      // kind text: { text: "extract", task: "sentence with ______", answer: ["accepted", "variants"], limit: "NO MORE THAN TWO WORDS", why: "explanation shown after answering", trap: "optional one-line trap name" }
      // kind choice: { text: "extract", task: "question", options: ["A ...", "B ...", "C ..."], answer: 1, why: "...", trap: "..." }   // answer is the index
      // kind tfng/ynng: { text, statement, answer: "TRUE"|"FALSE"|"NOT GIVEN"|"YES"|"NO", why, trap }
    ]   // 6-8 items, original, each with a different trap or skill
  },
  testTip: "One line: what to do in the real test for this type (order of attack, when to guess)."
});
```

For Listening, the same object goes into `window.METHODS.listening` with these differences:
- examples carry `script: [["M", "spoken line"], ["W", "spoken line"]]` and `speakers: { M: { name: "Tutor", gender: "male" }, W: { name: "Student", gender: "female" } }` instead of `text`; the page plays the script with text-to-speech and shows the transcript on request. Spoken lines must sound like real speech (hesitation, self-correction, a distractor that is raised and then rejected). Numbers in digits; spelled names as hyphenated letters (P-E-L-H-A-M).
- drill items carry `script` and `speakers` instead of `text`. Keep each item's script to 40-90 spoken words.
- listening kinds: "text" (completion, short answer), "choice" (mcq), "match" ({ script, speakers, options: {A:"...",B:"...",C:"..."}, names: ["..",".."], answers: ["A","C"], why: [per-name explanation] }), "map" is not required (describe it in the method and examples; the drill can be "choice" questions about directions: e.g. "The café is ... the entrance" A opposite B next to C behind).

## Type keys
Reading (one entry each): tfng, ynng, headings, matchinfo, matchfeatures, endings, mcq, mcq-multi, sentence, short, notes, table, summary, summary-box, flowchart, diagram.
Listening (one entry each): notes (form and note completion, Part 1 and Part 4 style), table, sentence, flowchart, short, mcq, mcq-multi, matchfeatures (matching), diagram (map and plan labelling).

## Content rules
- Every method step must be an action ("Underline the names, numbers and capitalised words in the statement"), never a vague tip ("read carefully").
- Name the real traps: synonyms in the question vs words in the text, distractors raised and rejected in listening, "only/all/most" changing a statement, outside knowledge, answers in a different order (matching information), the given example heading, singular/plural and word limits, hyphenated words counting as one, numbers counting as a number, etc.
- Worked examples: the walkthrough must quote the deciding words from the text and show the paraphrase link (text says X → question says Y).
- Drills: answers must be unambiguous; for text items include spelling variants only where IELTS would accept them (e.g. "colour"/"color"); respect word limits exactly.
- Do not copy any Cambridge material. Everything original.
- Check with `node -e "new Function(require('fs').readFileSync('data/<file>','utf8'))"` and a script that loads the file with a fake window and prints each type with counts of steps, traps, examples and drill items.
