# Brief for writing one Reading test and one Listening test

You are writing ORIGINAL IELTS Academic practice material for a real candidate who sits the exam on 9 January 2027 and needs Band 7.5+. The material must be indistinguishable in style, level and format from Cambridge IELTS Academic 13 to 20, but must not reproduce or paraphrase any Cambridge passage, recording, question or answer.

Read `SCHEMA.md` in the repo root first: it defines the exact JS shape of a test. Then open `data/reading-5.js` and `data/listening-5.js` and copy their conventions exactly (file header, `window.X_TESTS = window.X_TESTS || []; window.X_TESTS.push({...})`, field names, instruction wording, cue objects).

## Difficulty
Tests 9-12 are tagged `difficulty: "standard"` (Cambridge Test 2-3 of a book). Tests 13-18 are tagged `difficulty: "harder"` (the hardest Cambridge tests: denser Passage 3, more distant paraphrase, more distractors in Listening, more Not Given, longer stretches between answers). Nothing easier than a Cambridge test, nothing beyond it.

## Reading (3 passages, 40 questions, 13-14 per passage)
- Passage 1: 750-900 words, descriptive/historical, concrete. Passage 2: 800-950 words, social or applied science, often lettered paragraphs. Passage 3: 850-1000 words, argumentative/abstract, academic register, Y/N/NG or MCQ based.
- Question types across the test, all genuinely used: tfng or ynng (10-13 in total), headings (5-7), matchinfo (4-5), matchfeatures or endings (4-5), mcq (4-6), completion (sentence/summary/notes/table/flowchart, 8-12), and a summary-box OR a diagram (3-4) in at least one passage. Numbering 1-40 contiguous. Questions within a group follow passage order except for matching types.
- Every answer must be checkable: for completion questions the answer words appear VERBATIM in the passage within the stated limit ("ONE WORD ONLY", "NO MORE THAN TWO WORDS", "NO MORE THAN TWO WORDS AND/OR A NUMBER"); give acceptable variants in the answer array (singular/plural, with/without article where sensible). Never set an answer the passage states in two different ways.
- TRUE/FALSE/NOT GIVEN: TRUE statements paraphrase the passage (do not copy); FALSE statements contradict it directly; NOT GIVEN statements are plausible, on-topic, and genuinely absent (not merely "the opposite is implied"). 2-4 Not Given per group.
- Headings lists: 2-3 extra headings that are tempting but wrong; each correct heading captures the paragraph's main idea, not a detail.
- MCQ options: same length and grammar; distractors come from the passage misread, not from nowhere.
- No question should give away the answer to another. No two answers in a passage identical.
- British spelling. Invented people and organisations only (no real researchers' quotes). Do not reuse these existing topics: pencils, city flooding, persuasion, night sky, counting in children, nostalgia, wild silk, quiet aircraft, expertise, beavers, smell, museum restitution, ice harvest, water supply, decisions, undersea cables, lynx, paradox of choice, Andean terraces, animal sleep, creativity, Asian bells, microplastics, boredom, wind catchers, crowdsourcing, humour, seabed mapping, rooftop farming, driverless cars, fog harvesting, forgetting/memory, happy cities, shipping containers, animal navigation, open offices, termite towers, self-healing concrete, learning loss, saffron, moving lakes, handwriting, lighthouses, Cremona violins, money and happiness, chocolate, sea defences, nudges, honeybee dance, dying languages, automation and jobs, seed banks, mountain reading, multitasking.

## Listening (4 parts, 40 questions, 10 per part)
- Part 1: everyday transaction between two speakers; `notes` or `table` with a spelled name (letters hyphenated: "T-H-O-R-N-L-E-Y"), a phone number in hyphen groups ("0-7-7-0-0 9-0-0 1-2-3"), a date, a price, a time, one address element, and at least two self-corrections ("Tuesday... no, sorry, Thursday"). ONE WORD AND/OR A NUMBER unless a question needs two.
- Part 2: one speaker, public talk; 4-6 mcq plus a `diagram` map/plan with 4-6 labelled gaps (write the SVG: simple rectangles/paths, a compass, 3-4 fixed landmarks named in the script so each gap is locatable from the words alone, e.g. "opposite the café", "at the far end of the path past the pond"), or `matching`.
- Part 3: 2-3 speakers, academic discussion; mcq, mcq-multi (5 options, choose TWO), matchfeatures with 5-7 options.
- Part 4: one speaker, lecture; 10 `notes` gaps, ONE WORD ONLY (or "NO MORE THAN TWO WORDS"); answers spread evenly through the talk; the words before each gap paraphrase the notes, never copy them.
- 650-900 spoken words per part. Answers in script order. Each answer heard once clearly; distractors precede or follow but are explicitly ruled out ("the original plan was X, but we settled on Y").
- `{ cue: "look", range: [a, b] }` must come BEFORE the lines containing those answers; `{ cue: "continue", range: [c, d] }` between halves. Never place a cue after any of its answers has been spoken.
- Text-to-speech will read the script: write numbers as digits with hyphens as above, avoid abbreviations ("St", "Dr"), avoid homophone traps that only work in print, avoid words the voice would mispronounce ambiguously (prefer "Thornley" over "Thorneleigh" for a spelled name, but still spell it).
- Speakers: keys like W1, M1, W2; genders set; max 3 per part. Invented names, no repeats of these: Lena, Marcus, Chloe, Ravi, Hannah, Priya, Josh, Tom, Amira, Ben, Keira, Helen.

## Topics assigned to you
(see the task message: one Reading test with three given passage titles/themes and one Listening test with four given scenarios; keep to them so the 18 tests do not overlap)

## Output and self-check
1. Write `data/reading-N.js` and `data/listening-N.js` (N given in the task) with ids "RN"/"LN", titles "Reading Test N"/"Listening Test N", the given `difficulty`.
2. Run `node tools/validate.js data/reading-N.js data/listening-N.js` and `node tools/limitcheck.js` and fix every warning.
3. Then re-read your own passage/script against EVERY answer key as a hostile examiner: is each answer unambiguous, within the word limit, verbatim where required, and not guessable without the text? Fix what fails.
4. Reading only: add `evidence: "verbatim fragment (6-30 words)"` to every tfng, ynng, mcq, endings, matchfeatures and summary-box question (see the Evidence section at the end of SCHEMA.md) and run `node tools/evidencecheck.js data/reading-N.js` until missing=0 bad=0. Also run `node tools/keycheck.js` on both files.
5. Do not edit any other file. Do not touch index.html. Report: word counts per passage/part, the question-type mix, and anything you were unsure about.
