// Question-type clinic: guided drills for the types candidates lose most marks on.
// Each drill: a short method, then items answered one at a time with an instant explanation, then a score.
(function () {
  const { route, go, el, $, $$, esc, toast, state, topbar } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };

  // ---------- TRUE / FALSE / NOT GIVEN and YES / NO / NOT GIVEN ----------
  const TFNG_METHOD = [
    ["Find the sentence", "Every statement is built from one or two sentences in the passage, in passage order. Locate them by the names, numbers and nouns that cannot be paraphrased, then read that sentence slowly."],
    ["Ask: is this exactly what the writer says?", "TRUE (or YES) only when the passage says the same thing in different words. Watch the small words that change meaning: all, only, most, first, always, never, more than."],
    ["Ask: does the passage say the opposite?", "FALSE (or NO) needs a contradiction you can point to. 'The passage does not mention it' is never FALSE."],
    ["If you cannot point to either, it is NOT GIVEN", "The trap is your own knowledge. The statement may be true in real life, or sound likely from the passage, and still be NOT GIVEN. If you are using 'probably' or 'so it must be', stop: that is NOT GIVEN."],
    ["Yes / No is the same test applied to opinions", "YES/NO/NOT GIVEN asks about the writer's claims and views. NO means the writer says the opposite; NOT GIVEN means the writer never gives a view on that point, even if facts around it are present."]
  ];

  const TFNG_ITEMS = [
    { mode: "tfng", text: "The lighthouse at Pelorus Point was completed in 1861, four years after work began, and was the first on that stretch of coast to burn paraffin rather than whale oil. Its keeper, who lived on site with his family, was paid partly in flour and candles.",
      statement: "Building the Pelorus Point lighthouse took less than five years.", answer: "TRUE",
      why: "Completed in 1861, 'four years after work began'. Four is less than five, so the statement restates the passage in other words.", trap: "Numbers that need one small calculation. Do the sum; do not guess." },
    { mode: "tfng", text: "The lighthouse at Pelorus Point was completed in 1861, four years after work began, and was the first on that stretch of coast to burn paraffin rather than whale oil. Its keeper, who lived on site with his family, was paid partly in flour and candles.",
      statement: "The keeper of the lighthouse was paid only in goods.", answer: "FALSE",
      why: "The passage says he was paid 'partly' in flour and candles, which means partly in something else. 'Only' contradicts 'partly'.", trap: "A single word (only, all, every) that turns an accurate statement into a contradiction." },
    { mode: "tfng", text: "The lighthouse at Pelorus Point was completed in 1861, four years after work began, and was the first on that stretch of coast to burn paraffin rather than whale oil. Its keeper, who lived on site with his family, was paid partly in flour and candles.",
      statement: "Paraffin gave a brighter light than whale oil.", answer: "NOT GIVEN",
      why: "The passage says the lighthouse burned paraffin rather than whale oil, but never compares the brightness of the two. You may know this is true; the passage does not say it.", trap: "Outside knowledge. A statement can be true in the world and still NOT GIVEN in the passage." },
    { mode: "tfng", text: "Most commercial tomato varieties are picked while still green and ripened later with ethylene gas, a practice that allows fruit to travel long distances without bruising. Taste tests consistently rank these tomatoes below vine-ripened ones, although shoppers continue to buy them in large numbers.",
      statement: "Tomatoes ripened with gas are generally judged to taste worse than those ripened on the plant.", answer: "TRUE",
      why: "'Taste tests consistently rank these tomatoes below vine-ripened ones' is the same claim in different words: ranked below = judged worse; vine-ripened = ripened on the plant.", trap: "Heavy paraphrase. Match the meaning, not the words." },
    { mode: "tfng", text: "Most commercial tomato varieties are picked while still green and ripened later with ethylene gas, a practice that allows fruit to travel long distances without bruising. Taste tests consistently rank these tomatoes below vine-ripened ones, although shoppers continue to buy them in large numbers.",
      statement: "Sales of gas-ripened tomatoes have fallen because of their poor taste.", answer: "FALSE",
      why: "'Shoppers continue to buy them in large numbers' contradicts the idea that sales have fallen.", trap: "A plausible consequence that the passage explicitly denies. Read to the end of the sentence." },
    { mode: "tfng", text: "Most commercial tomato varieties are picked while still green and ripened later with ethylene gas, a practice that allows fruit to travel long distances without bruising. Taste tests consistently rank these tomatoes below vine-ripened ones, although shoppers continue to buy them in large numbers.",
      statement: "Gas-ripened tomatoes are cheaper to produce than vine-ripened ones.", answer: "NOT GIVEN",
      why: "The passage gives one reason for the practice (fruit travels without bruising). Cost is never mentioned. Cheaper production sounds likely, but likely is NOT GIVEN.", trap: "A reason you can imagine, placed next to a reason the passage actually gives." },
    { mode: "tfng", text: "Although the Antikythera device is often called the first computer, it had no memory and could not be reprogrammed; it was a calculator of fixed astronomical cycles. It was recovered from a shipwreck in 1901, but its purpose was not understood until X-ray imaging in the 1970s revealed the gearing inside.",
      statement: "The purpose of the device was understood soon after it was found.", answer: "FALSE",
      why: "Found in 1901; purpose 'not understood until' the 1970s. Seventy years is not 'soon after'.", trap: "Two dates far apart in the passage, close together in the statement." },
    { mode: "tfng", text: "Although the Antikythera device is often called the first computer, it had no memory and could not be reprogrammed; it was a calculator of fixed astronomical cycles. It was recovered from a shipwreck in 1901, but its purpose was not understood until X-ray imaging in the 1970s revealed the gearing inside.",
      statement: "The device was found by divers searching for ancient artefacts.", answer: "NOT GIVEN",
      why: "The passage says it was recovered from a shipwreck in 1901 and nothing about who found it or what they were looking for.", trap: "Extra detail attached to a true fact. The shipwreck is real; the divers' purpose is invented." },
    { mode: "ynng", text: "Supporters of year-round schooling argue that the long summer break causes children to forget much of what they learned. I am not persuaded. The research they cite measures recall of isolated facts in September, not understanding, and the same studies show the loss is recovered within weeks. What the summer gives, and what no timetable can replace, is unstructured time.",
      statement: "The writer accepts that children forget facts over the summer.", answer: "YES",
      why: "The writer does not dispute the loss; they say the studies measure 'recall of isolated facts' and that 'the loss is recovered within weeks'. The disagreement is about whether it matters, not whether it happens.", trap: "Confusing the writer's conclusion (not persuaded) with the writer's view on each separate point." },
    { mode: "ynng", text: "Supporters of year-round schooling argue that the long summer break causes children to forget much of what they learned. I am not persuaded. The research they cite measures recall of isolated facts in September, not understanding, and the same studies show the loss is recovered within weeks. What the summer gives, and what no timetable can replace, is unstructured time.",
      statement: "The writer believes year-round schooling would improve children's understanding.", answer: "NO",
      why: "The writer is 'not persuaded' by the case for year-round schooling and says the summer gives something 'no timetable can replace'. That is the opposite of believing it would improve understanding.", trap: "A statement that takes the supporters' view and attributes it to the writer." },
    { mode: "ynng", text: "Supporters of year-round schooling argue that the long summer break causes children to forget much of what they learned. I am not persuaded. The research they cite measures recall of isolated facts in September, not understanding, and the same studies show the loss is recovered within weeks. What the summer gives, and what no timetable can replace, is unstructured time.",
      statement: "The writer thinks the summer break should be made longer.", answer: "NOT GIVEN",
      why: "The writer values the summer break but never says it should be longer, shorter or kept as it is. Valuing something is not a view on its length.", trap: "Pushing the writer's opinion one step further than the text goes." },
    { mode: "tfng", text: "Honeybee colonies regulate the temperature of the brood nest to within a degree of 35°C. In cold weather, workers cluster and shiver their flight muscles to generate heat; in hot weather they fan their wings at the entrance and spread water droplets inside the hive, which cool it as they evaporate.",
      statement: "Bees use the same method to warm and to cool the nest.", answer: "FALSE",
      why: "Warming is by clustering and shivering; cooling is by fanning and spreading water. The passage describes two different methods.", trap: "A statement that merges two contrasting halves of a sentence." },
    { mode: "tfng", text: "Honeybee colonies regulate the temperature of the brood nest to within a degree of 35°C. In cold weather, workers cluster and shiver their flight muscles to generate heat; in hot weather they fan their wings at the entrance and spread water droplets inside the hive, which cool it as they evaporate.",
      statement: "The water used for cooling is collected from outside the hive.", answer: "NOT GIVEN",
      why: "The passage says workers spread water droplets inside the hive. Where the water comes from is not stated.", trap: "The obvious source. It must come from somewhere, but the passage does not say where." },
    { mode: "tfng", text: "The first commercial typewriters placed the letters in alphabetical order. The familiar QWERTY layout was adopted in the 1870s, and the common story that it was designed to slow typists down and prevent jamming is probably false: the earliest evidence suggests the layout was shaped by the needs of telegraph operators who transcribed Morse code.",
      statement: "The QWERTY layout was designed to make typing slower.", answer: "FALSE",
      why: "The passage calls that story 'probably false' and gives a different explanation. The writer's hedge ('probably') does not make it NOT GIVEN: the passage takes a position against the statement.", trap: "A famous claim that the passage repeats only to reject it." },
    { mode: "tfng", text: "The first commercial typewriters placed the letters in alphabetical order. The familiar QWERTY layout was adopted in the 1870s, and the common story that it was designed to slow typists down and prevent jamming is probably false: the earliest evidence suggests the layout was shaped by the needs of telegraph operators who transcribed Morse code.",
      statement: "Alphabetical layouts were used before QWERTY.", answer: "TRUE",
      why: "'The first commercial typewriters placed the letters in alphabetical order' and QWERTY came 'in the 1870s'. Alphabetical came first.", trap: "The answer is in the first sentence, which candidates skip while hunting for 'QWERTY'." },
    { mode: "ynng", text: "It is often said that cities are bad for mental health, and the statistics on anxiety in urban populations seem to support this. But the comparison is unfair. Cities attract people who are already under strain: the young, the newly arrived, those looking for work. Measured against similar people in rural areas, the city dweller does no worse, and in some studies does better.",
      statement: "The writer accepts that anxiety is more common in cities than in the countryside.", answer: "YES",
      why: "The writer does not deny the statistics ('seem to support this'); the argument is that the comparison is unfair because of who lives in cities. The raw difference is accepted; its explanation is disputed.", trap: "Treating 'the comparison is unfair' as a denial of the figures." },
    { mode: "ynng", text: "It is often said that cities are bad for mental health, and the statistics on anxiety in urban populations seem to support this. But the comparison is unfair. Cities attract people who are already under strain: the young, the newly arrived, those looking for work. Measured against similar people in rural areas, the city dweller does no worse, and in some studies does better.",
      statement: "The writer believes that moving to a city damages a person's mental health.", answer: "NO",
      why: "Compared with similar people in rural areas, 'the city dweller does no worse'. The writer's whole point is that the city itself is not the cause.", trap: "The statement is what the writer is arguing against." },
    { mode: "ynng", text: "It is often said that cities are bad for mental health, and the statistics on anxiety in urban populations seem to support this. But the comparison is unfair. Cities attract people who are already under strain: the young, the newly arrived, those looking for work. Measured against similar people in rural areas, the city dweller does no worse, and in some studies does better.",
      statement: "The writer thinks governments should invest more in rural mental health services.", answer: "NOT GIVEN",
      why: "Nothing in the passage concerns government spending or services. The topic is related; the claim is absent.", trap: "A reasonable policy idea on the same topic. Related is not the same as stated." },
    { mode: "tfng", text: "Glass frogs of Central America have translucent skin on the underside, through which the heart and digestive organs can be seen. When the frog sleeps, most of its red blood cells are drawn into the liver, which makes the body far more transparent and harder for predators to spot.",
      statement: "Glass frogs are most transparent while they are asleep.", answer: "TRUE",
      why: "When the frog sleeps, blood cells move to the liver and the body becomes 'far more transparent'. Most transparent while asleep is a fair restatement.", trap: "None: a straightforward paraphrase. Not every item is a trick." },
    { mode: "tfng", text: "Glass frogs of Central America have translucent skin on the underside, through which the heart and digestive organs can be seen. When the frog sleeps, most of its red blood cells are drawn into the liver, which makes the body far more transparent and harder for predators to spot.",
      statement: "Glass frogs are found only in Central America.", answer: "NOT GIVEN",
      why: "The passage talks about glass frogs 'of Central America'. It does not say they live nowhere else. 'Only' would need a statement of exclusivity that is not there.", trap: "'Only' added to a true location. Check whether the passage excludes other places; here it does not." }
  ];

  // ---------- MATCHING HEADINGS ----------
  const HEAD_METHOD = [
    ["A heading is the main idea, not a detail", "Every paragraph contains several facts; the heading must cover the paragraph as a whole. If a heading matches one sentence only, it is a distractor."],
    ["Read the first and last sentences first", "In academic writing the topic sentence is usually first and the point is often restated last. Read those two, decide what the paragraph is for, then skim the middle to confirm."],
    ["Turn each heading into a question", "'Reasons for the decline' becomes 'Does this paragraph give reasons for a decline?' If the paragraph describes the decline but gives no reasons, the answer is no."],
    ["Do the easy paragraphs first", "Each heading is used once. Match the paragraphs you are sure of, cross those headings off, and the hard paragraphs are left with fewer options."],
    ["Beware headings that use the paragraph's own words", "Distractors often reuse a striking word from the paragraph. A heading that shares vocabulary but not the main idea is the commonest wrong answer."]
  ];

  const HEAD_ITEMS = [
    { para: "For most of the twentieth century, the standard advice to anyone who wanted to learn a language was to begin as young as possible. Children, it was said, soaked up grammar effortlessly, while adults struggled with rules and accents. Recent work has complicated this picture. Adults learn vocabulary faster than children, and in structured classroom settings they outperform them for the first several years. The child's advantage is real, but it is narrower than the old advice suggested: it lies mainly in pronunciation and in the final level reached after many years of immersion.",
      options: ["The limits of a long-held belief about age and language learning", "Why children acquire accents more easily than adults", "The best age to start learning a language"],
      answer: 0, why: "The paragraph sets up the old belief (start young), then shows recent work has narrowed it. The whole paragraph is about the limits of the belief.",
      wrong: ["Pronunciation is one detail in the last sentence, not the paragraph's point.", "The paragraph does not recommend an age; it questions whether age matters as much as was thought."] },
    { para: "The first cast-iron bridge, opened in 1781 across the River Severn in England, was built by men who had never worked with the material on that scale. They borrowed their joints from carpentry: the iron members were slotted, pegged and wedged together as if they were timber, because those were the techniques the builders knew. The bridge still stands, but engineers today regard its design as wasteful, using far more iron than the span required. Later bridges, designed by people who understood the strength of iron, were lighter and cheaper.",
      options: ["How the first iron bridge was constructed", "Early builders applied familiar methods to a new material", "The reasons the first iron bridge still stands"],
      answer: 1, why: "The paragraph's point is that the builders used carpentry techniques on iron because that was what they knew, and later bridges improved when the material was understood. The method is the theme.",
      wrong: ["'How it was constructed' is descriptive and misses the point the paragraph makes about borrowed techniques.", "The bridge still standing is mentioned in passing; no reasons for it are given."] },
    { para: "Street lighting is usually discussed as a safety measure, and most of the money spent on it is justified in those terms. Yet the evidence that brighter streets reduce crime is weak. Reviews of dozens of studies find that improvements in lighting are followed by small falls in crime in some areas and none in others, and that the falls are as large during the day as at night, which suggests the lighting itself is not the cause. What may matter more is the signal a renovated street sends: that someone is paying attention.",
      options: ["The high cost of lighting public streets", "Doubts about the link between lighting and crime", "How better lighting makes streets safer at night"],
      answer: 1, why: "The paragraph questions the assumed link between lighting and crime and offers a different explanation. Doubt is the main idea.",
      wrong: ["Cost appears in one clause as the reason lighting is justified, not as the subject.", "The paragraph argues the opposite: lighting itself is probably not what makes streets safer."] },
    { para: "A single bar-tailed godwit, tagged in Alaska, flew without stopping to New Zealand, a distance of more than 11,000 kilometres, in nine days. The bird could not feed, drink or rest during the flight. To make it possible, godwits roughly double their body weight before departure, and their digestive organs shrink to make room for fat, regrowing after arrival. They choose their departure date to catch favourable winds, and they fly at altitudes where the air is thin enough to reduce drag but still rich enough in oxygen.",
      options: ["A record-breaking journey", "Physical and behavioural preparations for a non-stop flight", "Why godwits migrate between Alaska and New Zealand"],
      answer: 1, why: "After the opening fact, every sentence describes how the bird makes the flight possible: weight gain, shrinking organs, timing, altitude. The preparations are the paragraph's substance.",
      wrong: ["The record journey is the opening hook, one sentence out of five.", "The paragraph never explains why the birds migrate; it explains how."] },
    { para: "Early photographs required exposures of several minutes, during which the subject had to stay perfectly still. Studios used iron head clamps hidden behind the sitter, and children were sometimes photographed asleep. The fixed, unsmiling expressions in nineteenth-century portraits owe as much to this discomfort as to the solemn conventions of the time. A smile cannot be held for three minutes; a blank face can.",
      options: ["Why people in old photographs rarely smile", "The equipment used by early photographers", "Changing fashions in portrait photography"],
      answer: 0, why: "The paragraph builds from long exposures and clamps to its conclusion: the unsmiling faces are explained by the technical demands. The last sentence confirms the point.",
      wrong: ["Clamps are one example used to support the explanation, not the topic.", "Nothing in the paragraph describes fashions changing over time."] },
    { para: "When the Dutch city of Houten was laid out in the 1970s, its planners made a decision that was then unusual: cars would be able to reach every home, but only from a ring road around the edge, never by driving through the centre. Cyclists and pedestrians, by contrast, were given direct routes across the town. The result is that for almost any journey inside Houten, a bicycle is faster than a car. Residents did not have to be persuaded to cycle; the geometry persuaded them.",
      options: ["A town designed so that cycling is the quickest option", "The disadvantages of living in a town without cars", "How the Dutch learned to love the bicycle"],
      answer: 0, why: "Every sentence serves one idea: the layout makes cycling faster than driving, and that is why people cycle. The heading captures the design and its consequence.",
      wrong: ["Houten has cars; they are routed around the edge. No disadvantages are discussed.", "Too broad: the paragraph is about one town's layout, not the Dutch in general."] },
    { para: "The decline of the house sparrow in British cities has been blamed, over the years, on cats, on pollution, on mobile phone masts and on unleaded petrol. None of these explanations has survived examination. The current best guess is less dramatic: sparrow chicks need insects in their first days, and modern gardens and paved front yards provide far fewer than the untidy plots of fifty years ago. A bird that thrives on human mess may simply have become a victim of tidiness.",
      options: ["The many threats facing British garden birds", "A probable cause of one bird's disappearance from cities", "The effect of pollution on sparrow populations"],
      answer: 1, why: "The paragraph dismisses several explanations and settles on one probable cause (fewer insects). The main idea is the likely cause of the decline.",
      wrong: ["Too broad: one species, one city setting, and the 'threats' listed are rejected.", "Pollution is one of the rejected explanations, named once."] },
    { para: "Most of the honey sold in supermarkets is a blend from several countries, heated and filtered so that it stays clear and liquid on the shelf. The heating destroys some of the enzymes and aromatic compounds that give raw honey its character, and the filtering removes the pollen that would identify where the honey came from. The product is safe and consistent, which is what retailers want. What it is not is distinctive, which is what the label, with its picture of a wooden hive in a meadow, implies.",
      options: ["Why raw honey is better for your health", "The gap between how supermarket honey is made and how it is presented", "How honey is produced and stored"],
      answer: 1, why: "The paragraph describes the processing, then contrasts the consistent product with the rustic image on the label. The contrast is the point, stated in the last sentence.",
      wrong: ["Health is never mentioned; the passage says the processed product is safe.", "Production by bees is not described; only industrial processing is."] },
    { para: "In 1854, when cholera broke out in Soho, the physician John Snow did something no one had thought to do: he marked each death on a street map. The deaths clustered around a single water pump on Broad Street. Snow persuaded the parish to remove the pump handle, and the outbreak subsided. The germ theory of disease was still decades away, and Snow could not say what was in the water, but his map showed where the problem was, and that was enough to act on.",
      options: ["The discovery of the bacterium that causes cholera", "How a map identified the source of an epidemic", "Living conditions in nineteenth-century London"],
      answer: 1, why: "The paragraph's story is the map: plotting deaths revealed the pump, and the pump was removed. The last sentence stresses that the map, not the science, enabled action.",
      wrong: ["The paragraph says the germ theory was still decades away; the bacterium was not discovered here.", "Living conditions are not described at all."] },
    { para: "There is a widespread belief that we use only ten per cent of our brains, and that the rest lies idle, waiting to be unlocked. Brain imaging shows nothing of the kind: over the course of a day, almost every region is active, and damage to even small areas produces measurable loss of function. The idea probably survives because it is flattering, promising hidden reserves of talent, and because it is repeated in advertising and films. A myth that people want to be true is very hard to kill.",
      options: ["Evidence that we use far more of our brains than ten per cent", "The origins of a popular belief about the brain", "Why a false idea about the brain persists"],
      answer: 2, why: "The paragraph states the myth, disproves it in one sentence, and then spends the rest explaining why it survives, ending on that point. Persistence is the main idea.",
      wrong: ["The evidence is one sentence; the paragraph moves on to why the myth survives despite it.", "Origins are not given; the paragraph explains survival, not where the idea came from."] }
  ];

  // ---------- LISTENING MATCHING ----------
  const LMATCH_METHOD = [
    ["Read the options before the audio and predict the paraphrases", "The options are never said word for word. 'Too expensive' may be spoken as 'the cost put me off'. Spend the preparation time rewording each option in your head."],
    ["Follow the names, not the options", "The questions go in the order of the names (or items). Keep your finger on the current name; when the speakers move to the next one, decide and move on, even if unsure."],
    ["Expect the speakers to mention more than one option", "A speaker will often raise one option and then dismiss it ('I thought it would be noisy, but actually that was fine'). The answer is what they settle on, usually after 'but', 'actually', 'in the end', 'the real problem was'."],
    ["Distractor options exist", "With six options and four questions, two are never the answer. Do not force a match because an option has not been used."]
  ];

  const LMATCH_ITEMS = [
    { title: "Students discuss three local cafés", options: { A: "too noisy", B: "good value", C: "slow service", D: "poor lighting" },
      names: ["Bakehouse", "Corner Café", "The Mill"], answers: ["C", "B", "A"],
      speakers: { W: { name: "Priya", gender: "female" }, M: { name: "Tom", gender: "male" } },
      script: [
        ["W", "So, for the study group, where shall we meet? I tried the Bakehouse last week."],
        ["M", "And? I've heard the coffee's good."],
        ["W", "The coffee was fine, and it was quiet enough. The problem was we waited twenty-five minutes for two sandwiches. By the time they came we'd lost half the session."],
        ["M", "Right, that's no good. What about the Corner Café? It's a bit scruffy."],
        ["W", "It is, but a pot of tea and toast for four of us came to under ten pounds. For students, that matters more than the décor."],
        ["M", "Fair enough. And The Mill? I liked the big tables."],
        ["W", "The tables are great, and the service was quick. But they had music on, and with the espresso machine as well I couldn't hear Dan at the end of the table."],
        ["M", "So not The Mill, then."]
      ],
      notes: ["Bakehouse: 'quiet enough' rules out A; the 25-minute wait is C.", "Corner Café: 'scruffy' is mentioned, but the point she makes is price: B.", "The Mill: quick service rules out C; the music and machine noise is A. D (lighting) is never the answer."] },
    { title: "A tutor comments on three sections of an essay", options: { A: "needs more examples", B: "too long", C: "well organised", D: "contains errors in referencing", E: "off the topic" },
      names: ["Introduction", "Literature review", "Conclusion"], answers: ["E", "D", "A"],
      speakers: { W: { name: "Tutor", gender: "female" }, M: { name: "Student", gender: "male" } },
      script: [
        ["W", "Let's go through it section by section. Your introduction is clearly written, but it spends two paragraphs on the history of the industry, and the question is about current regulation. You drift away from what was asked."],
        ["M", "I thought the background would help."],
        ["W", "A sentence of background, perhaps. Not two paragraphs. The literature review is actually the strongest part. The structure is logical and you cover the key authors. The one thing I'd fix is the citations: several of them have the wrong year, and two aren't in the reference list at all."],
        ["M", "I'll check those."],
        ["W", "And the conclusion. It's the right length, and it does answer the question, but every claim is general. You say regulation has failed in practice. Show me one case where it failed."],
        ["M", "So add some cases."],
        ["W", "Exactly."]
      ],
      notes: ["Introduction: 'clearly written' is positive, but the verdict is 'drift away from what was asked': E.", "Literature review: 'structure is logical' sounds like C, but the fix she asks for is citations: D. The strongest part can still have an error to fix.", "Conclusion: 'right length' rules out B; 'show me one case' is A."] },
    { title: "Two colleagues review three conference venues", options: { A: "difficult to reach", B: "not enough rooms", C: "no catering", D: "too expensive", E: "available on the dates" },
      names: ["Harbour Hotel", "Science Park", "Town Hall"], answers: ["D", "A", "E"],
      speakers: { M: { name: "Owen", gender: "male" }, W: { name: "Sara", gender: "female" } },
      script: [
        ["M", "I've had quotes back from the three venues. The Harbour Hotel is lovely, plenty of rooms, catering included, and they're free in March."],
        ["W", "But?"],
        ["M", "But it's nearly double our budget. We can't justify that."],
        ["W", "Shame. And the Science Park?"],
        ["M", "Price is fine, rooms are fine. The trouble is getting there. It's forty minutes from the station and there's one bus an hour."],
        ["W", "People would complain. Which leaves the Town Hall."],
        ["M", "Which has the dates we want, and the price is reasonable. Catering we'd have to bring in, but that's easy enough."],
        ["W", "Then that's the one."]
      ],
      notes: ["Harbour Hotel: three positives, then 'nearly double our budget': D.", "Science Park: 'forty minutes from the station, one bus an hour' is A.", "Town Hall: catering must be brought in, which tempts C, but the speaker calls that easy; the point is that it 'has the dates we want': E. B is never used."] },
    { title: "A manager describes three new staff members", options: { A: "will work mainly with customers", B: "has worked for the company before", C: "will be based in another city", D: "is still completing a qualification" },
      names: ["Anita", "Marcus", "Lena"], answers: ["B", "D", "A"],
      speakers: { W: { name: "Manager", gender: "female" } },
      script: [
        ["W", "Three people are joining us this month. Anita you may remember: she was with us for two years before she moved to Leeds, and she's back in the Bristol office from Monday. Marcus comes to us from university. He's finished his course but has his final exams in June, so he'll be part-time until then. And Lena is joining the front desk team. She'll be the first person most of our clients speak to, so please introduce yourselves."]
      ],
      notes: ["Anita: 'moved to Leeds' tempts C, but she is back in Bristol; 'she was with us for two years' is B.", "Marcus: exams in June means the qualification is not complete: D.", "Lena: 'the first person most of our clients speak to' is A."] },
    { title: "Students compare three field trips", options: { A: "too much walking", B: "poor weather", C: "well organised", D: "not relevant to the course", E: "good accommodation" },
      names: ["Coast trip", "Mountain trip", "City trip"], answers: ["B", "C", "D"],
      speakers: { M: { name: "Jake", gender: "male" }, W: { name: "Mei", gender: "female" } },
      script: [
        ["M", "Which trip did you think was best? I went on all three last year."],
        ["W", "The coast one should have been brilliant. The hostel was fine and the walking wasn't bad. But it rained the whole three days, so we never got onto the beach to do the sampling."],
        ["M", "We had the same. The mountain trip, though, I thought was excellent. Every hour was planned, the equipment was ready when we needed it, and we finished early each day."],
        ["W", "I agree. And the city trip?"],
        ["M", "Comfortable, dry, no complaints about the hotel. I just couldn't see what it had to do with our module. We're studying ecosystems and we spent two days looking at transport."],
        ["W", "Yes, that puzzled me too."]
      ],
      notes: ["Coast: hostel fine (not E as a complaint), walking not bad (not A), rain for three days: B.", "Mountain: 'every hour was planned, equipment ready': C.", "City: comfortable hotel tempts E, but the verdict is 'couldn't see what it had to do with our module': D."] },
    { title: "A radio presenter outlines three volunteer roles", options: { A: "requires a driving licence", B: "takes place at weekends", C: "needs no previous experience", D: "involves working with children", E: "is a short-term position" },
      names: ["Food bank", "River clean-up", "Reading scheme"], answers: ["A", "E", "D"],
      speakers: { M: { name: "Presenter", gender: "male" } },
      script: [
        ["M", "Three local groups are looking for help. The food bank needs people on weekday mornings to collect donations from supermarkets, so you'll need to be able to drive a van; training is given, and you don't need to have done anything like it before. The river clean-up is a one-off: a single Saturday in April, and that's it, though they'd love you to come back next year. And the reading scheme is looking for adults to spend an hour a week in the primary school listening to six- and seven-year-olds read. That one runs all year, during school hours."]
      ],
      notes: ["Food bank: 'you don't need to have done anything like it before' tempts C, but the defining requirement is the van: A. Weekday mornings rules out B.", "River clean-up: 'a single Saturday' tempts B, but the point is it is a one-off: E.", "Reading scheme: 'six- and seven-year-olds' in a primary school is D."] }
  ];

  // ---------- storage ----------
  const KEY = "ielts_skills";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const saveScore = (id, score, total) => { const d = load(); d[id] = d[id] || []; d[id].push({ date: new Date().toISOString(), score, total }); localStorage.setItem(KEY, JSON.stringify(d)); };
  const lastScore = (id) => { const d = load(); const a = d[id] || []; return a[a.length - 1]; };
  const bestScore = (id) => { const d = load(); const a = d[id] || []; return a.reduce((m, x) => x.score > m ? x.score : m, 0); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const DRILLS = [
    { id: "tfng", title: "True / False / Not Given", sub: "and Yes / No / Not Given", items: TFNG_ITEMS.length, blurb: "Twenty statements against short passages. Decide, then see the exact sentence and the trap it was testing." },
    { id: "headings", title: "Matching headings", sub: "main idea vs detail", items: HEAD_ITEMS.length, blurb: "Ten paragraphs with three headings each. One is the main idea, two are the usual distractors. Learn to tell them apart." },
    { id: "lmatch", title: "Listening: matching", sub: "names and comments", items: LMATCH_ITEMS.length, blurb: "Six short recordings. Match each item to a comment, then read the transcript to see where the distractor was." }
  ];

  function methodHtml(rows) { return `<ol class="method">${rows.map(([h, b]) => `<li><b>${esc(h)}</b><div class="muted">${esc(b)}</div></li>`).join("")}</ol>`; }

  // ---------- hub ----------
  route("skills", (app, p) => {
    app.appendChild(topbar({ title: "Question-type clinic", buttons: [homeBtn()] }));
    const wrap = el(`<div class="home skills"><div class="breadcrumb"><a href="#home">Home</a> › Skills</div>
      <h1>Question-type clinic</h1>
      <p class="muted">Short, focused practice on the question types that cost the most marks. Do a drill before a test as a warm-up, or after a result when a type let you down.</p>
      <div class="drilllist"></div></div>`);
    DRILLS.forEach(d => {
      const last = lastScore(d.id), best = bestScore(d.id);
      const c = el(`<div class="t"><b>${esc(d.title)}</b> <span class="muted">${esc(d.sub)}</span><div class="meta">${esc(d.blurb)}</div><div class="meta">${last ? `Last: ${last.score}/${last.total} (${IELTS.fmtDate(last.date)}) · Best: ${best}/${last.total}` : "Not attempted"}</div><button class="btn primary">Start</button></div>`);
      $("button", c).onclick = () => go("skill-" + d.id);
      $(".drilllist", wrap).appendChild(c);
    });
    app.appendChild(wrap);
  });

  // ---------- generic drill runner ----------
  function runDrill(app, cfg) {
    // cfg: id, title, method, items, render(item, idx, answerCb) -> node, check(item, given) -> {correct, explanation html}
    app.appendChild(topbar({ title: cfg.title, buttons: [homeBtn()] }));
    const wrap = el(`<div class="home skills drill"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#skills">Skills</a> › ${esc(cfg.title)}</div>
      <h1>${esc(cfg.title)}</h1>
      <div class="card method-card"><div class="row" style="justify-content:space-between"><b>Method</b><button class="btn small" id="togglem">Hide</button></div><div id="method">${methodHtml(cfg.method)}</div></div>
      <div class="card drill-card"><div class="drill-head"><span id="pos"></span><span id="score"></span></div><div id="stage"></div></div></div>`);
    app.appendChild(wrap);
    $("#togglem", wrap).onclick = () => { const m = $("#method", wrap); const hid = m.classList.toggle("hidden"); $("#togglem", wrap).textContent = hid ? "Show" : "Hide"; };
    if (window.innerWidth < 700 && lastScore(cfg.id)) $("#togglem", wrap).click();
    let items = cfg.shuffle ? shuffle(cfg.items) : cfg.items.slice();
    let idx = 0, score = 0, answered = 0;
    const stage = $("#stage", wrap);
    function paint() {
      if (idx >= items.length) {
        saveScore(cfg.id, score, items.length); if (cfg.onDone) cfg.onDone(score, items.length);
        const pct = Math.round(100 * score / items.length);
        stage.innerHTML = `<div class="done"><div class="big">${score} / ${items.length}</div><p>${pct >= 90 ? "Exam-ready on this type. Keep it warm with one run a week." : pct >= 70 ? "Good. Re-run once more and read every explanation you got wrong twice." : "Read the method again, then repeat the drill. The explanations tell you which trap caught you."}</p>
          <div class="row"><button class="btn primary" id="again">Run again (shuffled)</button><a class="btn" href="#skills">All drills</a><a class="btn" href="#${cfg.back}">${esc(cfg.backLabel)}</a></div></div>`;
        $("#again", stage).onclick = () => { items = shuffle(cfg.items); idx = 0; score = 0; answered = 0; paint(); };
        $("#pos", wrap).textContent = "Finished"; $("#score", wrap).textContent = "";
        return;
      }
      $("#pos", wrap).textContent = `Item ${idx + 1} of ${items.length}`;
      $("#score", wrap).textContent = answered ? `${score} correct so far` : "";
      stage.innerHTML = "";
      const item = items[idx];
      const node = cfg.render(item, idx, (given) => {
        const r = cfg.check(item, given); answered++; if (r.correct) score++;
        $("#score", wrap).textContent = `${score} correct so far`;
        const fb = el(`<div class="feedback ${r.correct ? "ok" : "bad"}"><div class="verdict">${r.correct ? "Correct." : "Not this time."} <span class="muted">Answer: <b>${esc(r.answerText)}</b></span></div>${r.html}<div class="row" style="margin-top:12px"><button class="btn primary" id="next">${idx + 1 < items.length ? "Next" : "See score"}</button></div></div>`);
        $$("button.opt, .opt select", node).forEach(b => b.disabled = true);
        node.appendChild(fb); $("#next", fb).onclick = () => { idx++; paint(); }; fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
      stage.appendChild(node);
    }
    paint();
  }

  route("skill-tfng", (app) => {
    runDrill(app, {
      id: "tfng", title: "True / False / Not Given", method: TFNG_METHOD, items: TFNG_ITEMS, shuffle: false, back: "reading", backLabel: "Reading tests",
      render(item, i, cb) {
        const yn = item.mode === "ynng";
        const opts = yn ? ["YES", "NO", "NOT GIVEN"] : ["TRUE", "FALSE", "NOT GIVEN"];
        const node = el(`<div class="item"><div class="muted small">${yn ? "Do the following statements agree with the views of the writer?" : "Do the following statements agree with the information in the passage?"}</div>
          <div class="extract">${esc(item.text)}</div>
          <div class="stmt">${esc(item.statement)}</div>
          <div class="row opts">${opts.map(o => `<button class="btn opt" data-v="${o}">${o}</button>`).join("")}</div></div>`);
        $$("button.opt", node).forEach(b => b.onclick = () => { b.classList.add("picked"); cb(b.dataset.v); });
        return node;
      },
      check(item, given) {
        const correct = given === item.answer;
        return { correct, answerText: item.answer, html: `<p>${esc(item.why)}</p><p class="trap"><b>Trap:</b> ${esc(item.trap)}</p>` };
      }
    });
  });

  route("skill-headings", (app) => {
    runDrill(app, {
      id: "headings", title: "Matching headings", method: HEAD_METHOD, items: HEAD_ITEMS, shuffle: false, back: "reading", backLabel: "Reading tests",
      render(item, i, cb) {
        const order = shuffle([0, 1, 2]);
        const node = el(`<div class="item"><div class="muted small">Choose the correct heading for the paragraph.</div>
          <div class="extract para">${esc(item.para)}</div>
          <div class="hopts">${order.map((k, j) => `<button class="btn opt" data-v="${k}"><span class="rn">${["i", "ii", "iii"][j]}</span> ${esc(item.options[k])}</button>`).join("")}</div></div>`);
        $$("button.opt", node).forEach(b => b.onclick = () => { b.classList.add("picked"); cb(+b.dataset.v); });
        return node;
      },
      check(item, given) {
        const correct = given === item.answer;
        const wrongs = item.options.map((o, k) => k === item.answer ? null : o).filter(Boolean);
        const wrongHtml = wrongs.map((o, j) => `<li><i>${esc(o)}</i>: ${esc(item.wrong[j])}</li>`).join("");
        return { correct, answerText: item.options[item.answer], html: `<p>${esc(item.why)}</p><div class="trap"><b>Why the others fail</b><ul>${wrongHtml}</ul></div>` };
      }
    });
  });

  route("skill-lmatch", (app) => {
    const Speech = window.Speech;
    let abort = null;
    state.cleanup = () => { if (Speech) Speech.stop(); if (abort) abort.aborted = true; };
    runDrill(app, {
      id: "lmatch", title: "Listening: matching", method: LMATCH_METHOD, items: LMATCH_ITEMS, shuffle: false, back: "listening", backLabel: "Listening tests",
      render(item, i, cb) {
        const letters = Object.keys(item.options);
        const node = el(`<div class="item"><div class="muted small">What does the speaker say about each of the following? Choose the correct letter. ${letters.length > item.names.length ? (letters.length - item.names.length === 1 ? "One option is not used." : "Two options are not used.") : ""}</div>
          <h3 style="margin:6px 0">${esc(item.title)}</h3>
          <div class="lopts">${letters.map(L => `<div><b>${L}</b> ${esc(item.options[L])}</div>`).join("")}</div>
          <div class="row" style="margin:10px 0"><button class="btn primary" id="play">Play recording</button><span class="muted" id="pstat">Read the options first. The recording plays once.</span></div>
          <div class="lmatch">${item.names.map((n, k) => `<div class="opt"><span>${esc(n)}</span><select data-k="${k}"><option value=""></option>${letters.map(L => `<option value="${L}">${L}</option>`).join("")}</select></div>`).join("")}</div>
          <div class="row"><button class="btn" id="check" disabled>Check answers</button></div></div>`);
        const playBtn = $("#play", node), stat = $("#pstat", node);
        playBtn.onclick = async () => {
          playBtn.disabled = true;
          if (!Speech || !("speechSynthesis" in window)) { stat.textContent = "No speech voices in this browser: read the transcript below instead."; node.appendChild(el(`<div class="transcript">${item.script.map(([s, t]) => `<p><b>${esc(item.speakers[s].name)}:</b> ${esc(t)}</p>`).join("")}</div>`)); $("#check", node).disabled = false; return; }
          await Speech.init(); const asg = Speech.assign(item.speakers); abort = { aborted: false };
          stat.textContent = "Playing…";
          for (const [s, t] of item.script) { if (abort.aborted) return; await Speech.speak(t, asg[s]); }
          stat.textContent = "Recording finished. Choose a letter for each name.";
          $("#check", node).disabled = false;
        };
        $$("select", node).forEach(sel => sel.onchange = () => { if ($$("select", node).every(s => s.value)) $("#check", node).disabled = false; });
        $("#check", node).onclick = () => { $("#check", node).disabled = true; cb($$("select", node).map(s => s.value)); };
        return node;
      },
      check(item, given) {
        const hits = given.filter((g, k) => g === item.answers[k]).length;
        const correct = hits === item.answers.length;
        const rows = item.names.map((n, k) => `<li><b>${esc(n)}</b>: ${item.answers[k]} ${given[k] === item.answers[k] ? "✓" : `✗ (you chose ${esc(given[k] || "nothing")})`} <span class="muted">${esc(item.notes[k].replace(/^[^:]+:\s*/, ""))}</span></li>`).join("");
        const tr = item.script.map(([s, t]) => `<p><b>${esc(item.speakers[s].name)}:</b> ${esc(t)}</p>`).join("");
        return { correct, answerText: item.answers.join(", "), html: `<p>${hits} of ${item.answers.length} right.</p><ul class="trap">${rows}</ul><details><summary>Transcript</summary><div class="transcript">${tr}</div></details>` };
      }
    });
  });

  // Card for results pages: show when a type under 70% has a drill.
  function weakTypeCard(byType, mod) {
    const map = { "True / False / Not Given": "tfng", "Yes / No / Not Given": "tfng", "Matching headings": "headings", "Matching features": "lmatch" };
    const label2type = {}; Object.entries((window.Questions && Questions.TYPE_LABEL) || {}).forEach(([k, v]) => label2type[v] = k);
    const weak = Object.entries(byType || {}).filter(([k, v]) => v.total >= 3 && v.correct / v.total < 0.7 && (map[k] || (mod && IELTS.hasMethod && IELTS.hasMethod(mod, label2type[k]))));
    if (!weak.length) return null;
    const card = el(`<div class="card weakcard"><b>Practise what cost you marks</b><div class="muted">${weak.map(([k, v]) => `${esc(k)}: ${v.correct}/${v.total}`).join(" · ")}</div><div class="row" style="margin-top:8px"></div></div>`);
    const row = $(".row", card); const seen = new Set();
    weak.forEach(([k]) => { const t = label2type[k]; if (mod && t && IELTS.hasMethod && IELTS.hasMethod(mod, t) && !seen.has("m" + t)) { seen.add("m" + t); const b = el(`<button class="btn primary">${esc(k)}: method and drill</button>`); b.onclick = () => go("method", { m: mod, t }); row.appendChild(b); } else if (map[k] && !seen.has(map[k])) { seen.add(map[k]); const b = el(`<button class="btn primary">${esc(k)} drill</button>`); b.onclick = () => go("skill-" + map[k]); row.appendChild(b); } });
    return card;
  }

  IELTS.weakTypeCard = weakTypeCard; IELTS.runDrill = runDrill;
  IELTS.SKILL_DRILLS = DRILLS;
})();
