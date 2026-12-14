// Reading methods, part A: tfng, ynng, headings, matchinfo, matchfeatures, endings, mcq, mcq-multi
// Original content. Format follows tools/METHODS_BRIEF.md.
window.METHODS = window.METHODS || { reading: [], listening: [] };

/* ------------------------------------------------------------------ */
/* 1. TRUE / FALSE / NOT GIVEN                                         */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "tfng",
  name: "True / False / Not Given",
  instruction: "Do the following statements agree with the information given in Reading Passage 1?\nIn boxes 1-5 on your answer sheet, write\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this",
  inShort: "This type tests whether you can tell the difference between what the passage states, what it denies and what it never mentions; the marks go to the candidate who finds the one sentence that matters and judges only that sentence.",
  looksLike: "You see five to seven short statements about facts in the passage. Each statement paraphrases one sentence, or one part of a sentence, and the statements follow the order of the passage. The wording is changed: names, numbers and dates usually stay, but verbs, adjectives and nouns are replaced with synonyms.",
  steps: [
    ["Underline the anchors in the statement", "Mark the words that are hard to paraphrase: names, numbers, dates, places, capitalised words and technical nouns. These are what you scan for. Do not scan for the common words, because the passage will have changed them."],
    ["Find the sentence and read around it", "Scan for the anchor, then read the whole sentence that contains it plus the sentence before and after. Statements are in passage order, so start scanning from where the previous answer was."],
    ["Split the statement into its claims", "A statement usually makes two or three claims at once: who, did what, when or how much. Write a tick, a cross or a question mark against each claim as you compare it with the text."],
    ["Decide with one rule", "All claims confirmed: TRUE. Any claim directly contradicted by the text (opposite meaning, a different number, 'only' where the text says 'also'): FALSE. Any claim the text neither confirms nor denies: NOT GIVEN."],
    ["Run the NOT GIVEN test", "Ask: could the writer agree with this statement and still have written exactly these words? If the answer is yes, and the text does not actually say it, the answer is NOT GIVEN, not FALSE."],
    ["Check you are not using your own knowledge", "Cover the passage and ask whether you decided from the sentence you found or from what you already believe about the topic. Only the sentence counts."]
  ],
  traps: [
    ["The qualifier swap", "The statement adds or removes a word like all, only, most, first, always, never or mainly. The text says 'the first lighthouse to use electric light'; the statement says 'the only lighthouse'. First is not only, so this is NOT GIVEN. Compare qualifiers word for word."],
    ["The invented comparison", "The text mentions two things; the statement says one is bigger, better or earlier than the other. Unless the text makes that comparison itself, the answer is NOT GIVEN. Look for comparative words in the statement (more, less, than, earlier) and check that the text contains a comparison, not just both items."],
    ["The invented reason", "The text gives a fact; the statement gives the fact plus a cause ('because of', 'as a result of', 'in order to'). If the cause is not in the text, NOT GIVEN. If the text names a different cause, FALSE."],
    ["Topic present, claim absent", "The statement is about something the passage clearly discusses, so you feel it must be TRUE or FALSE. The passage can talk about a subject for a whole paragraph and still never say the particular thing in the statement. Mentioning the topic is not confirming the claim."],
    ["Same words, different sentence", "The statement reuses three or four words from the text, but attaches them to a different subject or a different time. Candidates see the matching words and answer TRUE. Check who does what, and when, not just which words appear."],
    ["Outside knowledge", "You know the statement is true in the real world, so you write TRUE. The exam asks what the passage says. A statement that is true in the world but absent from the text is NOT GIVEN."]
  ],
  grammar: "Check the subject and the verb of the statement against the text: if the text says the committee rejected the plan and the statement says the government rejected it, the agent has changed, and the answer is FALSE or NOT GIVEN depending on what the text says about the government.",
  timing: "About one minute per statement, six to seven minutes for a set. If a single statement has taken ninety seconds, write NOT GIVEN and move on; it is the most likely answer when you cannot find the sentence.",
  examples: [
    {
      title: "Worked example 1: a straightforward TRUE",
      text: "The lighthouse at Carrow Point was completed in 1842, three years later than its engineer, Thomas Ashby, had promised. The delay was caused not by the weather, as is often claimed, but by a shortage of the pale granite that Ashby insisted on using for the lower courses of the tower. Once finished, the light was produced by sixteen oil lamps backed by curved mirrors, and on a clear night its beam could be seen from a distance of twenty miles. The tower remained in service, with few changes, until 1911, when it was replaced by an automatic light on the headland above.",
      task: "The Carrow Point lighthouse took longer to build than its engineer had expected.",
      answer: "TRUE",
      walkthrough: [
        "Anchors: 'Carrow Point', 'engineer', 'longer to build'. Scan for the name and the word engineer. Both are in the first sentence.",
        "Split the statement: (1) the lighthouse took longer to build, (2) than the engineer expected.",
        "Text says 'completed in 1842, three years later than its engineer, Thomas Ashby, had promised'. 'Three years later than ... had promised' confirms claim 1 (took longer) and claim 2 (than the engineer expected). Promised and expected are not identical, but a promise of a date is an expectation of that date.",
        "Both claims confirmed by the same sentence: TRUE."
      ]
    },
    {
      title: "Worked example 2: FALSE, where the text names the trap itself",
      text: "The lighthouse at Carrow Point was completed in 1842, three years later than its engineer, Thomas Ashby, had promised. The delay was caused not by the weather, as is often claimed, but by a shortage of the pale granite that Ashby insisted on using for the lower courses of the tower. Once finished, the light was produced by sixteen oil lamps backed by curved mirrors, and on a clear night its beam could be seen from a distance of twenty miles. The tower remained in service, with few changes, until 1911, when it was replaced by an automatic light on the headland above.",
      task: "Poor weather was the main cause of the delay in finishing the lighthouse.",
      answer: "FALSE",
      walkthrough: [
        "Anchors: 'weather', 'delay'. Both appear in the second sentence, so a careless reader sees matching words and writes TRUE.",
        "Read the whole sentence: 'The delay was caused not by the weather, as is often claimed, but by a shortage of the pale granite'. The structure 'not by X, but by Y' directly denies that weather was the cause.",
        "The phrase 'as is often claimed' is there to tempt you: the writer reports the belief and then rejects it. Reported beliefs are not the information in the passage.",
        "The statement contradicts the text: FALSE. It is not NOT GIVEN, because the text explicitly addresses the weather and rules it out."
      ]
    },
    {
      title: "Worked example 3: NOT GIVEN by the qualifier swap",
      text: "Until recently, it was assumed that no bird could sleep while flying. In 2016, a team led by the ornithologist Niels Rattenborg attached small recorders to the heads of frigatebirds, large seabirds that spend weeks at a time over the open ocean. The recordings showed that the birds did sleep in flight, but only for a few seconds at a time and for less than an hour in total each day, usually while circling upwards on rising air. On land the same birds slept for more than twelve hours a day. Frigatebirds thus became the first species for which sleep during flight had been demonstrated directly.",
      task: "Frigatebirds are the only birds known to sleep while flying.",
      answer: "NOT GIVEN",
      walkthrough: [
        "Anchors: 'frigatebirds', 'sleep', 'flying'. The last sentence contains all three, which makes TRUE tempting.",
        "Split the statement: (1) frigatebirds sleep while flying, (2) they are the only birds known to do so.",
        "Text says they 'became the first species for which sleep during flight had been demonstrated'. Claim 1 is confirmed. Claim 2 depends on the word 'only'; the text says 'first'. Being the first to be shown doing something does not mean no other bird does it.",
        "Run the NOT GIVEN test: could the writer agree that other birds also sleep in flight and still have written this? Yes. The text does not deny claim 2 and does not confirm it: NOT GIVEN.",
        "This is the qualifier swap. The text's 'first' has become the statement's 'only'."
      ]
    }
  ],
  drill: {
    kind: "tfng",
    items: [
      {
        text: "The Ashworth canal was dug between 1794 and 1801 by gangs of labourers using picks and wheelbarrows. At its busiest, in the 1830s, it carried more than two hundred thousand tonnes of coal a year to the mills along its route. Traffic fell sharply after the railway opened in 1848, and the last commercial cargo was carried in 1921.",
        statement: "The canal took less than ten years to build.",
        answer: "TRUE",
        why: "The text gives 'between 1794 and 1801', which is seven years. The statement paraphrases the dates as a duration; you must do the subtraction. Seven is less than ten: TRUE.",
        trap: "Dates turned into a duration"
      },
      {
        text: "The Ashworth canal was dug between 1794 and 1801 by gangs of labourers using picks and wheelbarrows. At its busiest, in the 1830s, it carried more than two hundred thousand tonnes of coal a year to the mills along its route. Traffic fell sharply after the railway opened in 1848, and the last commercial cargo was carried in 1921.",
        statement: "The canal was closed to boats soon after the railway opened.",
        answer: "FALSE",
        why: "The text says traffic 'fell sharply' after 1848 but the last commercial cargo was carried in 1921, more than seventy years later. A sharp fall is not a closure, and 'soon after' is contradicted by the dates.",
        trap: "Reduced is not stopped"
      },
      {
        text: "The Ashworth canal was dug between 1794 and 1801 by gangs of labourers using picks and wheelbarrows. At its busiest, in the 1830s, it carried more than two hundred thousand tonnes of coal a year to the mills along its route. Traffic fell sharply after the railway opened in 1848, and the last commercial cargo was carried in 1921.",
        statement: "The labourers who dug the canal were poorly paid.",
        answer: "NOT GIVEN",
        why: "The text mentions the labourers and their tools, so the topic is present, but it says nothing about their wages. Topic present, claim absent: NOT GIVEN.",
        trap: "Topic present, claim absent"
      },
      {
        text: "Octopuses have three hearts: two pump blood through the gills and one sends it to the rest of the body. The third heart stops beating while the animal swims, which is one reason octopuses prefer to crawl. Their blood is blue, because it uses a copper-based molecule rather than the iron-based haemoglobin found in mammals.",
        statement: "Octopuses crawl rather than swim partly because swimming interrupts the action of one of their hearts.",
        answer: "TRUE",
        why: "Text: 'The third heart stops beating while the animal swims, which is one reason octopuses prefer to crawl.' 'Stops beating' matches 'interrupts the action', and 'one reason' matches 'partly because'. Both the fact and the cause are in the text.",
        trap: "Cause stated in the text (not invented)"
      },
      {
        text: "Octopuses have three hearts: two pump blood through the gills and one sends it to the rest of the body. The third heart stops beating while the animal swims, which is one reason octopuses prefer to crawl. Their blood is blue, because it uses a copper-based molecule rather than the iron-based haemoglobin found in mammals.",
        statement: "Octopus blood carries oxygen less efficiently than mammal blood.",
        answer: "NOT GIVEN",
        why: "The text contrasts copper-based and iron-based molecules, but never compares how well they carry oxygen. The comparison is yours, not the writer's. You may know it is true; the passage does not say it.",
        trap: "Invented comparison and outside knowledge"
      },
      {
        text: "The first public weather forecasts in Britain were printed in The Times in 1861 and were the work of Robert FitzRoy, a naval officer who had earlier commanded the ship on which Darwin sailed. FitzRoy's forecasts were frequently wrong, and the newspaper stopped printing them in 1866, a year after his death. They were not resumed until 1879.",
        statement: "FitzRoy's forecasts were withdrawn from The Times because they were so often inaccurate.",
        answer: "NOT GIVEN",
        why: "The text says the forecasts were often wrong and that the paper stopped printing them, but it never links the two as cause and effect; the sentence actually ties the stopping to 'a year after his death'. The reason in the statement is invented.",
        trap: "Invented reason"
      },
      {
        text: "The first public weather forecasts in Britain were printed in The Times in 1861 and were the work of Robert FitzRoy, a naval officer who had earlier commanded the ship on which Darwin sailed. FitzRoy's forecasts were frequently wrong, and the newspaper stopped printing them in 1866, a year after his death. They were not resumed until 1879.",
        statement: "Darwin produced the first weather forecasts to appear in a British newspaper.",
        answer: "FALSE",
        why: "The words 'Darwin', 'first' and 'forecasts' all appear in the text, but the forecasts 'were the work of Robert FitzRoy'. Darwin is mentioned only as a passenger on FitzRoy's ship. The subject of the statement is wrong, so it contradicts the text.",
        trap: "Same words, different subject"
      }
    ]
  },
  testTip: "Do these in order, scanning forward from the last answer; when you cannot find a sentence within a minute, write NOT GIVEN and keep going, because the next statement will show you where the text has moved to."
});

