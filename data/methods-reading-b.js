window.METHODS = window.METHODS || { reading: [], listening: [] };

/* ---------------------------------------------------------------- */
/* 1. Sentence completion                                            */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "sentence",
  name: "Sentence completion",
  instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer. Write your answers in boxes 1-5 on your answer sheet.",
  inShort: "You find one short stretch of the passage that says the same thing as the sentence, and copy the exact word or phrase that fills the gap.",
  looksLike: "Four to six unfinished sentences, each with one gap, usually at or near the end. The sentences paraphrase the passage and follow the order of the passage. The gap is always filled from the passage: words are copied exactly, never changed or invented.",
  steps: [
    ["Read the instruction and write the limit at the top", "Write the word limit in the margin before you start. 'NO MORE THAN TWO WORDS AND/OR A NUMBER' lets you write two words, a number, or two words plus a number. 'ONE WORD ONLY' means a single word and no number."],
    ["Underline the anchor words in each sentence", "Mark the names, dates, numbers, capitalised words and technical terms. These rarely get paraphrased, so they are what you scan the passage for. Then mark the words either side of the gap."],
    ["Predict the kind of word", "Decide before you look: noun, number, adjective, verb? Ask what would make the sentence complete and grammatical. If the gap follows 'a', expect a singular noun; after 'made of', expect a material; after 'in', expect a year or a place."],
    ["Scan for the anchor words, then read the sentence around them", "Find the anchor word in the passage, then read the whole sentence it sits in and the one after it. The gap word is usually within a line of the anchor, but it may sit in the next clause."],
    ["Match the paraphrase, then copy the exact words", "Check that the sentence's other words are restated in the passage (question 'took ... to complete' = passage 'lasted'). Then copy the word from the passage exactly as spelt, with the same singular or plural form."],
    ["Read the completed sentence aloud in your head", "If it is ungrammatical or exceeds the limit, you have the wrong word or too many words. Drop articles and adjectives first: 'the ammonia gas' becomes 'ammonia' if the limit is one word."]
  ],
  traps: [
    ["Word limit", "'NO MORE THAN TWO WORDS' means two is the maximum, not the target. Hyphenated words count as one (gas-fired = one word). Numbers written as digits count as a number, not a word; '1990s' is one number. Three words gets zero even if the meaning is right."],
    ["The paraphrase before the gap", "The words next to the gap in the question are often a synonym of the words next to the answer in the passage. Question 'which local mills were happy to give away' = passage 'which the sawmills were glad to be rid of'. Look for the idea, not the words."],
    ["Singular and plural", "If the sentence says 'one of the main ______', the gap needs a plural. If the passage says 'channel' and the sentence needs 'channels', the passage will say 'channels' somewhere nearby; copy the form that makes the sentence correct."],
    ["Changing the word", "You must copy the passage's words exactly. If the passage says 'compressed' you cannot write 'compression'. If the grammar needs a different form, you are looking at the wrong word."],
    ["The nearby number", "When the gap needs a number, the passage often gives two numbers close together (a date and a quantity, or a before and after). Check which one the sentence is describing by matching the noun that follows it."],
    ["Answers from the wrong paragraph", "The sentences follow passage order. If your answer to question 3 comes from a paragraph before your answer to question 2, one of them is wrong."]
  ],
  grammar: "The completed sentence must be grammatically correct and keep the part of speech the gap demands: a noun after 'a' or 'the', a verb after 'to', a number after 'about' or 'took'. If the answer does not fit the grammar, the answer is wrong.",
  timing: "About one minute per question. If you cannot find the anchor word in 60 seconds, write your best guess, mark the question and move on.",
  examples: [
    {
      title: "Worked example 1: a straightforward gap",
      text: "The first wind pumps on the plains were built almost entirely of timber, and most of them had to be rebuilt within ten years because the wood split in the dry summers. In 1854 the mechanic Daniel Halladay introduced a design in which the wheel turned itself out of the wind when the speed became dangerous, and by the 1870s his company was selling the pumps in steel rather than wood. A steel pump cost roughly twice as much as a wooden one, but it would last for forty years with nothing more than a yearly application of grease.",
      task: "1  Early wooden pumps usually needed replacing in less than ______.\n\nChoose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
      answer: "ten years",
      walkthrough: [
        "Anchor words: 'wooden pumps', 'replacing'. Predict: the gap follows 'less than', so expect a period of time (a number plus 'years').",
        "Scan for 'wood' or 'wooden'. The first sentence has 'built almost entirely of timber' and 'had to be rebuilt within ten years'.",
        "Paraphrase link: question 'needed replacing' = passage 'had to be rebuilt'; question 'in less than' = passage 'within'. So the gap is 'ten years'.",
        "Check the limit: 'ten years' is two words; '10 years' (a number and a word) would also be accepted. Do not write 'within ten years', which is three words.",
        "Trap avoided: 'forty years' appears later, but it describes steel pumps, not wooden ones."
      ]
    },
    {
      title: "Worked example 2: two numbers close together",
      text: "The archive was moved to its present building in 1962, when the collection held some 30,000 documents. It now holds more than 400,000, and the staff estimate that a further 12,000 arrive every year, mostly from families clearing houses after a death. Only about a third of the collection has been catalogued, and the backlog grows faster than the two full-time archivists can reduce it. A grant awarded in 2019 paid for the scanning of the oldest material, which dates from the fourteenth century.",
      task: "2  The archive receives approximately ______ new documents annually.\n\nChoose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
      answer: "12,000",
      walkthrough: [
        "Anchor words: 'new documents', 'annually'. Predict: a number.",
        "The passage has five numbers: 1962, 30,000, 400,000, 12,000 and 2019. Do not take the first one you see.",
        "Match the paraphrase: question 'annually' = passage 'every year'; question 'receives ... new documents' = passage 'arrive'. The sentence containing 'every year' says 'a further 12,000 arrive every year'.",
        "Question 'approximately' = passage 'estimate'. Everything fits. Answer: 12,000 (one number).",
        "Trap avoided: 30,000 and 400,000 describe the size of the collection, not the yearly intake."
      ]
    },
    {
      title: "Worked example 3: the grammar decides",
      text: "Because the island has no rivers, every drop of fresh water once came from rain collected on the roofs of houses and stored in underground tanks. In the dry season the tanks ran low, and households were limited to a few litres a day. Since 2008 the island has relied on a desalination plant that removes salt from seawater, and the old tanks are now used mainly to water gardens. The plant consumes a great deal of electricity, however, and the council is considering whether the diesel generators that supply it could be replaced by solar panels.",
      task: "3  The desalination plant is currently powered by ______.\n\nChoose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
      answer: "diesel generators",
      walkthrough: [
        "Anchor words: 'desalination plant', 'powered by'. Predict: a noun phrase naming an energy source. 'Powered by' needs a noun, not a verb.",
        "Find 'desalination plant' in the third sentence; read on. The fourth sentence says 'the diesel generators that supply it'.",
        "Paraphrase link: question 'powered by' = passage 'supply it'; question 'currently' = passage present tense 'supply'.",
        "Trap: 'solar panels' is also an energy source in the same sentence, but the passage says the council is 'considering whether' they 'could be replaced by' solar. That is a possibility, not the present. The question says 'currently'.",
        "Copy exactly: 'diesel generators', two words, plural as in the passage. 'Electricity' alone would be wrong because the sentence asks what powers the plant, and electricity is what the generators produce."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      { text: "The lighthouse keeper's cottage was abandoned in 1931 when the lamp was automated, and the sea took the roof within a decade. Volunteers rebuilt it in 1998 using slate carried from the mainland by fishing boat, and it is now let to walkers in the summer months.", task: "The cottage was restored with ______ brought over from the mainland.", answer: ["slate"], limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", why: "Question 'restored' = passage 'rebuilt'; 'brought over' = 'carried from'. The material is 'slate'. 'Fishing boat' is how it was carried, not what the cottage was restored with.", trap: "Wrong noun from the same sentence" },
      { text: "The honeyguide is a small African bird that leads people to wild bees' nests. It calls and flies a short distance ahead, waiting for the human to follow, and repeats this until the nest is reached. Once the honey hunters have opened the nest with smoke and axes, the bird eats the wax comb that they leave behind, which it can digest and they cannot.", task: "After the humans have taken the honey, the bird feeds on the ______.", answer: ["wax comb", "comb"], limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", why: "Question 'feeds on' = passage 'eats'; 'after the humans have taken the honey' = 'once the honey hunters have opened the nest'. The passage says 'wax comb'. 'The wax comb' is three words and would score zero.", trap: "Article pushes you over the limit" },
      { text: "The town's tram network closed in 1957, and for sixty years the rails lay under the tarmac. When the council dug up the main street in 2017 to lay new drains, the old tracks were exposed, and a local campaign persuaded the authority to restore a 2-kilometre stretch rather than remove it. The first heritage trams ran again in 2021.", task: "The council agreed to reopen a section of track ______ long.", answer: ["2 kilometres", "2-kilometre", "two kilometres"], limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", why: "The passage says 'a 2-kilometre stretch'. The hyphenated form counts as one word; '2 kilometres' is a number and a word. Either fits the limit. '1957' and '2017' are dates, not lengths.", trap: "Hyphenated word counts as one" },
      { text: "Few people now remember that oranges were once a luxury in northern Europe. Before refrigerated shipping, the fruit arrived bruised and half rotten, and a single orange might cost a labourer an hour's wages. Wealthy families built heated glasshouses, called orangeries, so that they could grow their own trees through the winter.", task: "Rich households grew citrus trees in heated buildings known as ______.", answer: ["orangeries"], limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", why: "Question 'rich households' = passage 'wealthy families'; 'heated buildings known as' = 'heated glasshouses, called'. The name is 'orangeries', plural, exactly as in the passage. 'Glasshouses' is what they are, not what they are called.", trap: "Named term versus description" },
      { text: "Reindeer eyes change colour with the seasons. In summer the reflective layer at the back of the eye is golden, which bounces most light straight back out and protects the retina from the constant daylight. In winter the layer turns a deep blue, scattering light inside the eye so that more of it reaches the light-sensitive cells. The change makes the animals' vision far more sensitive during the months of near-darkness, though it also makes it less sharp.", task: "During winter, a reindeer's eyesight becomes more sensitive but less ______.", answer: ["sharp"], limit: "ONE WORD ONLY", why: "The last sentence: 'far more sensitive ... though it also makes it less sharp'. The gap follows 'less', so you need the adjective 'sharp'. 'Sharpness' changes the word and is not in the passage.", trap: "Grammar fit: adjective needed" },
      { text: "The survey counted 1,180 breeding pairs of puffins on the island in 2003. By 2013 the figure had fallen to 640, and the researchers blamed a shortage of sand eels, the small fish that puffins feed to their chicks. The 2023 count recorded 910 pairs, a recovery that coincided with a ban on commercial sand-eel fishing in the surrounding waters.", task: "The number of breeding pairs reached its lowest recorded level in ______.", answer: ["2013"], limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", why: "Three counts: 1,180 (2003), 640 (2013), 910 (2023). The lowest is 640, recorded in 2013. The question asks for when, so the answer is the year, not the number of pairs.", trap: "Year versus quantity" },
      { text: "The printing of banknotes requires paper that will survive thousands of folds. Ordinary wood-pulp paper tears after a few hundred, so most countries use paper made from cotton, and some from a blend of cotton and linen. Australia abandoned paper altogether in 1988 in favour of a thin plastic called polymer, which lasts about four times as long and is far harder to forge.", task: "Australian banknotes are printed on a material that is roughly ______ as durable as paper.", answer: ["four times", "4 times"], limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", why: "Question 'as durable as' = passage 'lasts ... as long'. The comparison is 'about four times as long'. 'Roughly' = 'about'. Answer: 'four times'.", trap: "Paraphrase before the gap" },
      { text: "In the deepest caves the air is still and the temperature barely changes through the year, so a candle left burning there will leave a column of soot on the ceiling that is perfectly vertical. Cave explorers in the nineteenth century used these marks to find their way back, and some can still be seen, each one a record of a visit made 150 years ago.", task: "Early explorers relied on ______ on the cave roof to retrace their route.", answer: ["soot", "marks"], limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", why: "Question 'early explorers' = passage 'cave explorers in the nineteenth century'; 'retrace their route' = 'find their way back'; 'cave roof' = 'ceiling'. The passage says they 'used these marks', referring to 'a column of soot'. 'Candles' is wrong: the candle made the mark, but the explorers relied on the marks.", trap: "Pronoun reference ('these marks')" }
    ]
  },
  testTip: "Do these in order, scanning for the anchor words of one sentence at a time; once you find question 1, the answer to question 2 lies further down, so never scan backwards."
});

/* ---------------------------------------------------------------- */
/* 2. Short-answer questions                                         */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "short",
  name: "Short-answer questions",
  instruction: "Answer the questions below. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer. Write your answers in boxes 11-13 on your answer sheet.",
  inShort: "Each question asks for one fact (a name, a thing, a number, a reason); you locate it in the passage and copy the words that answer the question within the limit.",
  looksLike: "Three to five questions beginning with What, Which, Who, When, Where, How many or How much. They follow passage order, and each one is answered by a word or short phrase taken directly from the text. No full sentences are needed and none are rewarded.",
  steps: [
    ["Note the limit and the question word", "Write the limit at the top. Then underline the question word in each item: 'What kind of' wants a category; 'How many' wants a number; 'Who' wants a name or a job title; 'Where' wants a place."],
    ["Underline the anchors in the question", "Mark proper nouns, dates, numbers and technical terms. 'Ideal X', 'Suez Canal', '2021' are copied unchanged in the passage and are what you scan for."],
    ["Predict the answer's form", "Say to yourself what shape the answer must have: a plural noun, a year, a percentage, a material. This stops you copying a verb when the question needs a noun."],
    ["Scan for the anchor and read the full sentence", "Find the anchor, then read the sentence it is in and the next one. Short-answer questions sometimes paraphrase heavily ('what did factories run short of' = 'plants were left without parts'), so the fact may sit in a clause after the anchor."],
    ["Copy only the words that answer the question", "Leave out articles, adjectives and extra nouns unless the limit allows them and they are part of the thing named. Write 'oil tanker', not 'a wartime oil tanker', unless the question asks what type it was during the war."],
    ["Check the count and the question again", "Count words and numbers. Then reread the question to make sure you have answered the question asked (the proportion, not the year it reached that proportion)."]
  ],
  traps: [
    ["Answering a neighbouring question", "The passage sentence may contain two facts: what happened and why. If the question asks why, copy the reason, not the event. Reread the question word before you write."],
    ["Over-long answers", "Candidates copy a whole phrase to be safe and go over the limit. 'NO MORE THAN THREE WORDS AND/OR A NUMBER' allows three words, or three words plus a number, never four words. Strip 'the', 'a' and adjectives that are not part of the name."],
    ["Numbers and symbols", "'90%' counts as one number. 'Ninety per cent' is two words. '2.5 million' is a number and a word. All are within a one-number-plus-words limit, but '90 per cent of the goods' is not."],
    ["Hyphenated words", "'twenty-foot' is one word; 'sand-eel' is one word. Write the hyphen as the passage does."],
    ["Paraphrase before the gap", "The question's verb is usually a synonym of the passage's verb: 'convert' = 'adapt', 'run short of' = 'be left without', 'proportion' = 'share'. Scan for the anchor noun, not the verb."],
    ["Plural mismatch", "If the question says 'What materials', the answer needs a plural; copy 'parts' not 'part'. The passage normally supplies the plural you need."]
  ],
  grammar: "The answer does not need to be a sentence. It needs to be the exact noun phrase, name or number from the passage, in the form the passage uses; do not change tense or number.",
  timing: "Under a minute each. They are usually the last three questions of a passage, so do not let a hard one eat the time you need for the final check.",
  examples: [
    {
      title: "Worked example 1: a direct fact",
      text: "The Antikythera device was pulled from a shipwreck off a Greek island in 1901 by sponge divers, who at first mistook the lump of corroded bronze for a rock. It was not until 1951, when the physicist Derek de Solla Price began to study it, that anyone realised the object contained more than thirty interlocking gearwheels. Price concluded that the device had been built to predict the positions of the sun and moon, and later researchers showed that it also tracked the four-year cycle of athletic games.",
      task: "1  Who found the device?\n\nChoose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.",
      answer: "sponge divers",
      walkthrough: [
        "Question word 'Who': expect people, a name or an occupation. Anchor: 'the device'.",
        "The first sentence says the device 'was pulled from a shipwreck ... by sponge divers'. Paraphrase link: question 'found' = passage 'pulled from a shipwreck ... by'.",
        "Trap: 'Derek de Solla Price' is also a person, but he 'began to study it' in 1951; he did not find it.",
        "Answer: 'sponge divers', two words, plural as in the passage."
      ]
    },
    {
      title: "Worked example 2: two numbers, one question",
      text: "The company's first container ship carried 58 boxes on its deck when it sailed from Newark in 1956. Loading it took eight hours, compared with the week that a crew of longshoremen needed to fill a conventional freighter of the same size, and the cost of loading fell from roughly $5.80 a tonne to about 16 cents. Within a decade, ships purpose-built for containers were carrying more than a thousand boxes each.",
      task: "2  How long did it take to load the first container ship?\n\nChoose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.",
      answer: "eight hours",
      walkthrough: [
        "Question word 'How long': expect a duration. Anchor: 'first container ship', 'load'.",
        "Second sentence: 'Loading it took eight hours, compared with the week that a crew ... needed'. The pronoun 'it' refers to the first container ship.",
        "Two durations appear: 'eight hours' and 'the week'. The week is for 'a conventional freighter'. The question asks about the container ship.",
        "Answer: 'eight hours' (or '8 hours'). Not '58 boxes', which answers 'how many'."
      ]
    },
    {
      title: "Worked example 3: the heavily paraphrased question",
      text: "Marram grass is planted on dunes not for its appearance but for what it does below ground. Its roots can reach three metres down and spread sideways through the sand, binding the grains together so that the dune no longer moves with every storm. The plant also thrives on being buried: each time wind piles fresh sand over it, the grass simply grows up through the new layer. Coastal authorities in the Netherlands have planted it since the seventeenth century, long before anyone understood why it worked.",
      task: "3  What feature of marram grass stops dunes from shifting?\n\nChoose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.",
      answer: "its roots",
      walkthrough: [
        "Question word 'What feature': expect a part of the plant. Anchors: 'marram grass', 'dunes', 'shifting'.",
        "Paraphrase link: question 'stops dunes from shifting' = passage 'so that the dune no longer moves'. That clause sits in sentence two, which begins 'Its roots can reach three metres down'.",
        "The feature that does the binding is 'its roots'. 'Three metres' answers how deep, not what feature.",
        "Trap: 'thrives on being buried' is another feature, but it explains survival under sand, not stopping the dune moving.",
        "Answer: 'roots' or 'its roots'. Both are within three words."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      { text: "The world's oldest known fish-hooks were found in a cave on Okinawa and are about 23,000 years old. They were carved from the shells of sea snails, and the people who made them appear to have been catching crabs and eels that moved into the cave's streams in the autumn.", task: "What were the Okinawa hooks made from?", answer: ["shells", "sea snail shells"], limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER", why: "'Carved from the shells of sea snails'. 'Shells of sea snails' is four words and too long, so take the head noun, 'shells'. 'Crabs and eels' is what the hooks caught.", trap: "Head noun when the full phrase breaks the limit" },
      { text: "Edinburgh's first public lending library opened in 1725 and lent books for a fee of a few pence a week. Its founder, Allan Ramsay, was a wig-maker who had turned to selling poetry; the clergy accused him of circulating 'vile' novels among apprentices and servants, who were his most regular customers.", task: "What was Ramsay's trade before he began selling books?", answer: ["wig-maker", "a wig-maker"], limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER", why: "'A wig-maker who had turned to selling poetry'. The hyphenated word counts as one. 'Poet' is wrong: he sold poetry, the passage does not say he wrote it.", trap: "Hyphen counts as one word" },
      { text: "Mauna Kea's summit is a favoured site for telescopes because the air above it is dry, stable and thin. At 4,207 metres the observatories sit above roughly 40 per cent of the atmosphere, and above nearly all of its water vapour, which absorbs the infrared light that astronomers increasingly want to study.", task: "Approximately what proportion of the atmosphere lies below the Mauna Kea observatories?", answer: ["40 per cent", "40 percent", "40%", "forty per cent", "forty percent"], limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER", why: "'Above roughly 40 per cent of the atmosphere'. 'Approximately' = 'roughly'. '4,207 metres' answers a different question (how high).", trap: "Height versus proportion" },
      { text: "The great fire of 1666 destroyed most of the medieval city, and the rebuilding act passed the next year required all new houses to be of brick or stone. Timber frames, which had carried flames from street to street, were banned, and the width of every street was fixed so that fire could no longer jump across it.", task: "Which building material was prohibited after the fire?", answer: ["timber", "timber frames"], limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER", why: "'Timber frames ... were banned'. 'Prohibited' = 'banned'. 'Brick or stone' were required, the opposite of prohibited.", trap: "Opposite fact in the same passage" },
      { text: "Vanilla is the second most expensive spice after saffron, largely because the orchid that produces it must be pollinated by hand. Outside Mexico, the only insect able to pollinate it does not exist, so each flower, which opens for a single day, is pollinated by a worker using a small stick. One worker can treat around 1,000 flowers in a morning.", task: "How long does each vanilla flower remain open?", answer: ["a single day", "one day", "single day"], limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER", why: "'Each flower, which opens for a single day'. 'A morning' is how long a worker takes to treat 1,000 flowers, not how long a flower is open.", trap: "Two durations in neighbouring sentences" },
      { text: "The lake's name means 'water that boils', and visitors assume it refers to the geysers on the eastern shore. In fact it was given by fishermen, who noticed that on windless evenings the surface seethed with rising fish feeding on clouds of midges, so that the lake appeared to be simmering.", task: "Who gave the lake its name?", answer: ["fishermen"], limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER", why: "'It was given by fishermen'. 'Visitors assume' describes a wrong explanation; the geysers are the thing visitors wrongly connect with the name.", trap: "Rejected explanation" },
      { text: "Cork is harvested by stripping the bark from the cork oak with an axe, a job that must be done by hand because a machine cannot feel when the blade is about to cut into the living tree beneath. The first stripping takes place when the tree is about 25 years old, and the bark is taken again every nine years for the rest of the tree's life, which may exceed two centuries.", task: "How often is bark removed from a mature cork oak?", answer: ["every nine years", "every 9 years", "nine years", "9 years"], limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER", why: "'Taken again every nine years'. 'Removed' = 'taken'. '25 years old' is the age of the first stripping, not the interval.", trap: "First event versus repeated interval" }
    ]
  },
  testTip: "Underline the question word first; most lost marks here come from answering a neighbouring fact, not from failing to find the place."
});

/* ---------------------------------------------------------------- */
/* 3. Note completion                                                */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "notes",
  name: "Note completion",
  instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 1-4 on your answer sheet.",
  inShort: "A set of bullet-point notes summarises one section of the passage; you fill each gap with the exact word from the text that completes the note.",
  looksLike: "A heading, then four to six short bullet points with a gap in most of them. The notes cover one part of the passage, usually a process or a description, and the gaps follow the order of that part. The notes are telegraphic: articles and verbs are often dropped, and the surrounding words are paraphrased.",
  steps: [
    ["Read the heading and find the section", "The heading ('Casting a bell by the lost-wax method') names the topic. Scan the passage for that topic and mark where the section starts and ends. All the answers lie inside it."],
    ["Read all the notes once before answering", "Notes are a sequence. Reading them all tells you the order of events and what each gap must be: a material, a tool, a place, a person."],
    ["Predict the part of speech for each gap", "Notes drop grammar, so look at what remains: 'a framework of ______' wants a noun; 'is ______ by hand' wants a past participle; 'contains ______' wants a noun, probably plural."],
    ["Work through the section line by line", "Match each note to its sentence in the passage. The note's other words are paraphrased ('allowed to dry' = 'left to harden'), so match the meaning, then take the one word that is the same in both."],
    ["Copy the word exactly as spelt in the passage", "One word means one word, including hyphenated forms. If the passage says 'bricks' and the note says 'a framework of ______', write 'bricks'. Do not change plural to singular."],
    ["Reread the note with the word in place", "It should read as a sensible note. If it does not, check the neighbouring sentence; the word may be in the clause before or after the one you matched."]
  ],
  traps: [
    ["Word limit", "'ONE WORD ONLY' forbids numbers as well as second words. A hyphenated compound (gas-fired, lost-wax) counts as one word and is permitted."],
    ["The paraphrase before the gap", "The words before the gap in the note are nearly always rewritten from the passage. Note 'reinforced with coarse clay containing' = passage 'strengthened by a rough clay mixed with'. Locate by meaning, then copy the word that follows."],
    ["Singular and plural", "If the note says 'escapes through ______' the passage will tell you whether it is one channel or many. Copy the passage's form; do not decide for yourself."],
    ["The nearby distractor", "Processes mention several materials in one sentence ('a mixture of clay, sand and straw'). The note usually names all but one of them so that only the missing one fits. Check what the note already contains."],
    ["Out-of-section answers", "A word from a different part of the passage may fit the note grammatically. If it is outside the section the heading names, it is wrong."],
    ["Changing the form", "If the note needs a verb ('is ______ in the pit') and the passage has the noun 'cast' as a verb and 'casting' as a noun nearby, choose the form that makes the note correct and exists in the passage."]
  ],
  grammar: "The gap must take the part of speech that the note's skeleton demands. 'Framework of ______' takes a noun; 'allowed to ______' takes a verb. Articles are usually missing from notes, so a bare noun after 'of' is normal.",
  timing: "Four to six notes should take five to six minutes. The section is small, so if a gap resists after a minute, fill the others and return.",
  examples: [
    {
      title: "Worked example 1: a process in notes",
      text: "Traditional paper is made from the inner bark of the mulberry tree. The branches are cut in winter and softened with steam so that the bark can be peeled off in strips. The dark outer layer is scraped away and the pale inner bark is boiled with wood ash to soften it, then beaten on a stone with a wooden mallet until the fibres separate. The pulp is mixed with water and a sticky extract from the hibiscus root, which keeps the fibres suspended. A bamboo screen is dipped into the vat and lifted out, and the thin layer of fibre that settles on it is pressed and dried in the sun.",
      task: "Making mulberry paper\n• branches cut in winter and softened with 1 ______ so bark can be removed\n• inner bark boiled with 2 ______ and then beaten\n• extract from the root of the 3 ______ added to stop fibres sinking\n• sheet formed on a screen made of 4 ______\n\nChoose ONE WORD ONLY from the passage for each answer.",
      answer: "1 steam  2 ash  3 hibiscus  4 bamboo",
      walkthrough: [
        "Heading 'Making mulberry paper' matches the whole extract. Read all four notes: they run in the order of the process.",
        "Note 1: 'softened with ______ so bark can be removed' = passage 'softened with steam so that the bark can be peeled off'. 'Removed' = 'peeled off'. The note needs a noun after 'with', and the passage supplies it: 'steam'. 'Winter' is already in the note.",
        "Note 2: 'boiled with ______' = passage 'boiled with wood ash'. One word only, so 'ash' (the head noun). 'Wood' alone would be the wrong noun.",
        "Note 3: 'extract from the root of the ______' = passage 'a sticky extract from the hibiscus root'. 'Stop fibres sinking' = 'keeps the fibres suspended'. Answer: 'hibiscus'.",
        "Note 4: 'screen made of ______' = passage 'A bamboo screen'. Answer: 'bamboo'. 'Stone' and 'mallet' belong to the beating stage, which the note does not ask about."
      ]
    },
    {
      title: "Worked example 2: the distractor list",
      text: "Roman concrete owed its durability to an unusual recipe. Instead of the river sand used in modern mixes, Roman builders combined lime with volcanic ash from the Bay of Naples, and for harbour walls they added chunks of volcanic rock. When seawater seeped into the hardened concrete it reacted with the ash to form new crystals, so that the structure actually grew stronger over the centuries. Modern concrete, by contrast, is weakened by salt water and rarely lasts more than a hundred years without repair.",
      task: "Roman concrete\n• made from lime and volcanic 5 ______ rather than sand\n• pieces of 6 ______ added for structures in harbours\n• contact with 7 ______ produced crystals that strengthened it\n\nChoose ONE WORD ONLY from the passage for each answer.",
      answer: "5 ash  6 rock  7 seawater",
      walkthrough: [
        "Note 5: 'made from lime and volcanic ______ rather than sand' = passage 'combined lime with volcanic ash ... instead of the river sand'. The note already contains 'volcanic', so the one word is 'ash'.",
        "Note 6: 'pieces of ______ added for structures in harbours' = passage 'for harbour walls they added chunks of volcanic rock'. 'Pieces' = 'chunks'. The note does not contain 'volcanic', so the temptation is to write 'volcanic rock', but the limit is one word: 'rock'.",
        "Note 7: 'contact with ______ produced crystals' = passage 'When seawater seeped into the hardened concrete it reacted with the ash to form new crystals'. Answer: 'seawater', which is one word in the passage. 'Salt water' is two words and belongs to the sentence about modern concrete.",
        "Trap shown: the same sentence names two substances (seawater and ash). The note says 'contact with', so it wants what came into the concrete, not what was already there."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      { text: "A beekeeper's smoker is a small metal can with a bellows attached. The keeper lights a slow-burning fuel such as rotten wood or dried pine needles inside the can, and a few puffs of cool smoke at the hive entrance make the bees gorge on honey, which calms them and makes them less likely to sting.", task: "Smoker\n• metal can fitted with a ______ to push the smoke out", answer: ["bellows"], limit: "ONE WORD ONLY", why: "'A small metal can with a bellows attached'. 'Bellows' is a single word (and the only form the passage has). 'Fuel' is what burns inside, not what pushes smoke.", trap: "Plural-looking singular noun" },
      { text: "The Dutch windmill's sails are fixed to a cap that sits on top of the tower and can rotate. The miller turns the cap by hauling on a long tail pole so that the sails face the wind, and then spreads canvas over the wooden lattice of each sail to catch more of it. In a gale the canvas is rolled back to reduce the force.", task: "Windmill\n• ______ stretched over sails to increase power, rolled back in strong winds", answer: ["canvas"], limit: "ONE WORD ONLY", why: "'Spreads canvas over the wooden lattice ... to catch more of it' and 'the canvas is rolled back'. 'Stretched over' = 'spreads over'. 'Lattice' is what the canvas covers.", trap: "Paraphrase before the gap" },
      { text: "The tea plant is kept at waist height by hard pruning every few years, since only the youngest leaves are picked. Pickers take the bud and the two leaves beneath it, a standard known as 'two and a bud', and an experienced worker will gather around 30 kilograms of fresh leaf in a day. The leaves lose about three quarters of their weight in drying.", task: "Tea picking\n• bushes kept low by regular ______\n• pickers take the bud and two leaves", answer: ["pruning"], limit: "ONE WORD ONLY", why: "'Kept at waist height by hard pruning every few years'. 'Kept low' = 'kept at waist height'; 'regular' = 'every few years'. The note needs a noun after 'regular': 'pruning'. 'Picking' is the next note's topic.", trap: "Paraphrase of a frequency ('every few years' = 'regular')" },
      { text: "Inside a snail shell the animal is attached by a single strong muscle, and when threatened it withdraws entirely and seals the opening with a plug of dried mucus. Garden snails survive winter this way, buried a few centimetres down in soil or leaf litter, and can remain sealed for several months without food.", task: "Snail in winter\n• opening sealed with hardened ______\n• buried in soil or leaf litter for months", answer: ["mucus"], limit: "ONE WORD ONLY", why: "'Seals the opening with a plug of dried mucus'. 'Hardened' = 'dried'. 'Plug' is tempting but the note says 'sealed with hardened ______', and the substance that hardens is the mucus.", trap: "Head noun versus container noun" },
      { text: "Before each performance the orchestra tunes to the oboe. The oboist plays the note A at a pitch of 440 vibrations per second, chosen because the oboe's sound carries clearly over the other instruments and its pitch is hard to adjust, so the rest of the players must come to it rather than the other way round.", task: "Tuning an orchestra\n• all players tune to the note A played by the ______", answer: ["oboe", "oboist"], limit: "ONE WORD ONLY", why: "'The orchestra tunes to the oboe. The oboist plays the note A'. Either the instrument or the player makes the note correct, and both appear in the passage. '440' is a number and not allowed under ONE WORD ONLY.", trap: "Number banned by the limit" },
      { text: "Icelandic turf houses were built on a foundation of flat stones, with walls of turf blocks cut from the bog and stacked in a herringbone pattern. The roof was a frame of driftwood, since the island has almost no trees, covered with birch bark to keep water out and then with a thick layer of turf that was left to grow.", task: "Turf house\n• walls: turf blocks laid in a herringbone pattern\n• roof frame: ______ (no local trees)\n• waterproofing: birch bark", answer: ["driftwood"], limit: "ONE WORD ONLY", why: "'The roof was a frame of driftwood, since the island has almost no trees'. The bracket '(no local trees)' paraphrases the reason, confirming the line. 'Birch' is the waterproofing, already given.", trap: "Reading the note's own clues" },
      { text: "The telegraph office at Porthcurno handled messages from a dozen undersea cables, and its clerks were trained to read Morse code by ear at forty words a minute. Each message was written out by hand, checked by a second clerk, and then sent on by landline to London. During the war the whole station was moved into tunnels cut into the cliff to protect it from bombing.", task: "Porthcurno\n• incoming Morse read at 40 words a minute\n• every message verified by a second ______ before forwarding", answer: ["clerk"], limit: "ONE WORD ONLY", why: "'Checked by a second clerk'. 'Verified' = 'checked'. Singular, as in the passage; 'clerks' earlier in the extract is the plural for all staff, but the note says 'a second'.", trap: "Singular required by 'a second'" }
    ]
  },
  testTip: "Find the section from the heading first and read only that; answers never come from outside it, so a word that fits grammatically but comes from elsewhere is a distractor."
});

/* ---------------------------------------------------------------- */
/* 4. Table completion                                               */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "table",
  name: "Table completion",
  instruction: "Complete the table below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer. Write your answers in boxes 5-7 on your answer sheet.",
  inShort: "A table organises facts from the passage by row and column; you use the row and column labels to locate each fact and copy the word or number that fills the cell.",
  looksLike: "A grid with a title, column headings (Country, Date, Feature) and three to six rows. Some cells contain gaps, the rest give you facts already filled in. Rows are usually in passage order, but the gaps in a row may come from one sentence or from two scattered sentences. The filled cells are paraphrases that help you locate each row in the text.",
  steps: [
    ["Read the title, the column headings and every filled cell", "The headings tell you the kind of answer each column needs (a date column needs a year, a weight column needs a number). The filled cells are your anchors: a country name or a date in the same row gets you to the right paragraph."],
    ["Decide what each gap must be", "Read across the row. 'Weighs about ______ tonnes' wants a number. 'Named after the sound of a ______' wants a noun. Write N (number) or W (word) beside each gap."],
    ["Locate the row in the passage using its filled cells", "Scan for the row's anchor (the country, the date or the distinctive noun). Read the sentences around it; all the row's facts normally sit within three or four lines."],
    ["Match the cell's wording to the passage and copy the word", "Cell 'struck ______ times at the end of each year' = passage 'rung 108 times on New Year's Eve'. The repeated element is the number; copy it as the passage gives it."],
    ["Check the limit and the column", "'ONE WORD AND/OR A NUMBER' allows a word, a number, or one of each ('46 tonnes' would be a number and a word, but if the cell already says 'tonnes', write only '46'). Never repeat words already in the cell."],
    ["Confirm each row against the others", "If two rows contain similar facts (two bells with weights), make sure each number is from the sentence about that row's country, not its neighbour."]
  ],
  traps: [
    ["Number from the wrong row", "Tables often contain several measurements of the same kind. The passage gives them in different sentences about different items. Match the number to the row's anchor, not to the first number you see."],
    ["Repeating the cell's words", "If the cell already contains 'tonnes', writing '46 tonnes' may break the limit. Write only what is missing."],
    ["Word limits with numbers", "'90' is one number; 'ninety' is one word; '90,000' is one number; '9.5' is one number. 'ONE WORD ONLY' excludes digits, so write the word form if the passage uses it."],
    ["Row order", "Rows normally follow the passage, but a table about several places may be sorted by column (by date, for instance) rather than by passage order. Use the anchor in the row, not the row position."],
    ["Paraphrase in the filled cells", "A filled cell 'fell when its shed collapsed' may be 'crashed to the ground when the building housing it gave way' in the passage. Use the proper nouns and numbers first; they are not paraphrased."],
    ["Hyphens and plurals", "'15th-century' is one word; 'fifteenth century' is two. Copy the passage's plural if the cell's grammar needs it ('covered in ______' may take a plural noun)."]
  ],
  grammar: "Cells are fragments, so the grammar check is lighter than for sentences: the word must fit the column type (a date in a date column) and the phrase around the gap ('weighs about ______ tonnes' needs a bare number).",
  timing: "About a minute per gap. Tables are usually the easiest completion type to locate because the anchors are proper nouns and dates, so keep them under five minutes.",
  examples: [
    {
      title: "Worked example 1: locating by row anchor",
      text: "Three canals shaped the region's trade. The Grand Cut, opened in 1761, ran for 46 kilometres and carried coal from the mines at Harwood to the city, halving the price of fuel within a year. The Ridgeway Canal followed in 1794; it was longer, at 112 kilometres, but its 29 locks made it slow, and it was used mainly for limestone. The last, the Marsh Navigation of 1826, was only 18 kilometres long and was built to carry salt, though it also became a popular route for passenger boats until the railway arrived.",
      task: "Canal | Opened | Length | Main cargo\nGrand Cut | 1761 | 46 km | 1 ______\nRidgeway Canal | 2 ______ | 112 km | limestone\nMarsh Navigation | 1826 | 3 ______ km | salt\n\nChoose ONE WORD AND/OR A NUMBER from the passage for each answer.",
      answer: "1 coal  2 1794  3 18",
      walkthrough: [
        "Headings: Opened (a year), Length (a number), Main cargo (a noun naming goods). Each row's anchor is the canal name.",
        "Row 1, Grand Cut: the sentence says 'carried coal from the mines'. 'Main cargo' = 'carried'. Answer: coal.",
        "Row 2, Ridgeway: 'followed in 1794'. The Opened column needs a year, so '1794'. Do not take '29', which is the number of locks.",
        "Row 3, Marsh Navigation: 'only 18 kilometres long'. The cell already says 'km', so write only '18'. Writing '18 kilometres' repeats the unit and risks the limit.",
        "Cross-check: three lengths appear (46, 112, 18) and the two already in the table confirm the rows are in passage order."
      ]
    },
    {
      title: "Worked example 2: the near-twin numbers",
      text: "Two species of albatross breed on the island. The wandering albatross has the longer wingspan, averaging 3.1 metres, and lays a single egg every two years; the chick stays in the nest for about nine months before it flies. The black-browed albatross is smaller, with a wingspan of around 2.3 metres, and breeds annually, its chick fledging after roughly four months. Both species can live for more than fifty years, and the oldest bird recorded on the island was 62.",
      task: "Species | Wingspan | Breeds | Chick leaves nest after\nwandering | 3.1 m | every 4 ______ years | 9 months\nblack-browed | 5 ______ m | every year | 6 ______ months\n\nChoose ONE WORD AND/OR A NUMBER from the passage for each answer.",
      answer: "4 two / 2  5 2.3  6 four / 4",
      walkthrough: [
        "Row 1 anchor: 'wandering'. 'Lays a single egg every two years' gives gap 4: 'two' or '2'. The cell already says 'years', so write only the number.",
        "Row 2 anchor: 'black-browed'. 'A wingspan of around 2.3 metres' gives gap 5: '2.3' (one number). Not '3.1', which belongs to the wandering albatross.",
        "Gap 6: 'its chick fledging after roughly four months'. 'Leaves nest' = 'fledging'. Answer: 'four' or '4'. The nine months in row 1 is already filled and confirms the pattern.",
        "Trap: '62' and 'fifty' are ages, which no column asks for. A number being in the passage is not a reason to use it."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      { text: "The three largest rice exporters differ sharply in how they grow the crop. India, which ships around 20 million tonnes a year, relies mostly on the monsoon, so output swings with the rains. Thailand exports about 8 million tonnes, much of it fragrant jasmine rice sold at a premium. Vietnam, at roughly 7 million tonnes, grows three crops a year in the Mekong delta.", task: "Country | Exports (million tonnes) | Note\nIndia | 20 | depends on monsoon\nThailand | ______ | fragrant jasmine rice\nVietnam | 7 | three harvests a year", answer: ["8", "eight"], limit: "ONE WORD AND/OR A NUMBER", why: "Row anchor 'Thailand': 'exports about 8 million tonnes'. The column heading already says 'million tonnes', so only '8' goes in the cell.", trap: "Unit already in the column heading" },
      { text: "Of the island's lighthouses, the oldest is at Cape Mallow, built in 1803 and still lit by a lamp that was electrified in 1934. The tower at Shale Point dates from 1871 and was the first in the country to use a lens made in France. The Narrows light, built in 1902, is the tallest, at 51 metres, and is now fully automatic.", task: "Lighthouse | Built | Feature\nCape Mallow | 1803 | electrified in 1934\nShale Point | 1871 | first French ______ in the country\nNarrows | 1902 | 51 m tall", answer: ["lens"], limit: "ONE WORD AND/OR A NUMBER", why: "'The first in the country to use a lens made in France'. 'French' = 'made in France'. The cell needs the noun 'lens'.", trap: "Paraphrase in the filled cell" },
      { text: "Caffeine content varies widely between drinks. A 250 ml cup of filter coffee contains about 95 milligrams, an espresso of 30 ml around 63, while the same 250 ml of black tea has roughly 47 and green tea about 28. A can of cola holds about 34 milligrams, and an energy drink of 250 ml typically 80.", task: "Drink | Serving | Caffeine (mg)\nfilter coffee | 250 ml | 95\nespresso | ______ ml | 63\nblack tea | 250 ml | 47", answer: ["30"], limit: "ONE WORD AND/OR A NUMBER", why: "Row anchor 'espresso': 'an espresso of 30 ml around 63'. The gap is in the Serving column, so the answer is the volume, 30, not the caffeine figure.", trap: "Column tells you which number" },
      { text: "The abbey's wool was sold to merchants from three cities. Buyers from Florence paid the highest price but wanted only the finest fleece from the hill flocks. Merchants from Bruges bought the coarser lowland wool in bulk and shipped it by sea from Hull. The Lucca dealers took the middle grades and paid in silk rather than coin.", task: "Buyers from | Wool bought | Payment\nFlorence | finest | coin\nBruges | coarse | coin\nLucca | middle grades | ______", answer: ["silk"], limit: "ONE WORD AND/OR A NUMBER", why: "Row anchor 'Lucca': 'paid in silk rather than coin'. The 'rather than' clause gives the contrast; the Payment column wants 'silk'.", trap: "'Rather than' contrast" },
      { text: "Three alloys were tested for the bridge cables. Standard steel wire had a breaking strength of 1,570 megapascals and cost the least. A galvanised wire, coated in zinc, gave the same strength and far better resistance to rust but at 20 per cent extra cost. The stainless alloy was strongest at 1,860 megapascals, yet it was rejected because it cost nearly three times as much.", task: "Wire | Strength (MPa) | Extra cost\nstandard steel | 1,570 | none\ngalvanised | 1,570 | ______ %\nstainless | 1,860 | c. 200", answer: ["20", "twenty"], limit: "ONE WORD AND/OR A NUMBER", why: "Row anchor 'galvanised': 'at 20 per cent extra cost'. The cell already contains '%', so write only '20'. The filled cell for galvanised strength ('1,570', the same as standard) comes from 'gave the same strength'.", trap: "Repeating the unit breaks the limit" },
      { text: "The expedition's three camps were placed at increasing heights. Base camp sat at 4,300 metres beside the glacier and was supplied by mule. Camp One, at 5,100 metres, could be reached only on foot, and all food was carried up by porters. Camp Two, at 5,900 metres, was the final stop before the summit and held just two tents.", task: "Camp | Height (m) | Supplied by\nBase | 4,300 | mule\nOne | 5,100 | ______\nTwo | 5,900 | –", answer: ["porters"], limit: "ONE WORD AND/OR A NUMBER", why: "Row anchor 'Camp One': 'all food was carried up by porters'. 'Supplied by' = 'carried up by'. Plural as in the passage. 'Foot' describes how the camp was reached, not who supplied it.", trap: "Plural noun; neighbouring phrase" },
      { text: "Glass colour depends on what is added to the melt. Cobalt gives a deep blue even in tiny amounts, iron produces the familiar green of old bottles, and gold, dissolved in the molten glass, yields a rich ruby red that was once reserved for church windows. Manganese was added not for colour but to cancel the green tint caused by iron impurities.", task: "Additive | Colour produced\ncobalt | blue\niron | green\n______ | red", answer: ["gold"], limit: "ONE WORD AND/OR A NUMBER", why: "The gap is in the Additive column of the 'red' row: 'gold ... yields a rich ruby red'. 'Manganese' is a distractor; it removes a tint rather than producing a colour.", trap: "Gap in the first column" }
    ]
  },
  testTip: "Attack the table row by row using the proper nouns in the filled cells; they are never paraphrased and take you straight to the right sentence."
});

/* ---------------------------------------------------------------- */
/* 5. Summary completion (words from the passage)                    */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "summary",
  name: "Summary completion",
  instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 19-22 on your answer sheet.",
  inShort: "A paragraph summarises part of the passage with words missing; you match each sentence of the summary to its source in the text and copy the exact word that fills the gap.",
  looksLike: "A short titled paragraph of five to eight lines with four to six gaps. It restates one or two paragraphs of the passage in different words, and the gaps come in passage order. Everything around the gap is paraphrased; the gap itself is a word that appears unchanged in the text.",
  steps: [
    ["Read the title and the whole summary first", "The title names the section ('Problems with measuring microplastics'). Reading the summary to the end tells you where the section starts and finishes in the passage, and what each gap must be."],
    ["Write the part of speech beside each gap", "'Pull a fine ______ through the water' needs a singular noun; 'they ______' after a plural subject needs a plural verb; 'the ______ of a river' needs a noun. This is the single most useful check in the type."],
    ["Find the section in the passage and mark its limits", "Use the title and the first sentence of the summary to find the start. The summary covers continuous text, so once you find the first gap the rest follow in order."],
    ["Take one summary sentence at a time and find its source sentence", "Match the idea, not the words. Summary 'the mesh is too coarse to catch most particles' = passage 'the holes in the net let through the majority of fragments'. Read the source sentence to the end before you choose."],
    ["Copy the word that appears in both the summary's meaning and the passage's text", "The answer is the one word the summary could not rephrase. Copy its spelling and form exactly; if the passage says 'sink' and the summary needs a verb after 'they', the answer is 'sink'."],
    ["Reread the summary with all gaps filled", "It should read as a correct, sensible paragraph. A gap that reads oddly is probably a word from the wrong clause."]
  ],
  traps: [
    ["Word limit", "'ONE WORD ONLY' means no numbers and no two-word phrases. A hyphenated word counts as one. If the limit is 'NO MORE THAN TWO WORDS', two is the maximum, and the second word must be from the passage too."],
    ["The paraphrase before the gap", "Expect every word before the gap to be rewritten. Summary 'concentrations close to the ______ of a river' = passage 'densities near the river bed'. The link is 'concentrations' = 'densities', 'close to' = 'near'. Then take 'bed'."],
    ["A grammatical fit that is the wrong fact", "Several nouns from the section may fit the gap grammatically ('net', 'bucket', 'pump'). Only one matches the sentence's meaning. Check the words after the gap as well as before."],
    ["Singular and plural", "If the summary says 'most of them ______', the verb must be plural; if it says 'a single ______', the noun must be singular. Copy the passage's form; it will match."],
    ["Answers out of order", "In this type they are in order. If your answer to gap 3 comes from text before gap 2, re-examine both."],
    ["Changing the word", "Do not nominalise or conjugate. If the passage has 'measure' and the summary seems to need 'measurement', the summary is pointing at a different word in the text."]
  ],
  grammar: "Each gap must take the part of speech the summary sentence requires, and the completed sentence must be grammatically correct. Note the word before the gap: an article means a noun, 'to' means a verb, 'more' or 'less' means an adjective or adverb.",
  timing: "Five to seven minutes for a summary of four to six gaps. Read the whole summary first even though it costs a minute; it saves more later.",
  examples: [
    {
      title: "Worked example 1: following the summary through one paragraph",
      text: "The city's water supply relied on a network of underground channels known as qanats. A qanat begins at a well dug into the water-bearing rock at the foot of the mountains and runs gently downhill for several kilometres, so that water flows by gravity alone to the fields and houses below. Vertical shafts at intervals along the tunnel allowed the original diggers to remove spoil and let later generations climb down for repairs. Because the water never saw the sun, almost none was lost to evaporation, and the system supported towns in regions where no river existed.",
      task: "Qanats\nA qanat is a tunnel that carries water from a 1 ______ in the hills to the settlement, moving by 2 ______ alone. Along its length are 3 ______ through which workers could enter for maintenance. Since the water stayed underground, very little was lost through 4 ______.\n\nChoose ONE WORD ONLY from the passage for each answer.",
      answer: "1 well  2 gravity  3 shafts  4 evaporation",
      walkthrough: [
        "Title 'Qanats' points to the whole extract. Parts of speech: gap 1 noun after 'a'; gap 2 noun after 'by'; gap 3 plural noun after 'are'; gap 4 noun after 'through'.",
        "Gap 1: summary 'carries water from a ______ in the hills' = passage 'begins at a well ... at the foot of the mountains'. 'In the hills' = 'at the foot of the mountains'. Answer: well.",
        "Gap 2: summary 'moving by ______ alone' = passage 'water flows by gravity alone'. The summary kept 'alone'; the passage word is 'gravity'.",
        "Gap 3: summary 'workers could enter for maintenance' = passage 'let later generations climb down for repairs'. The things they entered through are 'vertical shafts'. One word: 'shafts' (plural, as the summary says 'are').",
        "Gap 4: summary 'stayed underground' = passage 'never saw the sun'; 'very little was lost through ______' = 'almost none was lost to evaporation'. Answer: evaporation."
      ]
    },
    {
      title: "Worked example 2: the grammatical decoy",
      text: "Sherpa climbers tolerate thin air better than lowlanders, and the reason is not simply practice. Studies of their blood show that they produce less haemoglobin at altitude, not more, which keeps the blood thin enough to flow easily through narrow vessels. Their muscles also use oxygen more efficiently, burning more glucose and less fat, and their cells contain fewer of the structures that generate energy but each works harder. These traits are inherited: a gene variant found in nearly all Sherpas is rare in populations that have lived at sea level.",
      task: "Sherpa adaptation\nUnlike visitors from low altitudes, Sherpas make less 5 ______ when they climb high, so the blood does not thicken. Their muscles prefer to burn 6 ______ rather than fat. These differences are passed on genetically, and a particular 7 ______ is common among Sherpas but unusual elsewhere.\n\nChoose ONE WORD ONLY from the passage for each answer.",
      answer: "5 haemoglobin  6 glucose  7 variant",
      walkthrough: [
        "Gap 5: 'make less ______ when they climb high' = passage 'produce less haemoglobin at altitude'. 'Make' = 'produce'; 'climb high' = 'at altitude'. Answer: haemoglobin. 'Blood' fits grammatically but the passage says they make less haemoglobin, not less blood.",
        "Gap 6: 'prefer to burn ______ rather than fat' = passage 'burning more glucose and less fat'. 'Rather than' = 'more ... and less'. Answer: glucose. 'Oxygen' is the decoy: the muscles use oxygen, but the summary is about what they burn 'rather than fat'.",
        "Gap 7: 'a particular ______ is common among Sherpas but unusual elsewhere' = passage 'a gene variant found in nearly all Sherpas is rare in populations that have lived at sea level'. One word only. 'Gene variant' is two, so take the head noun: 'variant'. 'Gene' alone would misread the passage ('a particular gene is common' is not what it says).",
        "Reread: 'make less haemoglobin', 'burn glucose rather than fat', 'a particular variant is common'. All grammatical, all faithful."
      ]
    },
    {
      title: "Worked example 3: a two-word limit with a hyphen",
      text: "The lock-keeper's job has changed less than most. He still opens the gates by leaning on the long balance beam, still checks the water level twice a day, and still keeps a log of every boat that passes. What has changed is who passes: the coal barges are gone, replaced by holiday craft whose crews have often never worked a lock before. Much of his day is now spent explaining, with a patience that visitors remark on, how to avoid flooding their own boat.",
      task: "The lock-keeper\nThe gates are still opened by pushing on the 8 ______, and a record is kept of every vessel. The commercial 9 ______ have disappeared, and most of the keeper's time now goes on instructing inexperienced 10 ______.\n\nChoose NO MORE THAN TWO WORDS from the passage for each answer.",
      answer: "8 balance beam  9 coal barges  10 crews",
      walkthrough: [
        "Gap 8: 'opened by pushing on the ______' = passage 'opens the gates by leaning on the long balance beam'. 'Pushing' = 'leaning'. Two words allowed: 'balance beam'. 'Long balance beam' is three and scores nothing.",
        "Gap 9: 'commercial ______ have disappeared' = passage 'the coal barges are gone'. 'Commercial' paraphrases the barges' purpose; the passage phrase is 'coal barges'. Plural, as 'have disappeared' requires.",
        "Gap 10: 'instructing inexperienced ______' = passage 'explaining ... how to' to 'crews [who] have often never worked a lock before'. 'Inexperienced' = 'never worked a lock before'. Answer: crews. 'Holiday craft' are boats, and he instructs people.",
        "Note on the limit: if the passage had said 'lock-keeper's', that is one hyphenated word plus a possessive and still counts as one."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      { text: "Cuttlefish change colour in a fraction of a second using layers of pigment cells in the skin. Each cell is a tiny sac of colour that muscles pull open to show the pigment or let close to hide it, and because the brain controls every cell directly, the animal can run patterns across its body like images on a screen. Beneath the pigment lies a layer that reflects light, giving the white and metallic tones.", task: "Cuttlefish skin\nColour change depends on cells that hold ______, which tiny muscles open and close.", answer: ["pigment"], limit: "ONE WORD ONLY", why: "'Each cell is a tiny sac of colour that muscles pull open to show the pigment'. 'Hold' = 'is a sac of'. Answer: pigment. 'Colour' is also in the passage, but the gap says 'cells that hold ______' and the cells are named 'pigment cells'.", trap: "Two fitting nouns; the passage's own label decides" },
      { text: "A typical shipping container spends about 56 per cent of its life empty, either waiting at a depot or being returned to a port where exports are plentiful. The imbalance arises because far more goods flow from Asia to Europe than in the other direction, so ships heading east carry thousands of boxes with nothing in them.", task: "Containers\nMore than half of a container's working life is spent ______, largely because trade between Asia and Europe is unequal.", answer: ["empty"], limit: "ONE WORD ONLY", why: "'Spends about 56 per cent of its life empty'. 'More than half' = '56 per cent'. The gap after 'spent' wants an adjective: empty. '56' is a number, banned under ONE WORD ONLY.", trap: "Number forbidden by the limit" },
      { text: "Peat forms where plant material decays more slowly than it accumulates, which happens only in waterlogged ground starved of oxygen. The process is extremely slow, adding roughly a millimetre a year, so a bog ten metres deep has been growing for some 10,000 years. Because peat holds carbon that would otherwise be in the air, draining bogs for farmland releases it again.", task: "Peat\nPeat builds up only where the soil is saturated and lacks ______, and it grows at about one millimetre a year.", answer: ["oxygen"], limit: "ONE WORD ONLY", why: "'Waterlogged ground starved of oxygen'. 'Saturated' = 'waterlogged'; 'lacks' = 'starved of'. Answer: oxygen.", trap: "Paraphrase before the gap" },
      { text: "The playwright wrote all her early work for radio, where a scene can move from a palace to a battlefield in a single line of dialogue. When she turned to the stage in 1968 she kept that freedom, refusing to use scenery and asking the audience to imagine each setting from the words alone. Critics at first called the result bare; audiences found it liberating.", task: "An unusual stage style\nHaving begun in radio, she brought its flexibility to the theatre, doing without ______ and relying on language to suggest place.", answer: ["scenery"], limit: "ONE WORD ONLY", why: "'Refusing to use scenery'. 'Doing without' = 'refusing to use'. Answer: scenery. 'Settings' is what the audience imagines, not what she did without.", trap: "Verb phrase paraphrase" },
      { text: "Wild salmon return to the river in which they hatched, finding it by smell after years at sea. Once in fresh water they stop feeding entirely and live on stored fat while they fight their way upstream, sometimes for hundreds of kilometres. Most die within days of spawning, their bodies feeding the insects that their own young will eat the following spring.", task: "Salmon\nThey locate their home river by ______ and do not eat during the journey upstream.", answer: ["smell"], limit: "ONE WORD ONLY", why: "'Finding it by smell after years at sea'. 'Locate' = 'finding'; the summary kept 'by'. Answer: smell.", trap: "Direct match after a paraphrased verb" },
      { text: "The medieval stonemasons left marks on the blocks they cut, each man using his own sign so that the master could count the stones and each mason could be paid accordingly. Because the marks were personal and were passed from father to son, historians can now follow individual families from one cathedral to another across two centuries.", task: "Masons' marks\nEach mason carved a personal sign so that his work could be counted and he could be ______; the signs were inherited, which lets historians trace families between buildings.", answer: ["paid"], limit: "ONE WORD ONLY", why: "'So that the master could count the stones and each mason could be paid accordingly'. The gap follows 'could be', so a past participle is needed, and the passage has exactly that form: 'paid'. 'Counted' is already in the summary.", trap: "Grammar fit: past participle after 'could be'" },
      { text: "The telescope's mirror is not a single piece of glass but 18 hexagonal segments of beryllium, a metal chosen because it is light, stiff and barely changes shape in extreme cold. Each segment is coated with a layer of gold thinner than a human hair, since gold reflects infrared light better than aluminium does.", task: "The mirror\nIt is made of eighteen six-sided segments of a light metal, each coated in ______ because of its ability to reflect infrared.", answer: ["gold"], limit: "ONE WORD ONLY", why: "'Coated with a layer of gold ... since gold reflects infrared light better'. 'Because of its ability to reflect infrared' = 'since gold reflects infrared light better'. Answer: gold. 'Beryllium' is the metal of the segments, not the coating.", trap: "Two metals in one sentence" },
      { text: "Before the 1850s a letter's postage was paid by the recipient rather than the sender, and the charge depended on distance, so a letter across the country might cost a day's wages. Many people refused delivery. The reform introduced a flat rate paid in advance by the sender, using an adhesive stamp, and within a year the number of letters sent doubled.", task: "Postal reform\nPreviously the ______ of a letter paid for it on delivery, and the price varied with distance.", answer: ["recipient"], limit: "ONE WORD ONLY", why: "'Postage was paid by the recipient rather than the sender'. 'On delivery' paraphrases the old system; 'price varied with distance' = 'the charge depended on distance'. The noun that fits 'the ______ of a letter' and paid is 'recipient'. 'Sender' is the person who paid after the reform.", trap: "'Rather than' contrast; wrong party" }
    ]
  },
  testTip: "Read the whole summary before you look at the passage, mark the part of speech at each gap, then work through it in order; the gaps never go backwards."
});

/* ---------------------------------------------------------------- */
/* 6. Summary completion with a box of words                         */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "summary-box",
  name: "Summary completion (word list)",
  instruction: "Complete the summary using the list of words, A-H, below. Write the correct letter, A-H, in boxes 24-26 on your answer sheet.",
  inShort: "The summary paraphrases the passage and the answers are chosen from a box of eight to twelve words, so the test is understanding the idea and the grammar of the gap, not finding a word to copy.",
  looksLike: "A titled paragraph with three to six gaps, followed by a box of lettered words, usually all the same part of speech (all nouns, or all verbs). There are more words than gaps. The words in the box are rarely in the passage: each is a synonym or a generalisation of what the passage says ('compounds' becomes 'chemicals'). You write the letter, not the word.",
  steps: [
    ["Read the summary and the box, and classify the box words", "Note the part of speech of each box word and whether nouns are singular or plural, verbs are past or present. Eight words that are all nouns tells you every gap is a noun."],
    ["Decide what each gap needs grammatically", "'unable to detect certain ______' needs a plural noun; 'developed through ______' needs an uncountable noun; 'to ______ the result' needs a base-form verb. Cross out box words that cannot fit the gap."],
    ["Locate the section and read it properly", "Use the title and the first sentence of the summary to find the passage section. Read it in full, because the answer is an idea, not a word you can scan for."],
    ["For each gap, find the passage sentence that gives the idea", "Match the summary's meaning to the text: summary 'notice ______ that most people ignore' = passage 'attend to differences that the rest of us register without noticing'. The passage word is 'differences'."],
    ["Choose the box word that means the same as the passage word", "Passage 'differences' is not in the box, but 'distinctions' is. Passage 'compounds' becomes box 'chemicals'. Check the chosen word also fits the grammar."],
    ["Eliminate the leftovers and reread", "The unused words are distractors designed to be plausible ('equipment' because the passage says 'equipment', 'inheritance' because it talks of genes). Make sure each chosen word gives exactly the passage's meaning, not a related one."]
  ],
  traps: [
    ["The box word that is actually in the passage", "A word taken straight from the passage ('equipment', 'animals') is often a distractor placed because it sounds familiar. The correct answer is usually a synonym of a passage word, not the passage word itself. Check the meaning of the whole clause."],
    ["Answers out of order", "The gaps follow passage order, but the box words are in random order; the fact that 'A' has not been used tells you nothing. Choose by meaning, never by elimination alone."],
    ["Grammar fit", "A box word may be the right idea in the wrong form (singular when the gap needs plural, a noun when the gap needs a verb). Setters include these on purpose. If the grammar fails, the word is wrong."],
    ["Related but wrong idea", "'Inheritance' versus 'experience': both are themes in a passage about genes and training. Read the gap's sentence to the end. 'The sense can be developed through ______' refers to the practice sentence, so 'experience'."],
    ["Words that fit two gaps", "A word may seem to fit two gaps. Each word is used once at most, so decide the gap where the passage evidence is strongest first, then revisit the other."],
    ["Outside knowledge", "You may know that smell is linked to taste, but if the passage does not make that point in this section, do not pick the box word that says it."]
  ],
  grammar: "The chosen word must slot into the sentence without any change. Check number (singular or plural), countability (after 'through', an uncountable noun like 'experience' works; 'distinction' does not) and part of speech.",
  timing: "About a minute and a half per gap; this type takes longer than plain summary completion because you must read the section for meaning. If two box words remain for one gap, pick the closer synonym and move on.",
  examples: [
    {
      title: "Worked example 1: synonyms in the box",
      text: "The vaccine was difficult to distribute because it had to be kept at minus 70 degrees, a temperature that ordinary hospital freezers cannot reach. Manufacturers shipped it in boxes packed with dry ice that kept it frozen for ten days, after which the doses had to be used or thrown away. Rural clinics without specialised freezers were therefore supplied last, and in several countries a large share of the early doses were given in cities simply because they could be stored there.",
      task: "Distributing the vaccine\nThe vaccine had to be stored at a very low 1 ______, which standard freezers could not provide. It was transported in containers of dry ice, and once these warmed up the doses had a limited 2 ______. As a result, clinics in remote areas received supplies later than those in urban 3 ______.\n\nA  equipment   B  temperature   C  lifespan   D  centres   E  cost   F  countries   G  distance   H  quantity",
      answer: "1 B  2 C  3 D",
      walkthrough: [
        "All eight box words are nouns. Gap 1 after 'very low': temperature, cost, quantity fit grammatically. Gap 2 after 'a limited': lifespan, quantity, cost fit. Gap 3 after 'urban': centres, countries fit.",
        "Gap 1: passage 'had to be kept at minus 70 degrees, a temperature that ordinary hospital freezers cannot reach' = summary 'stored at a very low ______, which standard freezers could not provide'. The passage word is 'temperature' and it is in the box: B.",
        "Gap 2: passage 'kept it frozen for ten days, after which the doses had to be used or thrown away' = summary 'once these warmed up the doses had a limited ______'. The idea is how long they lasted: C lifespan. 'Quantity' is a decoy; the passage says nothing about how many.",
        "Gap 3: passage 'a large share of the early doses were given in cities' = summary 'urban ______'. D centres. 'Countries' is in the passage ('in several countries') but 'urban countries' makes no sense.",
        "Leftovers A, E, F, G, H are distractors: 'equipment' and 'countries' echo passage words without matching a gap."
      ]
    },
    {
      title: "Worked example 2: the grammar trap and the passage-word decoy",
      text: "Dogs appear to have been domesticated more than once. Genetic studies of ancient bones suggest that wolves in Europe and in East Asia were tamed separately, and that the Asian lineage later spread westwards and largely replaced the European one. The process was probably not deliberate: wolves that were least afraid of people fed on the waste around camps, and over generations these bolder animals became tame on their own. Humans selected for useful traits only later, once the animals were already living alongside them.",
      task: "The origin of dogs\nEvidence from ancient DNA indicates that wolves were tamed 4 ______ in Europe and Asia. The first stage was not planned by people: the least 5 ______ wolves scavenged near human camps and gradually became tame. Deliberate 6 ______ by humans came only after the animals were already domestic.\n\nA  fearful   B  selection   C  once   D  independently   E  breeding   F  hungry   G  taming   H  selected",
      answer: "4 D  5 A  6 B",
      walkthrough: [
        "Classify the box: adverbs (once, independently), adjectives (fearful, hungry), nouns (selection, breeding, taming), a past participle (selected). Gap 4 after 'tamed' needs an adverb; gap 5 after 'the least' needs an adjective; gap 6 after 'Deliberate' and before 'by humans' needs a noun.",
        "Gap 4: passage 'tamed separately' = summary 'tamed ______ in Europe and Asia'. D independently. 'Once' is the decoy: the passage says 'domesticated more than once', the opposite of a single event.",
        "Gap 5: passage 'wolves that were least afraid of people' = summary 'the least ______ wolves'. A fearful. 'Hungry' is plausible from 'fed on the waste', but the passage names fear, not hunger, as the selecting trait.",
        "Gap 6: passage 'Humans selected for useful traits only later' = summary 'Deliberate ______ by humans came only after'. The noun form of 'selected' is 'selection': B. H 'selected' is the passage's own word but it is a verb form and cannot follow 'Deliberate'. G 'taming' is what happened in stage one, which the summary says was not deliberate.",
        "Trap shown: the box contains the passage word in the wrong form (selected) next to the correct form (selection). Grammar decides."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      { text: "Mangroves protect coastlines in two ways. Their tangled roots slow the water flowing in from the sea, so that waves lose much of their force before they reach the shore. The roots also trap mud and sand carried by rivers, so the land behind a mangrove belt is slowly built up rather than worn away.", task: "Mangroves reduce the ______ of incoming waves and also cause sediment to collect.\n\nA  height   B  number   C  energy   D  temperature", options: ["A height", "B number", "C energy", "D temperature"], answer: 2, why: "Passage 'waves lose much of their force' = summary 'reduce the ______ of incoming waves'. 'Force' is not in the box; 'energy' is its synonym. 'Height' is plausible from outside knowledge but the passage says force.", trap: "Outside knowledge versus the passage's word" },
      { text: "The village school closed in 1976 when the roll fell to eleven pupils, and for forty years the building was used as a store for the farm next door. In 2016 a group of residents bought it, repaired the roof and reopened it as a shop and post office run by volunteers, since the last commercial shop had shut three years earlier.", task: "After decades as a farm ______, the old school was bought by local people and turned into a community shop.\n\nA  house   B  warehouse   C  office   D  school", options: ["A house", "B warehouse", "C office", "D school"], answer: 1, why: "Passage 'used as a store for the farm' = summary 'farm ______'. 'Store' is not in the box; 'warehouse' is the synonym. 'Office' echoes 'post office' later in the passage, a different fact.", trap: "Passage word from the wrong sentence" },
      { text: "The study followed 2,000 office workers for five years. Those who took a walk of at least twenty minutes at lunchtime reported better concentration in the afternoon and took fewer days off sick. The researchers could not prove that the walks caused the benefit, since people who walk may differ in other ways, but they recommended the habit anyway.", task: "The researchers admitted they could not show that walking was the ______ of the improvements, because walkers might differ from non-walkers in other respects.\n\nA  result   B  cause   C  purpose   D  measure", options: ["A result", "B cause", "C purpose", "D measure"], answer: 1, why: "Passage 'could not prove that the walks caused the benefit' = summary 'could not show that walking was the ______ of the improvements'. The noun form of 'caused' is 'cause'. 'Result' reverses the direction.", trap: "Reversed cause and effect" },
      { text: "Early photographs needed exposures of several minutes, so sitters were clamped into iron head-rests to keep them still, which is why nobody in them smiles. By the 1880s faster plates had cut the exposure to a fraction of a second, and the first portable cameras let ordinary people take pictures without a studio.", task: "Because exposures were so ______, subjects had to be held motionless with metal supports.\n\nA  frequent   B  expensive   C  lengthy   D  bright", options: ["A frequent", "B expensive", "C lengthy", "D bright"], answer: 2, why: "Passage 'exposures of several minutes' = summary 'exposures were so ______'. The idea is duration: 'lengthy'. 'Expensive' is not mentioned at all.", trap: "Idea stated as a number, box word as an adjective" },
      { text: "A glacier moves because the ice at its base, under enormous pressure, behaves less like a solid than like a very thick liquid. Meltwater underneath acts as a lubricant, so glaciers speed up in summer and in warm years, and the fastest, in Greenland, now advance more than twenty metres a day.", task: "Water beneath the ice ______ the glacier's movement, which is why it flows faster in warm conditions.\n\nA  prevents   B  assists   C  measures   D  reverses", options: ["A prevents", "B assists", "C measures", "D reverses"], answer: 1, why: "Passage 'Meltwater underneath acts as a lubricant, so glaciers speed up' = summary 'Water beneath the ice ______ the glacier's movement'. A lubricant helps movement: 'assists'. 'Prevents' is the opposite.", trap: "Opposite meaning in the box" },
      { text: "The committee rejected the proposal for a new bridge, not because the design was unsound but because the cost had risen to three times the original estimate. Members noted that the ferry, though slow, had carried passengers safely for ninety years, and suggested that a second boat would meet demand at a tenth of the price.", task: "The bridge was turned down on grounds of ______ rather than safety, and a cheaper alternative was proposed.\n\nA  design   B  expense   C  tradition   D  speed", options: ["A design", "B expense", "C tradition", "D speed"], answer: 1, why: "Passage 'not because the design was unsound but because the cost had risen' = summary 'on grounds of ______ rather than safety'. 'Cost' is not in the box; 'expense' is. 'Design' is the rejected reason.", trap: "The 'not because ... but because' structure" },
      { text: "Many desert plants open the pores in their leaves only at night, taking in carbon dioxide while the air is cool and storing it as an acid until daylight, when photosynthesis can proceed with the pores shut. The strategy costs them growth, since the acid store is small, but it cuts water loss to a fraction of what an ordinary plant would suffer.", task: "By absorbing carbon dioxide at night and keeping their pores closed by day, these plants grow more ______ but lose far less water.\n\nA  slowly   B  rarely   C  densely   D  quickly", options: ["A slowly", "B rarely", "C densely", "D quickly"], answer: 0, why: "Passage 'The strategy costs them growth' = summary 'grow more ______'. Less growth means growing more slowly. The gap needs an adverb after 'grow more'; 'quickly' is the opposite.", trap: "Paraphrase of a cost as a comparative adverb" }
    ]
  },
  testTip: "Cross out box words that cannot fit each gap's grammar before you read the passage; it usually leaves two candidates per gap, and the passage decides between them."
});

/* ---------------------------------------------------------------- */
/* 7. Flow-chart completion                                          */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "flowchart",
  name: "Flow-chart completion",
  instruction: "Complete the flow-chart below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 8-13 on your answer sheet.",
  inShort: "A sequence of boxes joined by arrows summarises a process from the passage; you fill each gap with the passage word that names the thing, action or stage at that step.",
  looksLike: "A title, then five to seven boxes stacked vertically with arrows between them, each box one short sentence or phrase with a gap. The boxes follow the order of the process, which is nearly always the order of the passage. The process usually occupies one or two paragraphs and is described with sequence words: first, then, once, after, finally.",
  steps: [
    ["Read the title and find the process in the passage", "The title names the process ('Stages in a typical beaver reintroduction'). Scan for its first stage and mark where the description begins. Sequence markers (first, next, after that) confirm you are in the right paragraph."],
    ["Read every box before answering any", "Reading the chart to the end tells you the number of stages and their order. The gaps are in order, so once you have found box 1 you only read forwards."],
    ["Predict the part of speech for each gap", "'A ______ of the river catchment' wants a noun; 'people are ______' wants a past participle; 'released as ______ groups' wants an adjective or noun used as a modifier. Note it beside the gap."],
    ["Match each box to its stage sentence", "The box paraphrases the passage sentence, but the sequence word helps: box 3 is the third stage in the text. Read the stage sentence to the end; the gap word is the one word that is the same in box and passage."],
    ["Copy exactly and check the count", "One word means one. Hyphenated words count as one ('radio-tagged'). If the passage says 'licence' and the box says 'a ______ is obtained', write 'licence' (British spelling as in the passage; 'license' is also accepted)."],
    ["Read the chart from top to bottom with the answers in", "It should describe the process as the passage does. A stage that reads oddly or repeats the stage above is a sign you have taken a word from the wrong sentence."]
  ],
  traps: [
    ["Word limit", "'ONE WORD ONLY' is the usual limit for flow-charts. 'Family groups' is two words; the box will already contain 'groups' so you write 'family'. Read what the box already includes."],
    ["The stage described out of order", "Occasionally the passage gives a later stage first ('Before release, each animal is tested'). The chart puts stages in real order. Follow the meaning, not the position in the paragraph."],
    ["Paraphrase before the gap", "'People living nearby are ______' = passage 'local residents are then consulted'. 'People living nearby' = 'local residents'. Locate by meaning; copy the verb that follows."],
    ["Grammar fit", "A box reading 'are ______' needs a past participle or an adjective; 'a ______ is obtained' needs a noun. A word from the passage that gives the right idea in the wrong form is a sign you are looking at the wrong word."],
    ["Singular and plural", "If the box says 'fitted with a radio ______', the noun is singular. If the passage says 'transmitters', check whether it also says 'a transmitter'; the box normally matches the passage form, so write what the passage has."],
    ["Two nouns in one stage", "Stages often name two things ('kept in quarantine and tested for disease'). The box will contain one of them; the gap is the other. Read the box carefully to see which is already there."]
  ],
  grammar: "Each box must read correctly with the word in. Articles in the box ('A ______', 'the ______') mean a noun; 'are' or 'is' followed by a gap means a participle or adjective; 'with a ______' means a singular noun.",
  timing: "About a minute per gap, five to seven minutes for the chart. The stage sentences are close together, so the location step is fast; spend the time on the grammar check.",
  examples: [
    {
      title: "Worked example 1: a process in order",
      text: "Making sea salt by the traditional method takes most of a summer. Seawater is first let into wide, shallow ponds, where the sun and wind evaporate much of it over several weeks. The concentrated brine is then drained into smaller pans, where impurities such as gypsum settle to the bottom and are left behind. When the brine is almost saturated, workers rake the crystals that form on the surface into heaps along the edges. The heaps are left to drain for a few days before the salt is carried to sheds, where it dries completely and is packed.",
      task: "Traditional sea-salt production\nSeawater is admitted to large 1 ______ and evaporates in the sun.\n↓\nBrine is moved to smaller pans, where 2 ______ sink and are discarded.\n↓\nCrystals on the surface are raked into 3 ______.\n↓\nSalt is taken to 4 ______ to dry and be packed.\n\nChoose ONE WORD ONLY from the passage for each answer.",
      answer: "1 ponds  2 impurities  3 heaps  4 sheds",
      walkthrough: [
        "Title matches the paragraph. Sequence words in the text: 'first', 'then', 'When', 'before'. Four boxes, four stages.",
        "Box 1: 'admitted to large ______' = passage 'let into wide, shallow ponds'. 'Admitted' = 'let into', 'large' = 'wide'. Answer: ponds (plural, as in the passage).",
        "Box 2: 'where ______ sink and are discarded' = passage 'where impurities such as gypsum settle to the bottom and are left behind'. 'Sink' = 'settle to the bottom', 'discarded' = 'left behind'. The plural noun is 'impurities'. 'Gypsum' is one example and is singular, so it fails the grammar of 'sink'.",
        "Box 3: 'raked into ______' = passage 'rake the crystals ... into heaps'. Answer: heaps.",
        "Box 4: 'taken to ______ to dry' = passage 'carried to sheds, where it dries completely'. Answer: sheds. 'Pans' and 'ponds' are earlier stages and would make the chart go backwards."
      ]
    },
    {
      title: "Worked example 2: the stage given out of order",
      text: "A new word enters the dictionary through a long filter. Editors collect examples of candidate words from newspapers, websites and recorded speech, storing each one with its source and date in a database. A word is considered only when the database holds examples from several independent sources spread over at least five years, which rules out most passing slang. Before that check, however, each candidate is tagged by a reader who has noticed it in the wild, and it is these readers who feed the database. Once a word passes the five-year test, a lexicographer drafts a definition, which is then reviewed by a panel for accuracy before the entry is published.",
      task: "How a word enters the dictionary\nA 5 ______ notices a new word and tags it.\n↓\nExamples are stored with their source and date in a 6 ______.\n↓\nThe word must appear in several sources over at least 7 ______ years.\n↓\nA definition is written and checked by a 8 ______ before publication.\n\nChoose ONE WORD ONLY from the passage for each answer.",
      answer: "5 reader  6 database  7 five  8 panel",
      walkthrough: [
        "The chart's first stage (a reader tags the word) is described third in the passage, introduced by 'Before that check, however'. The chart follows real order, so box 5 comes from that later sentence: 'tagged by a reader'. Answer: reader (singular, as the box says 'A ______').",
        "Box 6: 'stored with their source and date in a ______' = passage 'storing each one with its source and date in a database'. Answer: database.",
        "Box 7: 'over at least ______ years' = passage 'spread over at least five years'. One word only, so write 'five', not '5'. The box already has 'years'.",
        "Box 8: 'checked by a ______' = passage 'reviewed by a panel for accuracy'. 'Checked' = 'reviewed'. Answer: panel. 'Lexicographer' writes the definition; the box asks who checks it."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      { text: "Recycling a glass bottle begins at the collection point, where bottles are sorted by colour, since mixed colours produce a muddy brown glass that nobody wants. The sorted glass is crushed into small pieces called cullet, and magnets and air jets remove metal caps and paper labels. The clean cullet is melted in a furnace at about 1,500 degrees, which uses less energy than melting raw sand, and the molten glass is moulded into new bottles.", task: "Bottles sorted by colour → crushed into ______ → caps and labels removed → melted and moulded", answer: ["cullet"], limit: "ONE WORD ONLY", why: "'Crushed into small pieces called cullet'. The box says 'crushed into ______'; the passage names the pieces 'cullet'. 'Pieces' alone leaves out the term and is less exact; 'small pieces' is two words.", trap: "Named term versus description" },
      { text: "The sourdough starter is made by mixing flour and water and leaving the paste in a warm place. Wild yeasts from the flour and the air begin to feed on the starch within a day or two, and the mixture bubbles. Each day the baker discards half of it and adds fresh flour and water, a process called feeding, until after about a week the starter is strong enough to raise bread.", task: "Flour and water mixed and kept warm → wild ______ start to feed on the starch → half discarded and fresh flour added daily → ready after about a week", answer: ["yeasts", "yeast"], limit: "ONE WORD ONLY", why: "'Wild yeasts from the flour and the air begin to feed on the starch'. The box keeps 'wild' and 'feed on the starch', so the gap is 'yeasts'.", trap: "Box already contains the modifier" },
      { text: "A fire alarm of the ionisation type contains a tiny radioactive source that charges the air in a small chamber, allowing a weak current to flow between two plates. When smoke enters the chamber it attaches to the charged particles and the current drops. A circuit detects the fall and triggers the siren.", task: "Radioactive source charges air in chamber → current flows between plates → smoke enters and current ______ → circuit senses change and sounds alarm", answer: ["drops"], limit: "ONE WORD ONLY", why: "'When smoke enters the chamber ... the current drops.' The gap follows 'current', so a verb is needed: 'drops'. The passage also has 'the fall', a noun, which cannot follow 'current' here; the box's grammar rules it out.", trap: "Grammar fit: verb, not noun" },
      { text: "To make a cast of a dinosaur footprint, the team first cleans the print with soft brushes and then sprays it with a release agent so that the mould will not stick. Liquid silicone is poured in and left overnight to set. The flexible mould is peeled off and taken to the laboratory, where plaster is poured into it to produce an exact copy of the print.", task: "Print cleaned with brushes → sprayed with release agent → ______ poured in and left to set → mould peeled off → plaster poured into mould", answer: ["silicone"], limit: "ONE WORD ONLY", why: "'Liquid silicone is poured in and left overnight to set.' One word, so 'silicone'. 'Plaster' is the final stage and would put the chart out of order.", trap: "Same verb ('poured') at two stages" },
      { text: "Before a bill becomes law it is debated in principle, then sent to a committee of members who examine it line by line and propose amendments. The amended text returns to the full chamber for a further vote, after which it passes to the second chamber, which may send it back with changes of its own. Only when both chambers agree on identical wording does the bill go to the head of state for signature.", task: "Bill debated in principle → examined in detail by a ______ → voted on by full chamber → sent to second chamber → signed once both chambers agree", answer: ["committee"], limit: "ONE WORD ONLY", why: "'Sent to a committee of members who examine it line by line'. 'In detail' = 'line by line'. Answer: committee. 'Members' describes who sits on it, and 'a members' would be ungrammatical.", trap: "Singular article" },
      { text: "A dry-stone wall is built without mortar. The builder digs a shallow trench and lays the largest stones as a foundation, then builds up two faces of stone that lean slightly inwards, filling the space between them with small rubble. Every metre or so a long 'through' stone is laid across both faces to tie them together, and the top is finished with a row of upright stones called copes that shed rain.", task: "Trench dug and foundation laid → two inward-leaning faces built, gap filled with ______ → through-stones laid across both faces → top finished with copes", answer: ["rubble"], limit: "ONE WORD ONLY", why: "'Filling the space between them with small rubble'. The box keeps 'gap filled with'; the answer is 'rubble'. 'Small rubble' is two words. 'Through-stones' in the next box is hyphenated and counts as one word, which shows how the exam writes such terms.", trap: "Adjective pushes you over the limit" },
      { text: "A hot-air balloon is prepared on its side. The crew spread the envelope on the ground and use a large fan to blow cold air into it until it is almost full. Only then does the pilot light the burner, directing the flame into the mouth of the envelope; the heated air rises and the balloon slowly stands upright. Passengers board once the basket is vertical and the pilot has checked the lines.", task: "Envelope laid out on the ground → filled with cold air by a ______ → burner lit and air heated → balloon rises upright → passengers board", answer: ["fan"], limit: "ONE WORD ONLY", why: "'Use a large fan to blow cold air into it'. The box keeps 'filled with cold air'; the instrument is the 'fan'. 'Burner' is the next stage.", trap: "Instrument from the following stage" }
    ]
  },
  testTip: "Find the process paragraph, then work down the chart one arrow at a time; if an answer sends you backwards in the passage, stop and recheck because flow-charts never do."
});

/* ---------------------------------------------------------------- */
/* 8. Diagram label completion                                       */
/* ---------------------------------------------------------------- */
window.METHODS.reading.push({
  type: "diagram",
  name: "Diagram label completion",
  instruction: "Label the diagram below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 7-10 on your answer sheet.",
  inShort: "A drawing of an object or system from the passage has numbered labels with gaps; you find the passage's description of each part and copy the exact name.",
  looksLike: "A simple line drawing with a caption ('A fog collector'), and four to six numbered labels pointing at parts of it. Some labels are complete and give you anchors; the gapped ones read like 'droplets caught on the 8 ______'. The gaps follow the passage's description of the object, which is usually in one paragraph, though the numbering may follow the drawing's layout (top to bottom, left to right) rather than the text.",
  steps: [
    ["Study the drawing before reading anything", "Work out what the object is and what each arrow points at: a surface, a container, a pipe, a direction of flow. The caption and any completed labels tell you the paragraph to look for."],
    ["Find the descriptive paragraph in the passage", "Scan for the caption word ('fog collector') and read the paragraph that describes how the thing is built or works. All the label words are in it."],
    ["Read each gapped label and decide what it names", "'Fog carried by the ______' wants whatever moves the fog (a noun); 'droplets caught on the ______' wants the surface; a label with just a number beside a box wants the name of that part."],
    ["Match the label's words to the passage and copy the part's name", "Label 'droplets caught on the ______' = passage 'droplets ... collect on the plastic mesh'. Copy 'mesh' or 'plastic mesh' (two words). The drawing confirms: the arrow points at the net-like surface."],
    ["Use the picture to check direction and position", "If the label is at the bottom and the passage describes a 'storage tank at the base', the picture and the text agree. If your word names something at the top of the drawing, you have the wrong part."],
    ["Count words and reread the labels in passage order", "Check each label against the limit. Then read the labels in the order the passage describes the parts; a part that the passage names only once will not be the answer to two labels."]
  ],
  traps: [
    ["Word limit", "'NO MORE THAN TWO WORDS' allows 'storage tank' but not 'a storage tank' or 'large storage tank'. Hyphenated terms count as one ('fog-catcher'). Numbers are only allowed if the instruction says AND/OR A NUMBER."],
    ["Labels numbered by position, not by text", "The numbers follow the drawing (7 at the left, 10 at the right). The passage may describe the right-hand part first. Locate each label by its own words, not by assuming text order."],
    ["Adjacent parts", "A description names parts in sequence ('from the gutter, a pipe leads to a tank'). The label arrow decides which of the three the gap is. Look at where the arrow points before choosing."],
    ["Paraphrase before the gap", "Label 'droplets caught on the ______' = passage 'water collects on'. Label 'fog carried by the ______' = passage 'fog driven by'. The part name stays the same; the verb around it changes."],
    ["Singular and plural", "A label 'the ______' pointing at one part takes the singular even if the passage mentions several collectors; a label pointing at a group of items ('two ______ support the mesh') takes the plural."],
    ["Describing instead of naming", "The answer is the name of the part as the passage gives it ('gutter'), not a description you compose ('collecting channel'). If the passage gives both a name and a description, copy the name."]
  ],
  grammar: "Labels are noun phrases, so the main check is number and the article in the label: 'the ______' or 'a ______' means a singular noun; a bare plural label means a plural noun. The label with the word in should read as a sensible caption.",
  timing: "Four to six minutes for the set. The paragraph is short and the drawing is a map to it, so if a label takes more than a minute, fill it with your best noun and move on.",
  examples: [
    {
      title: "Worked example 1: parts in passage order",
      text: "The simplest solar still is a shallow basin of salt water covered by a sheet of clear glass set at an angle. Sunlight passes through the glass and heats the water, which evaporates and leaves its salt behind. The vapour rises, meets the cooler underside of the glass and condenses into droplets that run down the slope into a narrow trough along the lower edge. From the trough a small pipe carries the fresh water to a container outside the still. A black lining on the basin absorbs more heat and roughly doubles the output.",
      task: "A solar still\n1 ______ (sloping cover through which sunlight enters)\n2 ______ (collects droplets along the lower edge)\n3 ______ (carries fresh water out)\n4 ______ (dark surface that absorbs heat)\n\nChoose NO MORE THAN TWO WORDS from the passage for each answer.",
      answer: "1 glass / clear glass  2 trough / narrow trough  3 pipe / small pipe  4 black lining / lining",
      walkthrough: [
        "Picture: a basin with a sloping cover, a channel at the low edge, a pipe out to a container, and a dark base. The caption 'solar still' finds the paragraph.",
        "Label 1, the sloping cover: passage 'a sheet of clear glass set at an angle'. 'Sloping' = 'set at an angle'. Answer: 'glass' or 'clear glass'. 'Sheet of clear glass' is four words.",
        "Label 2, 'collects droplets along the lower edge': passage 'run down the slope into a narrow trough along the lower edge'. Answer: trough.",
        "Label 3, 'carries fresh water out': passage 'a small pipe carries the fresh water to a container outside'. Answer: pipe. Not 'container', which is where the water goes, outside the still.",
        "Label 4, 'dark surface that absorbs heat': passage 'A black lining on the basin absorbs more heat'. Answer: 'black lining' (two words) or 'lining'. 'Basin' is the part it covers."
      ]
    },
    {
      title: "Worked example 2: labels numbered against the text",
      text: "A medieval trebuchet threw stones by means of a long beam pivoting on a tall wooden frame. At the short end of the beam hung a box filled with earth and rock, the counterweight, which might weigh ten tonnes. At the long end a sling of rope and leather held the missile. Soldiers winched the long end down, lifting the counterweight; when the trigger was released, the weight fell, the beam swung up and the sling whipped over the top, hurling a stone of 100 kilograms more than 200 metres. The whole machine stood on a base of heavy timbers to stop it toppling.",
      task: "A trebuchet\n5 ______ (heavy wooden platform at ground level)\n6 ______ (holds the stone at the end of the arm)\n7 ______ (box of earth and rock)\n8 ______ (released to fire the machine)\n\nChoose NO MORE THAN TWO WORDS from the passage for each answer.",
      answer: "5 base  6 sling  7 counterweight  8 trigger",
      walkthrough: [
        "The labels run from the bottom of the drawing upwards, but the passage describes the beam and counterweight first and the base last. Locate each by its description.",
        "Label 5, 'heavy wooden platform at ground level': passage 'stood on a base of heavy timbers'. 'Wooden' = 'of timbers'. Answer: base. 'Heavy timbers' is what it is made of.",
        "Label 6, 'holds the stone at the end of the arm': passage 'a sling of rope and leather held the missile'. 'Stone' = 'missile', 'arm' = 'beam'. Answer: sling.",
        "Label 7, 'box of earth and rock': passage 'a box filled with earth and rock, the counterweight'. The passage gives both description and name; copy the name: counterweight.",
        "Label 8, 'released to fire the machine': passage 'when the trigger was released, the weight fell'. Answer: trigger. 'Weight' fell as a result; the thing released is the trigger."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      { text: "A traditional dovecote is a round stone tower with a conical roof. Inside, the walls are lined from floor to ceiling with hundreds of nesting holes, each just big enough for one pair of birds. A central post carries a ladder that revolves so the keeper can reach every hole, and a small opening in the roof, the lantern, lets the birds in and out.", task: "Label: revolving ______ on a central post, used to reach the nesting holes", answer: ["ladder"], limit: "NO MORE THAN TWO WORDS", why: "'A central post carries a ladder that revolves'. The label keeps 'revolving' and 'central post'; the part is the 'ladder'. 'Post' is already in the label.", trap: "Part already named in the label" },
      { text: "A hand pump of the village type has a long iron handle fixed to a pivot at the top of the pump body. Pressing the handle down lifts a piston inside a cylinder sunk below the water table; a leather valve at the base of the piston opens on the downstroke and closes on the upstroke, so that each stroke carries water up to the spout.", task: "Label: ______ at the base of the piston, opens and closes with each stroke", answer: ["leather valve", "valve"], limit: "NO MORE THAN TWO WORDS", why: "'A leather valve at the base of the piston opens on the downstroke and closes on the upstroke'. Two words allowed: 'leather valve'. 'Piston' is where it is, not what it is.", trap: "Location noun versus part noun" },
      { text: "A beehive of the modern design is a stack of boxes. The lowest, the brood box, holds the queen and the frames where she lays. Above it a wire grid called the queen excluder lets workers pass but keeps the queen out of the upper boxes, the supers, where honey is stored. The whole stack sits on a floor with a narrow entrance slot, and a roof keeps the rain off.", task: "Label: ______ (wire grid between brood box and supers)", answer: ["queen excluder", "excluder"], limit: "NO MORE THAN TWO WORDS", why: "'A wire grid called the queen excluder'. The label gives the description; the answer is the name. 'Wire grid' repeats the label's own words and is not the part's name.", trap: "Copying the description instead of the name" },
      { text: "Inside a mechanical watch, the mainspring stores energy when the watch is wound. A train of gears carries that energy to the escapement, which releases it in tiny equal steps, and the balance wheel, swinging to and fro under a fine hairspring, controls how fast those steps occur. The hands are driven from the gear train.", task: "Label: ______ swings back and forth to regulate the rate", answer: ["balance wheel", "balance"], limit: "NO MORE THAN TWO WORDS", why: "'The balance wheel, swinging to and fro ... controls how fast those steps occur'. 'Back and forth' = 'to and fro'; 'regulate the rate' = 'controls how fast'. Answer: balance wheel. 'Hairspring' is what it swings under.", trap: "Adjacent part in the same clause" },
      { text: "The Roman aqueduct carried water in a covered channel on top of the arches, lined with waterproof cement to stop leaks and roofed with stone slabs to keep the water cool and clean. Every few hundred metres a settling tank let sand drop out, and at the city end the water entered a distribution tank from which pipes of lead ran to fountains and baths.", task: "Label: ______ along the route, where sand settles out of the water", answer: ["settling tank", "tank"], limit: "NO MORE THAN TWO WORDS", why: "'A settling tank let sand drop out'. 'Settles out' = 'drop out'. Answer: settling tank. 'Distribution tank' is at the city end and has a different function.", trap: "Two tanks with different jobs" },
      { text: "A cable car gondola hangs from a steel arm, the hanger, which ends in a grip that clamps onto the moving haul rope. At each station the grip opens, the gondola is pushed slowly along a rail so passengers can board, and the grip closes again on the rope as it leaves. A separate fixed track rope above carries the weight on some systems.", task: "Label: ______ at the top of the hanger, closes on the rope when leaving the station", answer: ["grip"], limit: "NO MORE THAN TWO WORDS", why: "'A grip that clamps onto the moving haul rope ... the grip closes again on the rope as it leaves'. Answer: grip. 'Hanger' is already in the label; 'haul rope' is what it closes on.", trap: "Object of the action versus the part" },
      { text: "A violin's strings run from the tailpiece over a small arched piece of maple, the bridge, which transmits their vibration to the body. Inside, a thin rod of spruce, the sound post, stands between the top and the back just behind the bridge and carries vibration to the back plate; players call it the soul of the instrument.", task: "Label: ______ (rod inside the body, just behind the bridge)", answer: ["sound post"], limit: "NO MORE THAN TWO WORDS", why: "'A thin rod of spruce, the sound post, stands between the top and the back just behind the bridge'. The passage names it; copy the name. 'Spruce' is the material. 'Soul' is a nickname, not the part's name.", trap: "Material and nickname as decoys" }
    ]
  },
  testTip: "Read the drawing first and match each label by its own words and arrow, because the numbers follow the picture, not the passage; then check nothing you wrote names a part that is already labelled."
});