/* ------------------------------------------------------------------ */
/* 2. YES / NO / NOT GIVEN                                             */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "ynng",
  name: "Yes / No / Not Given",
  instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3?\nIn boxes 32-36 on your answer sheet, write\nYES if the statement agrees with the claims of the writer\nNO if the statement contradicts the claims of the writer\nNOT GIVEN if it is impossible to say what the writer thinks about this",
  inShort: "This type tests whether you can separate the writer's own opinions from facts, from other people's opinions and from things the writer never judges; the candidate who asks 'does the writer say this, or only report it?' gets the marks.",
  looksLike: "Five to seven statements, usually on the argumentative Passage 3, in passage order. Each statement expresses a view: something is good, wrong, overrated, likely, necessary. The matching sentence in the text is often hedged ('it may be', 'there is some evidence that') or attributed ('critics argue', 'it is widely believed').",
  steps: [
    ["Mark the opinion word in the statement", "Circle the word that carries the judgement: should, unlikely, overstated, better, essential, fails, justified. This is the part you must find a matching judgement for; the facts around it are just there to help you locate the sentence."],
    ["Find the sentence and identify whose view it is", "Locate the passage sentence using the names and nouns. Then ask: is this the writer speaking, or is the writer reporting someone else? Phrases like 'it is often claimed', 'supporters argue', 'according to the industry' introduce views that are not the writer's."],
    ["Check what the writer does with a reported view", "If the writer reports a view and then rejects it ('but this is to mistake...'), the writer's claim is the opposite of the reported view. If the writer reports it and moves on without comment, the writer's view is NOT GIVEN."],
    ["Match the strength of the claim", "Compare hedges: the text says 'may', the statement says 'will'; the text says 'some', the statement says 'most'. A stronger statement than the writer makes is not the writer's claim. Usually that gives NOT GIVEN; if the writer explicitly limits the claim ('only in the laboratory'), a statement that drops the limit is NO."],
    ["Decide", "The writer states this view, in any words: YES. The writer states the opposite view, or rejects this one: NO. The writer never gives a view on this exact point: NOT GIVEN."],
    ["Re-read the statement once more", "Statements in this type are long. Check that you judged the whole statement and not just its first half; the second half is where the extra claim usually hides."]
  ],
  traps: [
    ["The borrowed opinion", "The text contains the statement's view word for word, but it belongs to someone the writer is quoting. 'Manufacturers insist the device is safe' does not mean the writer thinks it is safe. If the writer never comments on that view, NOT GIVEN; if the writer goes on to reject it, NO."],
    ["Hedge inflation", "The writer says something is 'possible' or 'may contribute'; the statement says it is 'certain' or 'the main cause'. Agreement in direction is not agreement in strength. Treat a statement that is stronger than the writer's words as NOT GIVEN unless the writer explicitly rules out the stronger version."],
    ["Fact instead of claim", "The statement reports a fact from the passage ('the study involved 300 people'). Facts the writer states count as YES, but candidates sometimes answer NOT GIVEN because 'it is not an opinion'. If the writer asserts it, it is the writer's claim."],
    ["The reversed conclusion", "The writer builds an argument over several sentences and only states the conclusion at the end of the paragraph. A statement that matches an early sentence may contradict the final one. Read to the end of the paragraph before deciding."],
    ["The writer's tone misread", "Irony and concession are common in Passage 3: 'It would be convenient if this were true.' Candidates take the surface words as agreement. Ask what the writer actually believes, which is usually shown by the next sentence."],
    ["Your own agreement", "You agree with the statement, so it feels like YES. The question is whether this writer says it. Keep your own opinion out of it."]
  ],
  grammar: "Watch modal verbs and adverbs: 'could', 'might', 'probably', 'in some cases' change the strength of a claim. A statement that removes or adds one of these is making a different claim from the writer's.",
  timing: "About one minute per statement. These sentences are long and the passage is the hardest of the three, so give the set up to eight minutes, but never more than two minutes on any single item.",
  examples: [
    {
      title: "Worked example 1: YES, through a paraphrase",
      text: "Cities compete fiercely to host international sporting events, and the case for doing so is always the same: new stadiums, new transport links and a surge of visitors will, it is said, leave the city richer than before. The evidence tells a different story. Study after study has found that the promised economic gains are either tiny or impossible to detect once the costs are properly counted, and that the stadiums are frequently left half-used within a few years. Hosting is, in my view, a form of civic vanity that taxpayers are asked to fund on the basis of forecasts no bank would accept.",
      task: "The financial benefits claimed for hosting major sporting events rarely materialise.",
      answer: "YES",
      walkthrough: [
        "Opinion word in the statement: 'rarely materialise' (the benefits do not happen). Nouns to locate: 'financial benefits', 'hosting', 'sporting events'.",
        "The first sentence contains the claim that hosting makes a city richer, but it is attributed: 'it is said'. That is the borrowed opinion, not the writer's.",
        "The writer's own view follows: 'The evidence tells a different story' and 'the promised economic gains are either tiny or impossible to detect'. 'Promised economic gains' paraphrases 'financial benefits claimed'; 'tiny or impossible to detect' paraphrases 'rarely materialise'.",
        "The writer states the statement's view in different words: YES."
      ]
    },
    {
      title: "Worked example 2: NO, because the writer rejects the reported view",
      text: "Cities compete fiercely to host international sporting events, and the case for doing so is always the same: new stadiums, new transport links and a surge of visitors will, it is said, leave the city richer than before. The evidence tells a different story. Study after study has found that the promised economic gains are either tiny or impossible to detect once the costs are properly counted, and that the stadiums are frequently left half-used within a few years. Hosting is, in my view, a form of civic vanity that taxpayers are asked to fund on the basis of forecasts no bank would accept.",
      task: "Hosting a major sporting event is a sound investment for a city.",
      answer: "NO",
      walkthrough: [
        "Opinion word: 'sound investment'. The idea appears in sentence one as 'leave the city richer than before', but with 'it is said' in front of it. Someone else's view.",
        "What does the writer do with it? Rejects it: 'The evidence tells a different story', then calls hosting 'civic vanity' funded 'on the basis of forecasts no bank would accept'. A forecast no bank would accept is the opposite of a sound investment.",
        "The writer's own claim is the opposite of the statement: NO. It is not NOT GIVEN, because the writer takes a clear position on exactly this point."
      ]
    },
    {
      title: "Worked example 3: NOT GIVEN by hedge inflation",
      text: "Whether reading on a screen is worse for comprehension than reading on paper is a question that has generated more heat than light. Some studies find a small advantage for paper, especially for long and demanding texts; others find none at all. My own suspicion is that the difference, where it exists, has less to do with the screen itself than with the habits readers bring to it: we skim on screens because we have learned to, and the habit may be unlearnable. It would be premature, though, to tell schools to abandon tablets on the strength of findings this uncertain.",
      task: "Reading on screens causes people to become worse readers.",
      answer: "NOT GIVEN",
      walkthrough: [
        "Opinion word: 'causes ... worse readers'. Locate: 'screen', 'comprehension', 'skim'.",
        "The writer's view is heavily hedged: 'My own suspicion', 'where it exists', 'has less to do with the screen itself than with the habits', 'the habit may be unlearnable'. The writer suspects that habits, not screens, explain any difference, and even that is offered as a suspicion.",
        "The statement makes a strong causal claim: screens cause worse reading. The writer does not say this; the writer says the evidence is 'this uncertain'. But the writer also does not deny that screens could play a part.",
        "Stronger than the writer's claim, and neither confirmed nor rejected: NOT GIVEN. Candidates who answer NO have treated 'less to do with the screen' as a flat denial, which it is not."
      ]
    }
  ],
  drill: {
    kind: "ynng",
    items: [
      {
        text: "Advocates of a four-day working week point to trials in which output stayed level while staff reported less stress. I do not doubt the reports. What I doubt is that a result obtained in a few dozen willing companies, most of them in office-based industries, tells us anything about hospitals, farms or shops, where the work does not shrink because the week does.",
        statement: "The results of four-day week trials cannot be applied to every kind of workplace.",
        answer: "YES",
        why: "The writer's own claim is that results from 'a few dozen willing companies, most of them in office-based industries' do not tell us about 'hospitals, farms or shops'. That is the statement in other words. The writer accepts the trial reports but limits what they show.",
        trap: "Writer concedes a point, then limits it"
      },
      {
        text: "Advocates of a four-day working week point to trials in which output stayed level while staff reported less stress. I do not doubt the reports. What I doubt is that a result obtained in a few dozen willing companies, most of them in office-based industries, tells us anything about hospitals, farms or shops, where the work does not shrink because the week does.",
        statement: "The trials that have been reported probably exaggerated their findings.",
        answer: "NO",
        why: "The writer says 'I do not doubt the reports'. The statement says the reports exaggerated. The writer's view contradicts it directly, so NO, not NOT GIVEN.",
        trap: "Explicit acceptance mistaken for silence"
      },
      {
        text: "Advocates of a four-day working week point to trials in which output stayed level while staff reported less stress. I do not doubt the reports. What I doubt is that a result obtained in a few dozen willing companies, most of them in office-based industries, tells us anything about hospitals, farms or shops, where the work does not shrink because the week does.",
        statement: "Staff in office-based industries are under more stress than people in other jobs.",
        answer: "NOT GIVEN",
        why: "The writer mentions stress (in the trials) and office-based industries (as where the trials happened), but never compares stress levels across job types. Both topics are present; the comparison is not.",
        trap: "Invented comparison"
      },
      {
        text: "Museums have begun to describe themselves as places of wellbeing, and some now prescribe visits in the way a doctor prescribes exercise. The idea is appealing and I would like it to be true. But the studies offered in support are small, short and usually conducted by the museums themselves, and a gallery that measures its own benefit is not a witness I would trust without corroboration.",
        statement: "Museums are an effective treatment for poor mental health.",
        answer: "NOT GIVEN",
        why: "The writer finds the idea 'appealing' and 'would like it to be true', but then says the evidence is weak and untrustworthy without corroboration. Weak evidence is not a denial. The writer neither asserts nor rejects that museums work; the writer says we cannot yet tell.",
        trap: "Scepticism about evidence read as NO"
      },
      {
        text: "Museums have begun to describe themselves as places of wellbeing, and some now prescribe visits in the way a doctor prescribes exercise. The idea is appealing and I would like it to be true. But the studies offered in support are small, short and usually conducted by the museums themselves, and a gallery that measures its own benefit is not a witness I would trust without corroboration.",
        statement: "Research carried out by museums into their own benefits should be treated with caution.",
        answer: "YES",
        why: "The writer's claim: 'a gallery that measures its own benefit is not a witness I would trust without corroboration'. 'Not ... trust without corroboration' is 'treat with caution'. The writer says it directly.",
        trap: "Paraphrase of a metaphor (witness)"
      },
      {
        text: "It is often said that handwriting is dying and that nothing of value dies with it. The first half of that sentence is probably right. The second seems to me simply wrong: the slowness of handwriting forces a kind of thinking that typing, with its easy deletions, lets us avoid, and children who never learn to write by hand may never learn to think in that way either.",
        statement: "Handwriting is likely to disappear.",
        answer: "YES",
        why: "'It is often said that handwriting is dying' is a reported view, but the writer then adopts it: 'The first half of that sentence is probably right.' Once the writer endorses a reported view, it becomes the writer's claim. 'Probably right' matches 'likely'.",
        trap: "Reported view the writer then adopts"
      },
      {
        text: "It is often said that handwriting is dying and that nothing of value dies with it. The first half of that sentence is probably right. The second seems to me simply wrong: the slowness of handwriting forces a kind of thinking that typing, with its easy deletions, lets us avoid, and children who never learn to write by hand may never learn to think in that way either.",
        statement: "The disappearance of handwriting would be no great loss.",
        answer: "NO",
        why: "'Nothing of value dies with it' is the reported view; the writer says 'The second seems to me simply wrong'. The writer rejects exactly the statement's view, so NO.",
        trap: "Reported view the writer rejects"
      },
      {
        text: "It is often said that handwriting is dying and that nothing of value dies with it. The first half of that sentence is probably right. The second seems to me simply wrong: the slowness of handwriting forces a kind of thinking that typing, with its easy deletions, lets us avoid, and children who never learn to write by hand may never learn to think in that way either.",
        statement: "Schools should make handwriting lessons compulsory.",
        answer: "NOT GIVEN",
        why: "The writer worries about 'children who never learn to write by hand', but says nothing about schools, lessons or what should be compulsory. The policy in the statement is a step the writer does not take.",
        trap: "Reader's inference presented as the writer's recommendation"
      }
    ]
  },
  testTip: "Before you answer each item, say to yourself 'the writer says' and then the statement; if that sentence feels false because the view belongs to someone the writer is quoting, you are looking at NO or NOT GIVEN, never YES."
});

/* ------------------------------------------------------------------ */
/* 3. MATCHING HEADINGS                                                */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "headings",
  name: "Matching headings",
  instruction: "Reading Passage 2 has seven paragraphs, A-G.\nChoose the correct heading for each paragraph from the list of headings below.\nWrite the correct number, i-ix, in boxes 14-19 on your answer sheet.",
  inShort: "This type tests whether you can state the main idea of a paragraph and tell it apart from the paragraph's details; marks go to the candidate who summarises each paragraph in their own words before looking at the list.",
  looksLike: "A list of numbered headings (i, ii, iii ...) appears above the passage, with two or three more headings than there are paragraphs. One paragraph is sometimes already done as an example. The headings are not in passage order, and every heading is written to fit something in the passage, so the wrong ones are not obviously wrong; they usually match a detail, a single sentence or a paragraph that is already taken.",
  steps: [
    ["Cross out the example heading", "If an example is given, strike the heading it uses from the list straight away. It cannot be used again and it is the commonest wrong answer in this type."],
    ["Underline the key noun in each heading", "In each heading, mark the word that carries the idea (cost, failure, origins, comparison, solution). Headings differ from each other by these nouns; the rest is often shared wording designed to look similar."],
    ["Read one paragraph and write a three-word summary", "Read the whole paragraph, not just the first sentence. In the margin, write what it is about in three or four words of your own before you look at the list. The first sentence can be a link back to the previous paragraph, and the real point may come at the end."],
    ["Match your summary to a heading, then check the heading against the whole paragraph", "Find the heading closest to your summary. Then test it: does every part of the paragraph sit under this heading, or only one sentence? A heading that covers one sentence is a detail heading, and it is wrong."],
    ["Deal with two similar headings together", "When two headings could both fit, write both numbers beside the paragraph and move on. A later paragraph will usually take one of them and settle the choice."],
    ["Do the easy paragraphs first and return to the hard ones", "Paragraphs with a clear topic sentence take thirty seconds. Give those their headings, cross the headings out, and come back to the difficult paragraphs with a shorter list."]
  ],
  traps: [
    ["The detail heading", "A heading accurately describes one sentence of the paragraph, usually a striking example or a figure. Candidates see the match and stop reading. The right heading describes what the paragraph as a whole is doing; the example is there to serve that point."],
    ["The keyword lift", "A wrong heading repeats a word that appears in the paragraph; the right heading uses a synonym and repeats nothing. Matching words is not matching ideas. If a heading shares a conspicuous word with the paragraph, be more suspicious, not less."],
    ["The already-used heading", "The example heading, or one you assigned earlier, fits a later paragraph quite well. Each heading is used once. If a later paragraph seems to want a heading you have used, one of the two assignments is wrong; re-read both paragraphs."],
    ["The first-sentence heading", "Writers often open a paragraph with a link to the previous one ('Such schemes are not new.') and only reach the point in sentence three. A heading that matches the first sentence may belong to the previous paragraph's topic."],
    ["The too-general heading", "A heading such as 'The history of the industry' fits every paragraph a little. It is correct only for the paragraph that actually surveys the history; for others, a more specific heading will fit better. Prefer the most specific heading that still covers the whole paragraph."],
    ["Headings that are half right", "A heading makes two claims ('Rising costs and falling demand') and the paragraph supports only one. Both halves must be in the paragraph."]
  ],
  grammar: "Not a grammar type, but notice the heading's form: 'Why X happened' needs a paragraph of reasons; 'How X is done' needs a process; 'The case against X' needs criticism. The form of the heading tells you what kind of paragraph to look for.",
  timing: "About one minute per paragraph, eight to ten minutes for the set. Do this type before the other questions on the same passage, because it forces you to read every paragraph, and that reading pays for itself later.",
  examples: [
    {
      title: "Worked example 1: summary first, list second",
      text: "For most of the twentieth century, the forecast of a region's water needs was a simple multiplication: the expected population times the amount each person was assumed to use. Planners then built reservoirs to meet that figure, and because populations grew, the reservoirs grew too. What nobody anticipated was that use per person would fall. Between 1990 and 2015, the average household in the region cut its consumption by almost a third, thanks to metering, efficient appliances and a steady rise in the price of water. Several of the reservoirs completed in that period have never been filled.",
      task: "Choose the correct heading for the paragraph.\ni   The cost of building new reservoirs\nii  Planning based on an assumption that proved wrong\niii How households reduced their water consumption\niv  A region facing water shortages",
      answer: "ii",
      walkthrough: [
        "Read the whole paragraph. Own summary: 'planners assumed use per person stays the same; it fell; reservoirs unused'.",
        "Key nouns: i cost, ii wrong assumption, iii how households reduced, iv shortages.",
        "iv contradicts the paragraph: there is too much water, not too little. i: cost is never mentioned. iii matches sentence four only ('metering, efficient appliances ... price of water'); that sentence explains why use fell, but it is one sentence serving the larger point. Detail heading.",
        "ii: 'What nobody anticipated was that use per person would fall' plus 'have never been filled' is the whole paragraph: a planning assumption and its failure. Heading ii covers every sentence; iii covers one."
      ]
    },
    {
      title: "Worked example 2: the keyword lift and the late topic sentence",
      text: "None of this means that the old reservoirs were wasted. Several have become nature reserves, and one, drained in 2009, is now a popular park whose paths follow the lines of the former shore. The lesson planners drew from the episode was different and harder. Any forecast that stretches thirty years ahead will be wrong, and the honest response is not a better forecast but a plan that can be adjusted as the error becomes clear: smaller schemes, built in stages, with the next stage decided only when the last one is in use.",
      task: "Choose the correct heading for the paragraph.\ni   New uses for abandoned reservoirs\nii  Why planners should build in stages rather than all at once\niii The cost of building new reservoirs\niv  Planning based on an assumption that proved wrong",
      answer: "ii",
      walkthrough: [
        "First sentence links back to the previous paragraph; sentence two describes nature reserves and a park. Heading i matches those two sentences exactly and reuses the word 'reservoirs'. This is the first-sentence trap plus the keyword lift.",
        "Keep reading: 'The lesson planners drew ... was different and harder.' The word 'lesson' signals the real point. The last sentence states it: plans that 'can be adjusted', 'smaller schemes, built in stages'.",
        "Own summary: 'plan in stages because long forecasts are always wrong'. That is heading ii. Heading iv describes the previous paragraph, where it would already have been used. Heading iii is not in the text.",
        "The paragraph's first half is a concession; its second half is the point. The heading must cover the point."
      ]
    },
    {
      title: "Worked example 3: two similar headings",
      text: "The pattern repeats elsewhere. Power stations planned in the 1970s for a demand that never arrived stood idle for decades; airports sized for passenger numbers that doubled every ten years waited for the doubling to stop; and motorways built for cars that were expected to multiply found that, in city centres at least, the cars had begun to disappear. In each case the forecast was made by competent people using the best figures available, and in each case the single quantity they had treated as fixed turned out to be the one that moved.",
      task: "Choose the correct heading for the paragraph.\ni   Other industries that made the same mistake\nii  Why infrastructure projects run over budget\niii The difficulty of predicting population growth\niv  Forecasters who ignored the available evidence",
      answer: "i",
      walkthrough: [
        "Own summary: 'power, airports, roads: same forecasting error as water'. Key phrases: 'The pattern repeats elsewhere' and 'In each case'.",
        "iv is attractive because it is about forecasters, but the text says they used 'the best figures available'; it does not say they ignored evidence. Half of the heading is contradicted.",
        "iii: population is not mentioned; demand, passengers and cars are. ii: budgets are not mentioned. ",
        "i covers all three examples and the concluding sentence: 'the same mistake' is 'the single quantity they had treated as fixed turned out to be the one that moved'. The heading is general, but it is the paragraph's actual point, so the general heading is right here."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        text: "The idea that a ship could be made of iron struck most people in 1820 as absurd: iron sinks. What the sceptics overlooked is that a hull is not a lump but a hollow shape, and that what matters is the weight of the water it pushes aside. An iron hull is thinner than a wooden one of the same strength, so it displaces more water than it weighs, and floats with room to spare.",
        task: "Choose the correct heading for the paragraph.",
        options: ["The first iron ships", "The weight of iron compared with wood", "A common objection and why it was mistaken", "How wooden hulls were built"],
        answer: 2,
        why: "The paragraph states an objection ('iron sinks') and then explains the error in it. Option B matches one phrase ('thinner than a wooden one') but is a detail. A and D are not in the text.",
        trap: "Detail heading (B)"
      },
      {
        text: "Shipbuilders were not persuaded by arguments. They were persuaded by the Vulcan, a sixty-foot iron barge launched on a Scottish canal in 1819, which was still carrying passengers fifty years later while the wooden boats built beside it had long since rotted. Durability, not theory, made the case.",
        task: "Choose the correct heading for the paragraph.",
        options: ["A working example that changed minds", "The theory behind iron ships", "Passenger transport on Scottish canals", "Why wooden boats rot"],
        answer: 0,
        why: "The point is in the first and last sentences: builders were persuaded by an example, not by argument. B is the opposite of the paragraph's point. C reuses 'passengers' and 'Scottish canal' but describes the setting, not the idea.",
        trap: "Keyword lift (C)"
      },
      {
        text: "Yet iron brought a problem no wooden ship had faced. A compass sits in a box of iron and points not at the magnetic north but at the ship around it. Early iron vessels ran aground with their compasses showing a confident, and wrong, heading. It took twenty years, and the work of the astronomer George Airy, to find a way of placing small magnets near the compass to cancel the hull's effect.",
        task: "Choose the correct heading for the paragraph.",
        options: ["The career of George Airy", "An unexpected difficulty and its eventual solution", "Why early ships ran aground", "Improvements in compass design"],
        answer: 1,
        why: "The paragraph moves from problem (compass error) to solution (Airy's magnets). B covers both halves. C and D each cover one half; A turns a named person in one sentence into the topic.",
        trap: "Half-right headings (C, D)"
      },
      {
        text: "It is tempting to tell this story as one of steady progress. It was not. Between 1840 and 1860 the British Admiralty twice decided to build only in iron, and twice reversed itself after iron hulls proved vulnerable to shellfire in trials. For a navy, a hull that floats well but shatters was worse than one that rotted slowly.",
        task: "Choose the correct heading for the paragraph.",
        options: ["The steady progress of iron shipbuilding", "Why the navy returned to wood for a time", "Trials that proved iron superior", "The cost of building iron warships"],
        answer: 1,
        why: "'It was not' rejects the idea in the first sentence, so A is the opposite of the point. C is contradicted: the trials showed iron 'vulnerable'. The paragraph explains why the Admiralty went back to wood: B.",
        trap: "First-sentence heading (A)"
      },
      {
        text: "The final shift came not from the navy but from the price of timber. By 1870 the oak forests that had supplied English shipyards for three centuries were exhausted, and imported wood cost more than iron plate from the new rolling mills. Owners who had no interest in theory or durability switched because iron was cheaper, and within fifteen years wooden hulls had almost vanished from the merchant fleet.",
        task: "Choose the correct heading for the paragraph.",
        options: ["How the navy finally adopted iron", "The exhaustion of English forests", "An economic reason for the change", "The growth of the rolling mills"],
        answer: 2,
        why: "The topic sentence says the shift came from 'the price of timber', and the paragraph ends with 'because iron was cheaper'. B and D are single details that support the economic point. A is contradicted: 'not from the navy'.",
        trap: "Detail headings (B, D)"
      },
      {
        text: "What the iron ship did to the world is harder to measure than what the world did to it. Larger hulls carried more cargo for the same crew, so freight rates fell; falling rates made it worth shipping grain from the American plains to Europe; and cheap grain, in turn, emptied the villages of eastern England, whose farmers could no longer compete. A change in materials became, within a generation, a change in where people lived.",
        task: "Choose the correct heading for the paragraph.",
        options: ["The decline of English farming", "Lower freight rates on the Atlantic", "The wider consequences of a technical change", "Why iron ships could carry more cargo"],
        answer: 2,
        why: "The paragraph is a chain of effects ending in 'a change in where people lived'. Each wrong option is one link in the chain. Only C describes the chain as a whole, which is what the first and last sentences announce.",
        trap: "Too-specific headings that each cover one link"
      },
      {
        text: "Historians of technology are fond of inventors, and the iron ship has its share: the engineer who first riveted plates to a frame, the astronomer who tamed the compass. But the people who actually decided the question were shipowners counting the cost of oak, and their names appear in no history. The lesson is uncomfortable for anyone who believes that good ideas win on their merits.",
        task: "Choose the correct heading for the paragraph.",
        options: ["The inventors behind the iron ship", "Why good ideas always succeed", "The forgotten role of ordinary decision-makers", "How historians study technology"],
        answer: 2,
        why: "The 'But' in sentence two carries the point: the real decision-makers were unnamed shipowners. A describes the first sentence only, which is the concession. B states the belief the writer calls 'uncomfortable', so it is the opposite.",
        trap: "First-sentence heading (A) and reversed view (B)"
      }
    ]
  },
  testTip: "Write your own three-word summary of every paragraph before you look at the list, do the obvious paragraphs first, and never leave a heading box empty: a guess from the two or three headings still unused is right far more often than chance."
});

/* ------------------------------------------------------------------ */
/* 4. MATCHING INFORMATION                                             */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "matchinfo",
  name: "Matching information",
  instruction: "Reading Passage 2 has seven paragraphs, A-G.\nWhich paragraph contains the following information?\nWrite the correct letter, A-G, in boxes 20-23 on your answer sheet.\nNB You may use any letter more than once.",
  inShort: "This type tests whether you can find a specific piece of information, described in general terms, somewhere in a long text; marks go to the candidate who knows what kind of sentence to look for and scans every paragraph for it.",
  looksLike: "Four to six short descriptions of information ('a reference to the cost of the scheme', 'an example of a failed experiment', 'figures showing a decline'). The paragraphs are lettered A to G. The descriptions are not in passage order, the information may be a single sentence buried in the middle of a paragraph, and a paragraph can be the answer to two questions or to none.",
  steps: [
    ["Classify each description by its first words", "Underline the kind of information asked for: a reason, an example, a comparison, figures, a definition, a reference to, a mention of, a prediction. This tells you what shape the sentence will have. 'Figures' means numbers; 'a comparison' means than, more, less, unlike; 'a reason' means because, since, due to."],
    ["Underline the content noun too", "After the kind of information, mark what it is about: 'figures comparing rainfall on natural and built ground'. You now know you need a sentence with numbers about rain and two kinds of ground."],
    ["Do this type after the other questions on the passage", "If the passage also has headings or completion questions, do those first. By then you will know roughly what each paragraph contains and will spend far less time scanning."],
    ["Scan paragraph by paragraph for the shape, not the words", "Go through A to G looking for the sentence type you classified in step one. Numbers, names and comparison words are easy to spot visually. The wording will be paraphrased, so do not expect the description's words to appear."],
    ["Check the match is exact", "When you find a candidate sentence, re-read the description. 'An example of a successful scheme' is not satisfied by a sentence about a scheme that failed; 'figures' is not satisfied by 'many'. The description must fit fully."],
    ["Use the NB", "If the instructions say you may use any letter more than once, a paragraph you have already used is still available. If there is no NB, each letter is used at most once, and you can cross out used paragraphs."]
  ],
  traps: [
    ["Answers out of order", "Unlike most types, these do not follow the passage. Candidates who assume that question 21 comes after question 20 in the text skip the real answer. Treat each item as a separate search of the whole passage."],
    ["Heading instead of detail", "A description such as 'a mention of the cost of transport' can be a single clause in a paragraph whose main topic is something else. Candidates look for the paragraph that is about transport and ignore the one that mentions it in passing. The answer is wherever the sentence is, not where the topic is."],
    ["Same topic, wrong type", "The description asks for 'a reason' and you find a paragraph about the right subject that gives a result but no reason. The kind of information must match as well as the subject."],
    ["The repeated keyword", "The content noun appears in three paragraphs. Only one of them has the required kind of sentence about it. Each occurrence must be checked against the whole description."],
    ["Forgetting the NB", "When letters may be reused, candidates cross out a paragraph after using it and then cannot find a second answer. Read the NB before you start."],
    ["Spending too long on one item", "Because the search covers the whole passage, one item can eat five minutes. Set a limit and come back."]
  ],
  timing: "About ninety seconds per item, but do the set last on its passage. If an item has taken two minutes, write your best guess and move on; come back only if time remains at the end of the passage.",
  examples: [
    {
      title: "Worked example 1: look for the shape (figures)",
      text: "A  The Bellamy Street scheme was approved in 2014 after years of argument. Its aim was simple: to persuade commuters in a mid-sized city to leave their cars at home.\nB  The results were striking. In the first year, the number of cars entering the centre on a weekday morning fell from 31,000 to 24,000, while bus passengers rose by almost a quarter. Shops that had predicted ruin reported steady takings.\nC  Not everyone benefited. Delivery firms found their vans stuck in the same queues as before but now paying to be there, and several small businesses on the edge of the zone, outside the area that gained new bus routes, closed within two years.",
      task: "Which paragraph contains the following information?\nfigures showing a change in the use of public transport",
      answer: "B",
      walkthrough: [
        "Classify: 'figures' means numbers; content noun: 'public transport', and 'change' means a rise or fall.",
        "Scan for numbers. Paragraph A has a date (2014) only, not a figure about transport use. Paragraph C has 'two years', a duration, and no transport figures. Paragraph B has 31,000, 24,000 and 'almost a quarter'.",
        "Check the match: 'bus passengers rose by almost a quarter' is a figure, about public transport (buses), showing a change (rose). The car figures are not public transport, so they alone would not satisfy the description, but the bus figure does.",
        "Answer B."
      ]
    },
    {
      title: "Worked example 2: the detail inside an unrelated paragraph",
      text: "A  The Bellamy Street scheme was approved in 2014 after years of argument. Its aim was simple: to persuade commuters in a mid-sized city to leave their cars at home.\nB  The results were striking. In the first year, the number of cars entering the centre on a weekday morning fell from 31,000 to 24,000, while bus passengers rose by almost a quarter. Shops that had predicted ruin reported steady takings.\nC  Not everyone benefited. Delivery firms found their vans stuck in the same queues as before but now paying to be there, and several small businesses on the edge of the zone, outside the area that gained new bus routes, closed within two years.",
      task: "Which paragraph contains the following information?\na reference to a fear that turned out to be unfounded",
      answer: "B",
      walkthrough: [
        "Classify: 'a reference to' means a mention, possibly brief. Content: a fear (something expected to go wrong) that did not happen.",
        "Candidates often go to C because it is the paragraph about problems. But C describes things that did go wrong, not fears that were unfounded. Same topic area, wrong kind of information.",
        "Scan for a predicted bad outcome that did not occur. Paragraph B, last sentence: 'Shops that had predicted ruin reported steady takings.' 'Predicted ruin' is the fear; 'steady takings' shows it was unfounded.",
        "The sentence is a one-line aside in a paragraph whose main subject is the results. The answer is B, not C. This is the heading-instead-of-detail trap."
      ]
    },
    {
      title: "Worked example 3: a letter used twice",
      text: "A  The Bellamy Street scheme was approved in 2014 after years of argument. Its aim was simple: to persuade commuters in a mid-sized city to leave their cars at home.\nB  The results were striking. In the first year, the number of cars entering the centre on a weekday morning fell from 31,000 to 24,000, while bus passengers rose by almost a quarter. Shops that had predicted ruin reported steady takings.\nC  Not everyone benefited. Delivery firms found their vans stuck in the same queues as before but now paying to be there, and several small businesses on the edge of the zone, outside the area that gained new bus routes, closed within two years.",
      task: "Which paragraph contains the following information?\nNB You may use any letter more than once.\nan explanation of why some businesses did not survive",
      answer: "C",
      walkthrough: [
        "Classify: 'an explanation of why' means a reason. Content: businesses that did not survive, which is 'closed' in the text.",
        "Scan for 'closed' or a synonym. Paragraph C: 'several small businesses ... closed within two years'. Is there a reason? Yes: 'on the edge of the zone, outside the area that gained new bus routes'. Location outside the improved area is the explanation.",
        "If you had already used C for another item, the NB says that is allowed. Do not reject C because it has been used.",
        "Answer C."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        text: "A  Honey has been found in Egyptian tombs more than three thousand years old, still edible. Its resistance to decay comes from its low water content and its acidity, which together make it impossible for bacteria to grow.\nB  Bees produce honey as a food store for the winter. A single hive may hold thirty kilograms by autumn, of which a beekeeper can safely take perhaps half.\nC  The flavour of honey depends almost entirely on the flowers visited. Heather honey is dark and strong; honey from orange blossom is pale and faintly citrus.",
        task: "Which paragraph contains a reason why honey does not go bad?",
        options: ["A", "B", "C"],
        answer: 0,
        why: "'A reason why' needs a cause. Paragraph A gives it: 'low water content and its acidity ... make it impossible for bacteria to grow'. B and C are about quantity and flavour.",
        trap: "Classify the kind of information (reason)"
      },
      {
        text: "A  Honey has been found in Egyptian tombs more than three thousand years old, still edible. Its resistance to decay comes from its low water content and its acidity, which together make it impossible for bacteria to grow.\nB  Bees produce honey as a food store for the winter. A single hive may hold thirty kilograms by autumn, of which a beekeeper can safely take perhaps half.\nC  The flavour of honey depends almost entirely on the flowers visited. Heather honey is dark and strong; honey from orange blossom is pale and faintly citrus.",
        task: "Which paragraph contains a figure for how much honey can be removed from a hive without harm?",
        options: ["A", "B", "C"],
        answer: 1,
        why: "'A figure' means a number. Paragraph B: 'thirty kilograms ... of which a beekeeper can safely take perhaps half'. 'Safely' matches 'without harm'. Paragraph A has a number (three thousand years) but about age, not removal.",
        trap: "Repeated kind of information (numbers in A and B)"
      },
      {
        text: "A  Honey has been found in Egyptian tombs more than three thousand years old, still edible. Its resistance to decay comes from its low water content and its acidity, which together make it impossible for bacteria to grow.\nB  Bees produce honey as a food store for the winter. A single hive may hold thirty kilograms by autumn, of which a beekeeper can safely take perhaps half.\nC  The flavour of honey depends almost entirely on the flowers visited. Heather honey is dark and strong; honey from orange blossom is pale and faintly citrus.",
        task: "Which paragraph contains a comparison between two kinds of honey?",
        options: ["A", "B", "C"],
        answer: 2,
        why: "A comparison needs two things set against each other. Paragraph C contrasts heather honey ('dark and strong') with orange blossom honey ('pale and faintly citrus'). The word 'than' is absent; the contrast is made by the semicolon.",
        trap: "Comparison without comparative words"
      },
      {
        text: "A  The town's library opened in 1904 with money from a steel manufacturer, on condition that the council paid for its upkeep for ever. The council agreed, and has regretted it in every budget since.\nB  Visits peaked in the 1970s at around 400,000 a year. They have fallen steadily since, and in 2019 were below 90,000, though loans of electronic books, which the library began offering in 2012, have doubled in the last five years.\nC  Proposals to close the building have been made three times and withdrawn three times after public protest. The most recent campaign collected 11,000 signatures in a town of 40,000 people.",
        task: "Which paragraph contains a mention of a condition attached to a gift?",
        options: ["A", "B", "C"],
        answer: 0,
        why: "'A mention of' can be brief. Paragraph A: the money was given 'on condition that the council paid for its upkeep for ever'. The gift is the manufacturer's money; the condition is the upkeep.",
        trap: "Brief mention inside a paragraph about something else"
      },
      {
        text: "A  The town's library opened in 1904 with money from a steel manufacturer, on condition that the council paid for its upkeep for ever. The council agreed, and has regretted it in every budget since.\nB  Visits peaked in the 1970s at around 400,000 a year. They have fallen steadily since, and in 2019 were below 90,000, though loans of electronic books, which the library began offering in 2012, have doubled in the last five years.\nC  Proposals to close the building have been made three times and withdrawn three times after public protest. The most recent campaign collected 11,000 signatures in a town of 40,000 people.",
        task: "Which paragraph contains an example of a service that is becoming more popular?",
        options: ["A", "B", "C"],
        answer: 1,
        why: "Paragraph B is mostly about decline, which makes candidates skip it, but its last clause says 'loans of electronic books ... have doubled'. Doubling is becoming more popular. The answer sits inside a paragraph whose main message is the opposite.",
        trap: "Answer inside a paragraph with the opposite main idea"
      },
      {
        text: "A  The town's library opened in 1904 with money from a steel manufacturer, on condition that the council paid for its upkeep for ever. The council agreed, and has regretted it in every budget since.\nB  Visits peaked in the 1970s at around 400,000 a year. They have fallen steadily since, and in 2019 were below 90,000, though loans of electronic books, which the library began offering in 2012, have doubled in the last five years.\nC  Proposals to close the building have been made three times and withdrawn three times after public protest. The most recent campaign collected 11,000 signatures in a town of 40,000 people.",
        task: "Which paragraph contains figures that show how strongly local people feel about the library?",
        options: ["A", "B", "C"],
        answer: 2,
        why: "Figures plus feeling. Paragraph C: '11,000 signatures in a town of 40,000 people' shows the strength of public feeling. Paragraph B has more figures, but they measure visits, not feeling.",
        trap: "Figures in two paragraphs; only one fits the content"
      },
      {
        text: "A  The town's library opened in 1904 with money from a steel manufacturer, on condition that the council paid for its upkeep for ever. The council agreed, and has regretted it in every budget since.\nB  Visits peaked in the 1970s at around 400,000 a year. They have fallen steadily since, and in 2019 were below 90,000, though loans of electronic books, which the library began offering in 2012, have doubled in the last five years.\nC  Proposals to close the building have been made three times and withdrawn three times after public protest. The most recent campaign collected 11,000 signatures in a town of 40,000 people.",
        task: "Which paragraph contains a reference to a decision that the council now wishes it had not made?",
        options: ["A", "B", "C"],
        answer: 0,
        why: "Paragraph A, second sentence: 'The council agreed, and has regretted it in every budget since.' Agreeing is the decision; regretting is wishing it had not been made. C mentions decisions to close, but those were withdrawn, not regretted. If A was already your answer to an earlier item, the NB allows it again.",
        trap: "Letter used more than once"
      }
    ]
  },
  testTip: "Leave this type until last on its passage, search by the shape of the sentence (a number, a name, a because, a than) rather than by the words, and never assume the answers are in order."
});

/* ------------------------------------------------------------------ */
/* 5. MATCHING FEATURES                                                */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "matchfeatures",
  name: "Matching features",
  instruction: "Look at the following statements (Questions 24-27) and the list of researchers below.\nMatch each statement with the correct researcher, A-E.\nWrite the correct letter, A-E, in boxes 24-27 on your answer sheet.\nNB You may use any letter more than once.",
  inShort: "This type tests whether you can connect a finding, claim or event to the right person, place, period or organisation named in the text; marks go to the candidate who maps every mention of every name before trying to match anything.",
  looksLike: "A short box lists the features (usually people, sometimes countries, companies, periods or theories) as letters A to E. Below it are four to six statements. Each statement paraphrases something the text attributes to one feature. The statements are not in passage order, some letters may be used twice, and one or two letters may not be used at all.",
  steps: [
    ["Read the box and scan for every occurrence of every name", "Take the first name in the box, scan the whole passage, and mark each place it appears. Repeat for each name. Names are capitalised, so this is fast. Note that a person introduced in paragraph two can be quoted again in paragraph six."],
    ["Mark pronoun references too", "After a name, the text often continues with 'he', 'she', 'his team' or 'the study'. Mark those sentences as belonging to the same name. Many answers are in the pronoun sentence, not the one with the name."],
    ["Read the statements and underline the claim", "For each statement, mark the verb and object: 'found that costs rose', 'argued against regulation', 'was the first to measure'. This is what you look for in the marked sentences."],
    ["Match statement to the marked sentences, not to the paragraph", "Go to the marked sentences for each name and look for a paraphrase of the claim. Ignore the rest of the paragraph: a finding described in a paragraph about Smith may belong to Jones, who is quoted in the middle of it."],
    ["Check who is actually making the claim", "The text can say 'Halvorsen disputes Doyle's conclusion that prices fell'. The conclusion that prices fell belongs to Doyle; the dispute belongs to Halvorsen. Match the statement to the person the text credits, not to the nearest name."],
    ["Watch the count", "If there are four statements and five names, at least one name is unused, and with the NB one name may be used twice. Do not force every name to get an answer."]
  ],
  traps: [
    ["The nearest name", "The statement's idea appears in a sentence that sits between two names. Candidates attach it to whichever name is closer. Trace the sentence back to its subject: whose finding, whose words, whose experiment?"],
    ["One researcher reporting another", "'As Rybak noted, Ferrante's earlier work had already shown this.' The work is Ferrante's; Rybak only mentions it. Statements are matched to the person who did or said the thing, unless the statement is specifically about commenting on someone else's work."],
    ["The pronoun gap", "The name appears once, in the first sentence of a paragraph, and the next four sentences use 'she'. The answer is in sentence four. Candidates who only check the sentence with the name miss it."],
    ["Agreeing and disagreeing", "Two researchers hold opposite views, and the statement gives one of them. Match the view, not the topic. Both names will be near the topic words."],
    ["The unused letter", "Not every name in the box has a statement. Candidates feel that a letter 'must' be used and change a right answer to fit. Check the NB and accept that a letter may have no match."],
    ["Dates and periods as features", "When the features are periods (the 1960s, the early twentieth century), the text may give a specific year that falls inside one of the periods rather than naming the period. Work out which range the year falls in."]
  ],
  grammar: "Not a grammar type, but attribution verbs matter: claimed, found, argued, doubted, confirmed, rejected. A statement that says 'found' must match a finding, not a suggestion; 'questioned' must match doubt, not agreement.",
  timing: "Two minutes to map the names, then about one minute per statement. Six to eight minutes in total for a set of five.",
  examples: [
    {
      title: "Worked example 1: the pronoun sentence holds the answer",
      text: "The first systematic study of why people abandon new year resolutions was carried out by the psychologist Marta Keller in 1989. She followed 200 volunteers for six months and found that the resolutions most likely to survive were those that described a specific action rather than a general outcome. Her colleague Daniel Oyelaran later questioned the sample, which was drawn entirely from university staff, and repeated the study with a wider group. His results were broadly the same, though the advantage of specific resolutions was smaller than Keller had reported.",
      task: "Match the statement with the correct researcher, A or B.\nA  Marta Keller\nB  Daniel Oyelaran\nStatement: Precisely worded resolutions were the ones most often kept.",
      answer: "A",
      walkthrough: [
        "Map the names. Keller: sentence one ('carried out by'), sentence two ('She'), sentence four ('than Keller had reported'). Oyelaran: sentence three ('Her colleague Daniel Oyelaran'), sentence four ('His results').",
        "Underline the claim: precisely worded resolutions (specific) were most often kept (survived).",
        "Keller's pronoun sentence: 'She ... found that the resolutions most likely to survive were those that described a specific action'. 'Specific action' is 'precisely worded'; 'most likely to survive' is 'most often kept'.",
        "Oyelaran's results were 'broadly the same', so he also found this, but the statement describes the finding in its original form, which the text credits to Keller. The sentence with 'She' decides it: A."
      ]
    },
    {
      title: "Worked example 2: who is doing the questioning",
      text: "The first systematic study of why people abandon new year resolutions was carried out by the psychologist Marta Keller in 1989. She followed 200 volunteers for six months and found that the resolutions most likely to survive were those that described a specific action rather than a general outcome. Her colleague Daniel Oyelaran later questioned the sample, which was drawn entirely from university staff, and repeated the study with a wider group. His results were broadly the same, though the advantage of specific resolutions was smaller than Keller had reported.",
      task: "Match the statement with the correct researcher, A or B.\nA  Marta Keller\nB  Daniel Oyelaran\nStatement: An earlier study had used participants who were too similar to each other.",
      answer: "B",
      walkthrough: [
        "Claim: criticised an earlier study for its participants being too similar.",
        "The sample 'drawn entirely from university staff' is Keller's sample, and her name is in the same paragraph, so A is tempting. But the statement is about who made the criticism, not whose sample it was.",
        "Text: 'Her colleague Daniel Oyelaran later questioned the sample, which was drawn entirely from university staff'. 'Questioned' is the attribution verb; 'drawn entirely from university staff' is 'too similar to each other'.",
        "The person who questioned is Oyelaran: B. This is the nearest-name trap in reverse: Keller owns the sample, Oyelaran owns the criticism."
      ]
    },
    {
      title: "Worked example 3: three names, a reported view and a smaller claim",
      text: "Not all researchers accept that the wording of a resolution matters at all. Priya Chandran, reviewing thirty studies in 2015, concluded that the apparent effect disappears once the person's past success at similar goals is taken into account. Oyelaran has replied that Chandran's review mixed studies of very different quality. Keller, now retired, has said only that she would design the original study differently today, without specifying how.",
      task: "Match the statement with the correct researcher, A, B or C.\nA  Marta Keller\nB  Daniel Oyelaran\nC  Priya Chandran\nStatement: The way a resolution is phrased has no real effect on whether it is kept.",
      answer: "C",
      walkthrough: [
        "Map: Chandran, sentence two ('concluded'); Oyelaran, sentence three ('has replied'); Keller, sentence four ('has said').",
        "Claim: wording has no real effect. The first sentence raises this view ('Not all researchers accept ...') without naming anyone, so keep reading.",
        "Chandran 'concluded that the apparent effect disappears once ... past success ... is taken into account'. 'Apparent effect disappears' is 'no real effect'. Attribution verb 'concluded' matches a claim.",
        "Oyelaran attacks Chandran's review; he does not hold the view. Keller says she would redesign the study, which is not the same as saying wording has no effect. Only C makes the statement's claim."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        text: "The debate over how the moai statues of Easter Island were moved has run for a century. Thor Heyerdahl, in the 1950s, had islanders drag a statue on a wooden sledge and declared the question settled. The archaeologist Jo Anne Van Tilburg later calculated that sledges would have needed more timber than the island ever had. In 2012, Carl Lipo and Terry Hunt showed that a statue could be 'walked' upright by three teams pulling on ropes, and argued that the islanders' own tradition, that the statues walked, had been literal all along.",
        task: "Which researcher showed that an earlier method would have required resources the island did not have?",
        options: ["A  Thor Heyerdahl", "B  Jo Anne Van Tilburg", "C  Carl Lipo and Terry Hunt"],
        answer: 1,
        why: "Van Tilburg 'calculated that sledges would have needed more timber than the island ever had'. Timber is the resource; Heyerdahl's sledge is the earlier method. Heyerdahl is nearest to 'sledge', but the calculation is hers.",
        trap: "Nearest name"
      },
      {
        text: "The debate over how the moai statues of Easter Island were moved has run for a century. Thor Heyerdahl, in the 1950s, had islanders drag a statue on a wooden sledge and declared the question settled. The archaeologist Jo Anne Van Tilburg later calculated that sledges would have needed more timber than the island ever had. In 2012, Carl Lipo and Terry Hunt showed that a statue could be 'walked' upright by three teams pulling on ropes, and argued that the islanders' own tradition, that the statues walked, had been literal all along.",
        task: "Which researcher claimed that a local story should be taken at face value?",
        options: ["A  Thor Heyerdahl", "B  Jo Anne Van Tilburg", "C  Carl Lipo and Terry Hunt"],
        answer: 2,
        why: "Lipo and Hunt 'argued that the islanders' own tradition ... had been literal all along'. 'Tradition' is the local story; 'literal' is 'at face value'. Heyerdahl used islanders in his test, but made no claim about their tradition.",
        trap: "Keyword 'islanders' near the wrong name"
      },
      {
        text: "Three explanations have been offered for why the town of Hallam lost half its population between 1850 and 1900. The historian Edith Marlow blamed the closure of the lead mines, which had employed most of the men. Her student, Robert Finch, accepted the mines as the trigger but argued that the decisive factor was the railway, which bypassed the town by six miles and made it easy to leave. More recently, Samuel Oduya has pointed out that the parish records show deaths exceeding births from 1860 onwards, and suggests that disease, not economics, did most of the damage.",
        task: "Which historian believed that transport was the most important cause?",
        options: ["A  Edith Marlow", "B  Robert Finch", "C  Samuel Oduya"],
        answer: 1,
        why: "Finch 'argued that the decisive factor was the railway'. 'Decisive' is 'most important'; the railway is transport. He accepts the mines only as the trigger, so he is not the answer for the mining explanation.",
        trap: "Agreeing in part, differing on the main point"
      },
      {
        text: "Three explanations have been offered for why the town of Hallam lost half its population between 1850 and 1900. The historian Edith Marlow blamed the closure of the lead mines, which had employed most of the men. Her student, Robert Finch, accepted the mines as the trigger but argued that the decisive factor was the railway, which bypassed the town by six miles and made it easy to leave. More recently, Samuel Oduya has pointed out that the parish records show deaths exceeding births from 1860 onwards, and suggests that disease, not economics, did most of the damage.",
        task: "Which historian based an explanation on official documents?",
        options: ["A  Edith Marlow", "B  Robert Finch", "C  Samuel Oduya"],
        answer: 2,
        why: "Oduya 'pointed out that the parish records show deaths exceeding births'. Parish records are official documents. The others are not described as using any particular source.",
        trap: "Statement about method rather than conclusion"
      },
      {
        text: "Three explanations have been offered for why the town of Hallam lost half its population between 1850 and 1900. The historian Edith Marlow blamed the closure of the lead mines, which had employed most of the men. Her student, Robert Finch, accepted the mines as the trigger but argued that the decisive factor was the railway, which bypassed the town by six miles and made it easy to leave. More recently, Samuel Oduya has pointed out that the parish records show deaths exceeding births from 1860 onwards, and suggests that disease, not economics, did most of the damage.",
        task: "Which historian's view is rejected most directly by Samuel Oduya's suggestion?",
        options: ["A  Edith Marlow", "B  Robert Finch", "C  Both Marlow and Finch equally"],
        answer: 2,
        why: "Oduya says 'disease, not economics'. Both the mines (Marlow) and the railway's effect on leaving (Finch) are economic explanations, so his suggestion rejects both. Read what the text sets against what: disease against economics, not disease against mines.",
        trap: "Two views grouped by the text"
      },
      {
        text: "Why do we yawn? The oldest explanation, that yawning draws in extra oxygen, was tested by Robert Provine in the 1980s: giving volunteers pure oxygen did not reduce their yawning, and he concluded that the oxygen theory was dead. Andrew Gallup proposed instead that yawning cools the brain, and showed that people yawn less when holding a cold pack to the forehead. Provine has since written that Gallup's results are interesting but that the cooling effect is too small to matter.",
        task: "Which researcher produced evidence against a long-standing idea?",
        options: ["A  Robert Provine", "B  Andrew Gallup"],
        answer: 0,
        why: "'The oldest explanation' is the long-standing idea; Provine 'tested' it and 'concluded that the oxygen theory was dead'. Gallup proposed a new idea rather than attacking the old one.",
        trap: "Distinguish disproving an old idea from proposing a new one"
      },
      {
        text: "Why do we yawn? The oldest explanation, that yawning draws in extra oxygen, was tested by Robert Provine in the 1980s: giving volunteers pure oxygen did not reduce their yawning, and he concluded that the oxygen theory was dead. Andrew Gallup proposed instead that yawning cools the brain, and showed that people yawn less when holding a cold pack to the forehead. Provine has since written that Gallup's results are interesting but that the cooling effect is too small to matter.",
        task: "Which researcher has argued that a measured effect is not large enough to be meaningful?",
        options: ["A  Robert Provine", "B  Andrew Gallup"],
        answer: 0,
        why: "The last sentence: 'Provine has since written that ... the cooling effect is too small to matter.' The effect is Gallup's, but the argument that it is too small is Provine's. The same letter is the answer to two items; the NB allows that.",
        trap: "One researcher commenting on another's result; letter reused"
      }
    ]
  },
  testTip: "Spend the first two minutes marking every name and every 'he', 'she' and 'their' that follows it; then each statement is a thirty-second check of three or four marked sentences rather than a search of the whole passage."
});

/* ------------------------------------------------------------------ */
/* 6. MATCHING SENTENCE ENDINGS                                        */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "endings",
  name: "Matching sentence endings",
  instruction: "Complete each sentence with the correct ending, A-F, below.\nWrite the correct letter, A-F, in boxes 24-27 on your answer sheet.",
  inShort: "This type tests whether you can locate the sentence a stem refers to and pick the ending that matches its meaning and its grammar; marks go to the candidate who finds the text first and reads the endings second.",
  looksLike: "Four or five sentence beginnings (stems) on the left and a list of six or seven endings, lettered A to G, in a box. The stems follow the order of the passage; the endings do not. Every ending is written so that it could follow at least one stem grammatically, and the extra endings are usually true statements from the passage attached to the wrong subject.",
  steps: [
    ["Read the stem and underline its subject", "The stem names a thing or person: 'The soil beneath city parks', 'Combined sewers built in the nineteenth century'. That subject is what you scan for. Do not read the endings yet; they will plant ideas in your head."],
    ["Find the sentence in the passage and read it to the end", "Stems are in passage order, so scan forward from the last answer. Read the whole sentence about that subject, including any clause after a comma; the ending usually paraphrases the second half."],
    ["Finish the stem in your own words", "Before looking at the list, complete the sentence from the text: 'The soil beneath city parks ... is so packed down it acts like concrete.' Now you know what you are looking for."],
    ["Scan the endings for a paraphrase of your version", "Look for the ending that means the same as what you wrote. Expect synonyms: packed down becomes compacted; acts like concrete becomes cannot absorb water."],
    ["Check grammar and sense together", "Read the full sentence, stem plus ending. It must be grammatical (singular subject with singular verb, no doubled verb) and it must say what the text says. An ending that is grammatical but changes the meaning is wrong."],
    ["Cross out the ending you used", "Each ending is used once. Striking it out shrinks the list for the next stem."]
  ],
  traps: [
    ["The true-but-wrong ending", "An ending states something the passage says, but about a different subject. Candidates recognise it from the text and choose it. The ending must be what the text says about this stem's subject, not merely something the text says."],
    ["The grammatical fit", "Several endings fit the stem grammatically, so grammar alone rarely decides. Use grammar to eliminate the impossible ones, then meaning to choose among the rest."],
    ["The split sentence", "The text sentence has two halves joined by 'although' or 'but'. One ending matches the first half, which is a concession, and another matches the second, which is the point. The stem usually wants the second half; check which half the stem's verb leads into."],
    ["Endings that contain stem words", "A wrong ending repeats a noun from the stem or the text. The right ending usually repeats nothing. Treat shared words as a warning."],
    ["The stem that looks like two sentences", "A stem such as 'Streams that have been enclosed in pipes' is a noun phrase, not a sentence; the ending must contain the verb. Candidates choose an ending that begins with a second subject and produce nonsense."],
    ["Reading the endings first", "If you read the list before the text, every ending seems plausible and you start matching on vocabulary. Always text first, endings last."]
  ],
  grammar: "The completed sentence must be a correct sentence. Check number (a plural stem needs a plural verb in the ending), tense consistency, and that the ending does not supply a second subject when the stem already has one.",
  timing: "About one minute per stem, five to six minutes for the set. If two endings both seem right, re-read the text sentence once; if still unsure, pick the one with fewer words in common with the stem and move on.",
  examples: [
    {
      title: "Worked example 1: text first, list second",
      text: "The mechanical clocks of the fourteenth century were astonishing machines, but they were not accurate. Driven by a falling weight and regulated by a swinging bar called a foliot, the best of them gained or lost a quarter of an hour a day, and they had no minute hand because a minute hand would have been meaningless. Accuracy came only in 1656, when the Dutch scientist Christiaan Huygens replaced the foliot with a pendulum, whose swing takes the same time whether it is wide or narrow. Within a decade the daily error of a good clock had fallen to under a minute.",
      task: "Complete each sentence with the correct ending, A-E.\n1  Early mechanical clocks\n2  The pendulum\nA  was invented by a Dutch scientist.\nB  were too imprecise for a minute hand to be useful.\nC  keeps time because the length of its swing does not affect its speed.\nD  were driven by a swinging bar.\nE  lost about a minute a day.",
      answer: "1 B, 2 C",
      walkthrough: [
        "Stem 1 subject: early mechanical clocks. Find: first two sentences. Own completion: 'were not accurate, so a minute hand would have been meaningless'.",
        "Scan the endings. B: 'too imprecise for a minute hand to be useful' paraphrases 'not accurate' and 'a minute hand would have been meaningless'. D is a true-but-wrong ending: the clocks were driven by a weight and regulated by the bar; the text does not say driven by a swinging bar. E is the error of a good clock after Huygens, not of the early clocks. Answer B.",
        "Stem 2 subject: the pendulum. Find: sentence three. Own completion: 'has a swing that takes the same time whether wide or narrow'. C paraphrases that: 'the length of its swing does not affect its speed'.",
        "A is tempting because Huygens was Dutch, but the text says he 'replaced the foliot with a pendulum', not that he invented the pendulum. A is the true-sounding ending that the text does not actually state. Grammar check: 'The pendulum keeps' is singular and correct. Answer C."
      ]
    },
    {
      title: "Worked example 2: the split sentence",
      text: "Pendulum clocks had one obvious limitation: they could not be used at sea, where the rolling of the ship destroyed the regular swing. Navigators therefore continued to estimate their position by dead reckoning, which worked well on short voyages but could place a ship fifty miles from its true position after a month at sea. The solution, a spring-driven clock in a case that kept it level, was built by the carpenter John Harrison, although it took him more than thirty years and the government board that had promised a reward resisted paying him until the king intervened.",
      task: "Complete each sentence with the correct ending, A-E.\n1  Dead reckoning\n2  John Harrison's clock\nA  was difficult to use on short voyages.\nB  was completed quickly once the reward was announced.\nC  became unreliable over longer distances.\nD  could not be used at sea.\nE  did not bring him an immediate reward.",
      answer: "1 C, 2 E",
      walkthrough: [
        "Stem 1: dead reckoning. Sentence two: 'worked well on short voyages but could place a ship fifty miles from its true position after a month at sea'. The sentence splits at 'but'. A takes the first half and reverses it ('difficult ... on short voyages' contradicts 'worked well'). C takes the second half: 'fifty miles from its true position after a month' is 'unreliable over longer distances'. Answer C.",
        "D ('could not be used at sea') is true of pendulum clocks, not of dead reckoning, which was used at sea. True-but-wrong.",
        "Stem 2: Harrison's clock. Sentence three, after 'although': 'took him more than thirty years' and 'the government board ... resisted paying him'. B contradicts both halves. E paraphrases the second: 'resisted paying him' is 'did not bring him an immediate reward'.",
        "Grammar: 'John Harrison's clock did not bring him' reads correctly. Answer E."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        text: "Saffron is the most expensive spice in the world because of how it is harvested. Each crocus flower produces only three red threads, which must be picked by hand on the morning the flower opens, and about 150,000 flowers are needed for a single kilogram of dried spice. The plant itself is not difficult to grow and tolerates poor soil, which is why it has spread from its original home in the eastern Mediterranean to Spain, Iran and Kashmir.",
        task: "Complete the sentence with the correct ending.\nThe high price of saffron",
        options: ["A  is due to the cost of the land it grows on.", "B  results from the amount of labour needed to collect it.", "C  reflects how rare the crocus plant is."],
        answer: 1,
        why: "Text: expensive 'because of how it is harvested', 'picked by hand', '150,000 flowers ... for a single kilogram'. That is labour. C is contradicted: the plant 'is not difficult to grow'. A: land is not mentioned.",
        trap: "True-sounding ending contradicted by the text (C)"
      },
      {
        text: "Saffron is the most expensive spice in the world because of how it is harvested. Each crocus flower produces only three red threads, which must be picked by hand on the morning the flower opens, and about 150,000 flowers are needed for a single kilogram of dried spice. The plant itself is not difficult to grow and tolerates poor soil, which is why it has spread from its original home in the eastern Mediterranean to Spain, Iran and Kashmir.",
        task: "Complete the sentence with the correct ending.\nThe saffron crocus",
        options: ["A  can only be grown in the eastern Mediterranean.", "B  must be picked by hand on the morning it opens.", "C  is now cultivated in several countries because it is undemanding."],
        answer: 2,
        why: "Text: 'not difficult to grow and tolerates poor soil, which is why it has spread ... to Spain, Iran and Kashmir'. 'Undemanding' paraphrases 'not difficult to grow'. B is true of the threads, not of the plant; the stem's subject is the plant. A is contradicted by 'has spread'.",
        trap: "True-but-wrong subject (B)"
      },
      {
        text: "The Dutch tulip market of 1636 is usually described as the first financial bubble, but recent research suggests the story has been exaggerated. Prices for a few rare bulbs did reach absurd levels, and a handful of traders were ruined when the market collapsed in February 1637. Most of the famous contracts, however, were never settled, because the courts refused to enforce them, and the wider Dutch economy was barely affected.",
        task: "Complete the sentence with the correct ending.\nMany of the contracts made during the tulip boom",
        options: ["A  were cancelled because the law would not uphold them.", "B  ruined the traders who had signed them.", "C  caused lasting damage to the Dutch economy."],
        answer: 0,
        why: "Text: 'Most of the famous contracts, however, were never settled, because the courts refused to enforce them'. 'Courts refused to enforce' is 'the law would not uphold'. B is true of 'a handful of traders', not of the contracts in general. C is contradicted: 'barely affected'.",
        trap: "Split sentence: the point is after 'however'"
      },
      {
        text: "The Dutch tulip market of 1636 is usually described as the first financial bubble, but recent research suggests the story has been exaggerated. Prices for a few rare bulbs did reach absurd levels, and a handful of traders were ruined when the market collapsed in February 1637. Most of the famous contracts, however, were never settled, because the courts refused to enforce them, and the wider Dutch economy was barely affected.",
        task: "Complete the sentence with the correct ending.\nAccording to recent research, the usual account of the tulip market",
        options: ["A  overstates what actually happened.", "B  underestimates the number of traders ruined.", "C  were based on court records."],
        answer: 0,
        why: "Text: 'recent research suggests the story has been exaggerated'. 'Exaggerated' is 'overstates'. C fails the grammar check: the stem's subject is singular ('the usual account'), so 'were based' cannot follow it. B is not in the text.",
        trap: "Grammar eliminates one option (C)"
      },
      {
        text: "Lichens are not single organisms but partnerships: a fungus provides the structure and a layer of algae inside it makes sugar from sunlight. The arrangement lets lichens grow where neither partner could survive alone, on bare rock, in deserts and in Antarctica, but it also makes them slow. Some crusts on rock grow less than a millimetre a year, and the largest patches may be several thousand years old.",
        task: "Complete the sentence with the correct ending.\nBecause of the way the two partners cooperate, lichens",
        options: ["A  grow faster than either partner would alone.", "B  are able to live in places that would otherwise be uninhabitable.", "C  are among the oldest living things on Earth."],
        answer: 1,
        why: "Text: 'The arrangement lets lichens grow where neither partner could survive alone, on bare rock, in deserts and in Antarctica'. A is the opposite: the arrangement 'makes them slow'. C may be true, but the text links age to slow growth, not to cooperation, and the stem begins with 'because of the way the two partners cooperate'.",
        trap: "Cause in the stem must match the cause in the text"
      },
      {
        text: "Lichens are not single organisms but partnerships: a fungus provides the structure and a layer of algae inside it makes sugar from sunlight. The arrangement lets lichens grow where neither partner could survive alone, on bare rock, in deserts and in Antarctica, but it also makes them slow. Some crusts on rock grow less than a millimetre a year, and the largest patches may be several thousand years old.",
        task: "Complete the sentence with the correct ending.\nThe algae within a lichen",
        options: ["A  provide the lichen with its physical structure.", "B  produce the food for the partnership.", "C  grow less than a millimetre a year."],
        answer: 1,
        why: "Text: 'a layer of algae inside it makes sugar from sunlight'. Sugar made from sunlight is food. A belongs to the fungus. C is said of 'crusts on rock', the whole lichen, not the algae.",
        trap: "Ending that belongs to the other partner (A)"
      }
    ]
  },
  testTip: "Cover the box of endings with your hand, finish each stem from the text in your own words, and only then look for the ending that says the same thing; read the full sentence aloud in your head before you commit."
});

/* ------------------------------------------------------------------ */
/* 7. MULTIPLE CHOICE (one answer)                                     */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "mcq",
  name: "Multiple choice",
  instruction: "Choose the correct letter, A, B, C or D.\nWrite the correct letter in boxes 28-31 on your answer sheet.",
  inShort: "This type tests whether you can find the exact sentence a question is about and recognise its meaning in different words among three options written to look right; marks go to the candidate who eliminates by the text and not by plausibility.",
  looksLike: "Four to six questions, each with a stem and four options A to D. Stems are either questions ('What does the writer say about ...?') or unfinished sentences ('The writer mentions the 2009 trial in order to ...'). Questions follow passage order, and each is usually anchored to one or two sentences. Every option contains vocabulary from the passage; only one matches the meaning.",
  steps: [
    ["Read the stem only and underline its anchor", "Cover the options. Mark the name, number or topic noun in the stem, and note what the stem is asking for: a fact, a reason, a purpose, the writer's view. 'In order to' asks for purpose; 'what does the writer say about' asks for a stated claim."],
    ["Locate the sentence and read the whole of it", "Scan for the anchor, then read the sentence and the one after it. Options are often built from the second sentence. Do not answer from the first clause alone."],
    ["Answer in your own words before reading the options", "Say to yourself what the text says on this point. This gives you something to compare the options with, so the options cannot persuade you."],
    ["Eliminate each option against the text, not against common sense", "Read A. Find the words in the text that make it true or false. Mark it with a cross if any part of it is contradicted or absent. Repeat for B, C, D. An option that is sensible but not in the text is wrong."],
    ["Check the survivor says what the question asked", "The remaining option must answer the stem. A true statement that answers a different question (a fact when a reason was asked for) is wrong even though the text supports it."],
    ["If two survive, compare them word by word", "Find the one word that differs (all/most, caused/allowed, before/after) and check that word against the text. One of them will fail."]
  ],
  traps: [
    ["The word-lift option", "A wrong option reuses three or four words from the text in a sentence that means something different. The right option often shares no words with the passage. The more an option looks copied, the harder you should check it."],
    ["Half true", "An option makes two claims; the text supports one and not the other. 'Was cheap and widely used' when the text says cheap but rarely used. Every part of the option must be in the text."],
    ["True but not the answer", "The option is supported by the passage, but it does not answer the stem. If the stem asks why something happened, an option describing what happened is wrong however true it is."],
    ["The wrong sentence", "The anchor word appears twice in the passage. The question is about one occurrence; an option is built from the other. Check the stem's full wording to see which occurrence it points to."],
    ["The strengthened claim", "The text says 'may have contributed'; the option says 'was the cause'. Direction right, strength wrong. Treat the option as unsupported."],
    ["The main idea question", "A final question asks about the writer's purpose or the best summary of the passage. Options that describe one paragraph are wrong, even if accurate. The answer must cover the whole text."]
  ],
  grammar: "For unfinished-sentence stems, read stem plus option as one sentence; if the result is ungrammatical or changes the stem's subject, the option is wrong regardless of meaning.",
  timing: "About ninety seconds per question. Four questions should take six minutes. A question you cannot decide after two minutes gets your best elimination guess; never leave a multiple-choice box empty.",
  examples: [
    {
      title: "Worked example 1: own answer first, then eliminate",
      text: "The sea otter was hunted almost to extinction for its fur, which is the densest of any mammal: up to a million hairs on a square inch of skin. By 1911, when an international treaty finally banned the trade, perhaps two thousand animals remained, scattered along a coastline that had once held hundreds of thousands. Recovery since then has been real but uneven. Populations in Alaska have returned to something like their former size, while those in California have stalled at a few thousand, held down, most biologists believe, by shark attacks rather than by any shortage of food.",
      task: "What does the writer say about sea otters in California?\nA  They have recovered as strongly as those in Alaska.\nB  Their numbers are limited mainly by a lack of food.\nC  Their population has stopped growing.\nD  They are still hunted for their fur.",
      answer: "C",
      walkthrough: [
        "Stem anchor: California. Asking for a stated fact. Locate: last sentence, 'those in California have stalled at a few thousand, held down ... by shark attacks rather than by any shortage of food'.",
        "Own answer: numbers have stopped at a few thousand, because of sharks, not food.",
        "A: text says 'uneven' and contrasts Alaska ('returned') with California ('stalled'). Contradicted. B: text says 'rather than by any shortage of food'. This is the word-lift option: 'shortage of food' is in the text, but denied. D: hunting was banned in 1911; nothing says it continues. Absent.",
        "C: 'stalled' is 'stopped growing'. Answer C."
      ]
    },
    {
      title: "Worked example 2: a purpose question with a half-true option",
      text: "In the 1990s, the ecologist James Estes noticed that stretches of Alaskan coast with otters had thick forests of kelp, while stretches without them were bare rock grazed clean by sea urchins. Otters eat urchins; where the otters had been removed, urchin numbers exploded and the kelp went with them. Estes was not the first to see the pattern, but he was the first to measure it over hundreds of miles, and his work turned a local observation into a general principle: remove a predator, and the effects run all the way down to the plants.",
      task: "The writer mentions James Estes in order to\nA  show that otters depend on kelp for food.\nB  explain how a small study became a widely accepted idea.\nC  prove that sea urchins damage kelp forests.\nD  describe the first person to notice the link between otters and kelp.",
      answer: "B",
      walkthrough: [
        "Stem: 'in order to', so this asks why the writer brings Estes in, not what Estes found. Anchor: Estes. Locate: the whole extract, but the purpose is stated in the last sentence: 'his work turned a local observation into a general principle'.",
        "Own answer: Estes is there to show how a local observation became a general rule.",
        "A: otters eat urchins, not kelp. Contradicted. C: the text does say urchins graze the rock bare, so this is true, but it is a fact the extract contains, not the writer's purpose in naming Estes. True but not the answer. D: the text says 'Estes was not the first to see the pattern'. The half-true option: he was the first to measure it, not the first to notice it.",
        "B: 'local observation' is 'small study'; 'general principle' is 'widely accepted idea'; 'turned ... into' is 'became'. Answer B."
      ]
    },
    {
      title: "Worked example 3: the strengthened claim",
      text: "Does the return of the otter mean the return of the kelp? Along much of the Alaskan coast it has, and the forests now shelter fish, crabs and the young of several commercial species. In California the picture is less tidy. Kelp there has declined sharply since 2014, in waters where otters are present, and the cause appears to be a marine heatwave that killed the starfish which normally keep urchins in check. Otters may help kelp recover, researchers say, but they cannot do it alone, and they cannot do it at all where the water has become too warm for kelp to grow.",
      task: "What does the writer conclude about kelp in California?\nA  Otters have been unable to prevent its decline.\nB  Its decline was caused by the loss of otters.\nC  It will recover once sea temperatures fall.\nD  Otters are the main reason it has survived at all.",
      answer: "A",
      walkthrough: [
        "Stem anchor: kelp in California; asking for the writer's conclusion. Locate: sentences three to five.",
        "Own answer: kelp has declined despite the otters being there; the cause seems to be a heatwave that killed starfish; otters alone cannot fix it.",
        "B: contradicted; the decline happened 'in waters where otters are present'. C: the text says otters cannot help 'where the water has become too warm', which is a condition, not a prediction that kelp 'will recover'. Strengthened claim. D: 'main reason it has survived' is not in the text; the text says the opposite about otters' power.",
        "A: 'declined sharply ... in waters where otters are present' and 'they cannot do it alone' together mean otters have not prevented the decline. Answer A."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        text: "The idea of a universal language built from scratch is older than Esperanto. In 1668 the English clergyman John Wilkins published a scheme in which every word was constructed from symbols for its meaning, so that the word for a dog, for example, told you it was an animal, a mammal and a carnivore. The system was admired, discussed by the Royal Society and never used by anyone, including Wilkins.",
        task: "What does the writer say about Wilkins's language?",
        options: ["A  Its words encoded information about what they referred to.", "B  It was the basis for Esperanto.", "C  It was rejected by the Royal Society.", "D  It was used by a small group of scholars."],
        answer: 0,
        why: "Text: 'every word was constructed from symbols for its meaning, so that the word for a dog ... told you it was an animal'. That is encoding information. C is contradicted ('admired, discussed'); D is contradicted ('never used by anyone'); B is not in the text, which only says the idea is 'older than Esperanto'.",
        trap: "Word-lift options (C, D) contradicted by the text"
      },
      {
        text: "Esperanto itself, published in 1887 by Ludwik Zamenhof, an eye doctor from Bialystok, took the opposite approach: its vocabulary was borrowed from European languages and its grammar reduced to sixteen rules with no exceptions. Zamenhof's aim was not scholarly. He had grown up in a town where Poles, Russians, Germans and Jews lived side by side and could not talk to each other, and he believed that a shared second language would make them less likely to fight.",
        task: "According to the writer, Zamenhof created Esperanto because",
        options: ["A  he wanted a language that scholars would admire.", "B  he hoped it would reduce conflict between communities.", "C  European languages had too many exceptions.", "D  he needed to communicate with his patients."],
        answer: 1,
        why: "The stem asks for a reason. Text: 'he believed that a shared second language would make them less likely to fight'. A is contradicted ('not scholarly'). C describes a feature of the design, not his motive. D is invented from 'eye doctor'.",
        trap: "True feature offered as a reason (C)"
      },
      {
        text: "Esperanto never became the world's second language, but it did not die either. Estimates of the number of speakers range from one hundred thousand to two million, depending on how much ability counts as speaking, and a few thousand people, mostly the children of enthusiasts, have grown up with it as a first language. It has a literature, an annual congress and, since 2012, a presence in online translation tools.",
        task: "What point does the writer make about the number of Esperanto speakers?",
        options: ["A  It is now close to two million.", "B  It has fallen since the language was created.", "C  Most of them learned it as children.", "D  It cannot be stated precisely because speaking is hard to define."],
        answer: 3,
        why: "Text: estimates 'range from one hundred thousand to two million, depending on how much ability counts as speaking'. The range exists because 'speaking' is undefined. A takes the top of the range as the fact. C reverses the text: only 'a few thousand' learned it first. B is not mentioned.",
        trap: "Strengthened claim (A) and reversed quantity (D)"
      },
      {
        text: "Why did Esperanto survive when a dozen rival schemes vanished? Linguists point to its flexibility: because words are built from a small set of roots and affixes, speakers can coin new terms that any other speaker will understand, and the language has absorbed a century of new technology without a central authority deciding anything. Its rivals, designed to be more logical, were also more rigid, and rigidity, in a language, is fatal.",
        task: "The writer compares Esperanto with its rivals in order to",
        options: ["A  show that logical languages are easier to learn.", "B  argue that a language needs the ability to change in order to last.", "C  explain why Esperanto has a central authority.", "D  suggest that Esperanto's rivals were badly designed."],
        answer: 1,
        why: "Purpose question. The paragraph answers 'why did Esperanto survive' with flexibility, and ends 'rigidity, in a language, is fatal'. B states that principle. C is contradicted ('without a central authority'). D is too strong: the rivals were 'more logical', which is not bad design; their flaw was rigidity. A is not claimed.",
        trap: "Purpose, not fact; overstated option (D)"
      },
      {
        text: "Critics have always said that an invented language can have no culture, and therefore no reason for anyone to learn it. Esperantists reply that the culture exists and that the critics have simply never looked: there are Esperanto poets, Esperanto songs and Esperanto jokes that do not survive translation. The writer of this article, who has attended two congresses, can confirm the jokes, though not, on the evidence, the poetry.",
        task: "What is the writer's view of Esperanto culture?",
        options: ["A  It is entirely imaginary.", "B  It is richer than critics admit.", "C  It exists, though not every part of it is impressive.", "D  It consists mainly of translated works."],
        answer: 2,
        why: "The writer's own view is in the last sentence: 'can confirm the jokes, though not, on the evidence, the poetry'. That is partial acceptance. A is the critics' view; B is the Esperantists' view; the writer endorses neither fully. D contradicts 'do not survive translation'.",
        trap: "Views of other people offered as the writer's (A, B)"
      },
      {
        text: "Few things about Esperanto are as surprising as its treatment by governments. Hitler denounced it in Mein Kampf as a tool of a Jewish conspiracy, and Zamenhof's three children were all killed in the Holocaust. Stalin, having briefly encouraged it in the 1920s, had thousands of its speakers arrested in 1937 as suspected spies. A language designed to end conflict has rarely been seen as neutral by those who profit from conflict.",
        task: "What does the writer suggest in the final sentence?",
        options: ["A  Esperanto failed to prevent the wars of the twentieth century.", "B  Dictators have tended to regard a peaceful language as a threat.", "C  Esperanto speakers were often involved in espionage.", "D  Governments have generally supported Esperanto."],
        answer: 1,
        why: "The final sentence generalises from Hitler and Stalin: a language 'designed to end conflict has rarely been seen as neutral by those who profit from conflict'. B is that in other words. C takes the accusation ('suspected spies') as fact. D is contradicted by the whole paragraph. A is not what the sentence says.",
        trap: "Accusation reported as fact (C)"
      },
      {
        text: "Few things about Esperanto are as surprising as its treatment by governments. Hitler denounced it in Mein Kampf as a tool of a Jewish conspiracy, and Zamenhof's three children were all killed in the Holocaust. Stalin, having briefly encouraged it in the 1920s, had thousands of its speakers arrested in 1937 as suspected spies. A language designed to end conflict has rarely been seen as neutral by those who profit from conflict.",
        task: "What does the writer say about Stalin's attitude to Esperanto?",
        options: ["A  It was more tolerant than Hitler's.", "B  It was never made public.", "C  It was hostile from the beginning.", "D  It changed from support to persecution."],
        answer: 3,
        why: "Text: 'having briefly encouraged it in the 1920s, had thousands of its speakers arrested in 1937'. Encouragement then arrests: D. C is contradicted by 'encouraged'. A is a comparison the text does not make. B is not mentioned.",
        trap: "Half-true option (C: hostile, but not from the beginning)"
      }
    ]
  },
  testTip: "Read the stem, find the sentence, answer in your own words, and only then open the options; eliminate with a reason from the text for every cross, and when two remain, hunt for the single differing word."
});

/* ------------------------------------------------------------------ */
/* 8. MULTIPLE CHOICE (choose TWO)                                     */
/* ------------------------------------------------------------------ */
window.METHODS.reading.push({
  type: "mcq-multi",
  name: "Multiple choice: choose TWO",
  instruction: "Choose TWO letters, A-E.\nWrite the correct letters in boxes 30 and 31 on your answer sheet.",
  inShort: "This type tests whether you can check five claims against one section of the text and find the two that are actually made there; marks go to the candidate who treats each option as a separate True/False item rather than looking for 'the answer'.",
  looksLike: "One stem ('Which TWO of the following statements about X are made in the passage?') followed by five options A to E. Two are correct and each earns one mark; you write them in either order. The five options all refer to the same part of the passage, usually one or two paragraphs, and they are not in text order. Wrong options are built from the text: a true fact with one detail changed, or a claim the passage mentions as someone else's view.",
  steps: [
    ["Read the stem and find the section it covers", "The stem names a person, study or topic. Scan for it and mark the boundaries of the paragraph or paragraphs where it is discussed. Every option will be judged against this section only."],
    ["Read the whole section once", "Unlike single multiple choice, the two answers can come from any sentence in the section and in any order. Read it through before you look at the options, so that you know what is there."],
    ["Treat each option as a True/False statement", "Take A. Is this claim made in the section? Find the sentence that supports or contradicts it and mark A with a tick, a cross, or NG. Do the same for B to E. Do not stop after two ticks; a later option may be a better match and force you to re-check an earlier one."],
    ["Check each ticked option in full", "An option with two parts needs both in the text. If only one part is there, change the tick to a cross. This is where most marks are lost."],
    ["Count your ticks", "Exactly two ticks: write them. Three ticks: one is half true or borrowed from another section; compare each with the text again. One tick: among the crosses, the NG options are more likely to be right than the contradicted ones; re-read those."],
    ["Write both letters even if unsure of one", "A tick and a best guess give you a fair chance at two marks. A tick alone gives at most one."]
  ],
  traps: [
    ["Stopping at two", "Candidates find two plausible options early and stop checking. The third or fourth option may be the real answer and one of the early two a near miss. Always check all five."],
    ["The changed detail", "A wrong option repeats a sentence from the text with one element altered: a number, a country, 'before' for 'after', 'children' for 'adults'. Compare every detail, not just the main idea."],
    ["The reported view", "The section says 'critics claimed the method was unsafe'; an option says 'the method was unsafe'. The passage reports the claim; it does not make it. Check the stem: 'statements ... made in the passage' means made by the writer, not merely quoted."],
    ["The outside-section option", "One option is true, but the supporting sentence is in a different part of the passage. The stem limits you to statements about X; if the option is about something else, or supported elsewhere, it is wrong."],
    ["Two options that say the same thing", "If two options mean the same, at most one can be correct (usually neither). Do not pick both because they agree with each other."],
    ["Writing one letter in both boxes", "Boxes 30 and 31 take two different letters. One letter written twice scores one mark at most."]
  ],
  timing: "Three to four minutes for the pair of questions. Allow longer than for a single-answer item, since you must check five statements, but not more than four minutes.",
  examples: [
    {
      title: "Worked example 1: five options, five True/False decisions",
      text: "In 2008 the psychologist Anna Lindqvist set out to test the widespread belief that background music helps people study. She gave 120 university students a reading comprehension task under four conditions: silence, instrumental music, music with lyrics, and recorded café noise. Scores in silence and with instrumental music were almost identical. Scores fell by about ten per cent with lyrics and by slightly more with café noise. Lindqvist concluded that it is intelligible speech, not sound as such, that interferes with reading, and she later found the same pattern in a smaller group of secondary-school pupils.",
      task: "Which TWO of the following statements about Lindqvist's research are made in the passage?\nA  It involved participants of more than one age group.\nB  It showed that any kind of music reduces reading scores.\nC  It found that words, rather than noise in general, disrupt reading.\nD  It was carried out in a real café.\nE  It confirmed what most people already believed about music and study.",
      answer: "A and C",
      walkthrough: [
        "Section: the whole extract is about Lindqvist's research. Read it through.",
        "A: 'university students' and later 'secondary-school pupils'. Two age groups. Tick.",
        "B: 'Scores in silence and with instrumental music were almost identical'. Instrumental music did not reduce scores, so 'any kind of music' is contradicted. Cross.",
        "C: 'it is intelligible speech, not sound as such, that interferes with reading'. Speech is words; 'sound as such' is noise in general. Tick.",
        "D: café noise was 'recorded'. The study was not in a café. Changed detail. Cross.",
        "E: the 'widespread belief' was that music helps; the study found at best no effect, so it did not confirm the belief. Cross.",
        "Two ticks: A and C."
      ]
    },
    {
      title: "Worked example 2: three ticks, then a recount",
      text: "The findings were challenged in 2013 by a team at a Dutch university led by Pieter de Groot, who argued that Lindqvist's task had been too easy to show the benefits of music. In their version, students solved difficult algebra problems, and those listening to familiar instrumental music outperformed those in silence by a small but consistent margin. De Groot suggested that music can improve mood and that a better mood helps with tasks that require persistence. He accepted, however, that his result applied only to music the students had chosen themselves; unfamiliar music produced no benefit.",
      task: "Which TWO of the following statements about de Groot's study are made in the passage?\nA  It used a harder task than Lindqvist's.\nB  It found that music the participants knew well improved their performance.\nC  It proved that Lindqvist's conclusions were wrong.\nD  It showed that unfamiliar music damaged performance.\nE  It demonstrated that music improves people's mood.",
      answer: "A and B",
      walkthrough: [
        "Section: the extract about de Groot. Read it through.",
        "A: 'Lindqvist's task had been too easy' and 'difficult algebra problems'. Tick.",
        "B: 'familiar instrumental music outperformed ... silence' and 'applied only to music the students had chosen themselves'. Tick.",
        "C: de Groot 'challenged' the findings and 'argued' the task was too easy. Challenging is not proving wrong; the passage does not say Lindqvist was wrong. Strengthened claim. Cross.",
        "D: 'unfamiliar music produced no benefit'. No benefit is not damage. Changed detail. Cross.",
        "E: 'De Groot suggested that music can improve mood'. Many candidates tick this, giving three ticks. Recount: the verb is 'suggested', and the mood idea is his explanation of the result, not something the study measured. 'Demonstrated' is a strengthened claim. Change the tick to a cross.",
        "Two ticks remain: A and B. The three-tick moment is normal in this type; the fix is always to go back to the attribution verb and the exact detail."
      ]
    },
    {
      title: "Worked example 3: the reported view",
      text: "Teachers who read these studies have drawn opposite lessons. Some have banned headphones in homework clubs on the strength of Lindqvist's lyrics result; others cite de Groot and let pupils choose. A third group, who are probably right, point out that both studies measured performance over a single hour, and that nobody knows what happens to a habit of studying with music over a school year. Lindqvist herself has said she listens to the radio while marking.",
      task: "Which TWO of the following statements are made by the writer in the passage?\nA  Banning music in homework clubs is the correct response to the research.\nB  Neither study measured long-term effects.\nC  Teachers have responded to the research in different ways.\nD  Lindqvist does not practise what her research suggests.\nE  Pupils should always be allowed to choose their own music.",
      answer: "B and C",
      walkthrough: [
        "Stem: 'made by the writer'. So views reported from teachers do not count unless the writer endorses them.",
        "A: banning headphones is what 'some' teachers did. Reported, not endorsed. Cross. E: letting pupils choose is what 'others' did. Reported. Cross.",
        "B: the third group 'point out that both studies measured performance over a single hour', and the writer adds 'who are probably right'. The writer endorses this view, so it becomes the writer's statement. Tick.",
        "C: 'Teachers ... have drawn opposite lessons' is the writer's own sentence. Tick.",
        "D: Lindqvist listens to the radio while marking; her research was about lyrics and reading, and marking is not reading comprehension under test. The writer reports the fact without the judgement in D. The option adds an inference. Cross.",
        "Two ticks: B and C."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        text: "The Severn bore is a wave that travels up the River Severn in England against the current, formed when a large incoming tide is squeezed by the narrowing estuary. It occurs on about 130 days a year, but only a dozen or so of these produce a wave worth watching, and the largest, reaching two metres, come in spring and autumn. Surfers have ridden it since 1955, and the record for a single ride is more than fourteen kilometres.",
        task: "Which ONE of the following statements about the Severn bore is made in the passage? (In the exam, two such options would be correct.)",
        options: ["A  It is at its largest in summer.", "B  It is caused by the shape of the estuary acting on the tide.", "C  It can be surfed on 130 days each year.", "D  It was first surfed in the nineteenth century."],
        answer: 1,
        why: "Text: 'formed when a large incoming tide is squeezed by the narrowing estuary'. A is contradicted (spring and autumn). C changes a detail: it occurs on 130 days, but only a dozen produce a wave worth watching, and nothing says surfable on all 130. D is contradicted by 1955.",
        trap: "Changed detail (C)"
      },
      {
        text: "The Severn bore is a wave that travels up the River Severn in England against the current, formed when a large incoming tide is squeezed by the narrowing estuary. It occurs on about 130 days a year, but only a dozen or so of these produce a wave worth watching, and the largest, reaching two metres, come in spring and autumn. Surfers have ridden it since 1955, and the record for a single ride is more than fourteen kilometres.",
        task: "Which ONE of the following statements about the Severn bore is made in the passage?",
        options: ["A  It reaches a height of fourteen metres.", "B  It travels in the same direction as the river.", "C  Most of its occurrences are not impressive to watch.", "D  It is the largest tidal wave in the world."],
        answer: 2,
        why: "Text: 'only a dozen or so' of about 130 days 'produce a wave worth watching'. That means most are not worth watching. A swaps the fourteen-kilometre ride for a height. B is contradicted ('against the current'). D is not in the text.",
        trap: "Number attached to the wrong thing (A)"
      },
      {
        text: "A 2019 survey of 2,000 British adults by the Sleep Council found that 37 per cent regularly slept for less than six hours a night, up from 27 per cent in 2013. Respondents blamed work most often, followed by worry and by screens. The survey's authors noted that people tend to underestimate how long they sleep, so the true figure may be lower, and they were careful not to claim that short sleep was causing the rise in reported stress, which other surveys have also found.",
        task: "Which ONE of the following statements about the 2019 survey is made in the passage?",
        options: ["A  It found that the proportion of short sleepers had grown since 2013.", "B  It proved that lack of sleep causes stress.", "C  It measured how long people actually slept.", "D  It identified screens as the main cause of poor sleep."],
        answer: 0,
        why: "Text: '37 per cent ... up from 27 per cent in 2013'. B is explicitly rejected ('careful not to claim'). C is contradicted: respondents reported their sleep; the authors say people 'underestimate', so it was not measured. D changes the order: work was 'most often', screens third.",
        trap: "Claim the authors refused to make (B)"
      },
      {
        text: "A 2019 survey of 2,000 British adults by the Sleep Council found that 37 per cent regularly slept for less than six hours a night, up from 27 per cent in 2013. Respondents blamed work most often, followed by worry and by screens. The survey's authors noted that people tend to underestimate how long they sleep, so the true figure may be lower, and they were careful not to claim that short sleep was causing the rise in reported stress, which other surveys have also found.",
        task: "Which ONE of the following statements about the 2019 survey is made in the passage?",
        options: ["A  It included children as well as adults.", "B  Its respondents mostly blamed worry for their short sleep.", "C  It was the first survey to report rising stress.", "D  Its authors believed the real proportion of short sleepers might be smaller than reported."],
        answer: 3,
        why: "Text: 'people tend to underestimate how long they sleep, so the true figure may be lower'. A is contradicted ('adults'). C is contradicted ('other surveys have also found'). B changes the ranking: work first, worry second.",
        trap: "Ranking changed (B)"
      },
      {
        text: "Concrete is the most used material on earth after water, and the cement in it is responsible for about eight per cent of global carbon dioxide emissions. Roughly half of that comes from the fuel burned to heat limestone, and half from the chemical reaction itself, which releases carbon dioxide from the stone. Replacing the fuel with electricity from renewable sources would therefore address only part of the problem. Several companies are testing cements made from other minerals, but none has yet been produced at a scale that would matter.",
        task: "Which ONE of the following statements about cement is made in the passage?",
        options: ["A  Cleaner energy alone cannot remove its emissions.", "B  It accounts for eight per cent of the world's energy use.", "C  Alternative cements are already in widespread use.", "D  Its emissions come entirely from burning fuel."],
        answer: 0,
        why: "Text: 'Replacing the fuel with electricity from renewable sources would therefore address only part of the problem'. B swaps emissions for energy use. C is contradicted ('none has yet been produced at a scale that would matter'). D is contradicted ('half from the chemical reaction').",
        trap: "Same number, different quantity (B)"
      },
      {
        text: "Concrete is the most used material on earth after water, and the cement in it is responsible for about eight per cent of global carbon dioxide emissions. Roughly half of that comes from the fuel burned to heat limestone, and half from the chemical reaction itself, which releases carbon dioxide from the stone. Replacing the fuel with electricity from renewable sources would therefore address only part of the problem. Several companies are testing cements made from other minerals, but none has yet been produced at a scale that would matter.",
        task: "Which ONE of the following statements about cement is made in the passage?",
        options: ["A  It is the most used material on earth.", "B  Making it releases carbon dioxide from the limestone itself.", "C  Most companies have stopped trying to replace it.", "D  It will soon be made without limestone."],
        answer: 1,
        why: "Text: 'the chemical reaction itself ... releases carbon dioxide from the stone'. A is a changed detail: concrete, not cement, and 'after water'. C and D are not in the text; the text says companies 'are testing' alternatives with no timescale.",
        trap: "Concrete and cement swapped (A)"
      },
      {
        text: "Opponents of the new cements argue that builders will never accept a material without a fifty-year track record, since nobody wants to be the engineer whose bridge used something untested. Supporters reply that ordinary Portland cement was itself adopted within a decade of its invention in 1824, and that regulators, not builders, are the real obstacle. The writer's own view is that both are half right: the track record matters, but it can be built in years rather than decades if regulators allow trial structures.",
        task: "Which ONE of the following statements is made by the writer in the passage?",
        options: ["A  A record of safe use for a new cement could be established fairly quickly.", "B  Builders will never accept a material without a long track record.", "C  Regulators are the only real obstacle to new cements.", "D  Portland cement took decades to be accepted."],
        answer: 0,
        why: "The writer's view is in the last sentence: a track record 'can be built in years rather than decades'. B is the opponents' view; C is the supporters' view; the writer calls both 'half right', endorsing neither in full. D is contradicted ('within a decade').",
        trap: "Reported views (B, C) offered as the writer's"
      }
    ]
  },
  testTip: "Mark all five options tick, cross or not given against the one section the stem points to, check every ticked option for a changed detail before you commit, and always write two different letters."
});
