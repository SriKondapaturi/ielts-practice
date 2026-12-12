/* Band 8 model answers for the ten planner prompts (PLAN_PROMPTS in js/structures.js), keyed PLAN:0 to PLAN:9.
   Written to the IELTS Advantage structures: two-sentence introduction, two body paragraphs (topic sentence,
   explanation, example), one- or two-sentence conclusion. 260 to 300 words each. British spelling. */
window.MODEL_ANSWERS = window.MODEL_ANSWERS || {};
Object.assign(window.MODEL_ANSWERS, {
  "PLAN:0": {
    type: "opinion",
    words: 265,
    plan: [
      "Position: disagree. Arts spending is tiny next to services, and it pays society back.",
      "Body 1: culture budgets are a fraction of one per cent of spending; cutting them buys almost nothing. Example: Arts Council England vs the NHS.",
      "Body 2: arts create jobs, tourism and safer communities, which lowers demand on other services. Example: Medellín libraries and music schools.",
      "Conclusion: restate: a minor cost with major returns."
    ],
    paras: [
      { label: "Introduction", text: "It is sometimes argued that public money should go to hospitals, schools and transport rather than to theatres, galleries and musicians. I disagree with this view, because cultural spending is a small fraction of any national budget and it returns more to society than it costs.", note: "Sentence 1 paraphrases the question (public services -> hospitals, schools and transport; the arts -> theatres, galleries and musicians). Sentence 2 gives a clear opinion and names both reasons, which become the two topic sentences.", steal: ["a small fraction of any national budget", "returns more to society than it costs"] },
      { label: "1st supporting paragraph", text: "The first reason is that the sums spent on culture are too small to make any real difference to services. Health and education budgets run into tens of billions, while arts funding rarely reaches one per cent of that figure. Removing it entirely would therefore not build a single new hospital or employ many extra teachers. In the United Kingdom, for example, Arts Council England distributes roughly 450 million pounds a year, whereas the National Health Service costs more than 150 billion. In other words, the entire arts budget would pay for about one day of healthcare.", note: "Topic sentence states idea 1. Sentences 2 and 3 explain why the choice in the question is false. Sentences 4 and 5 give a specific example with plausible figures; a named body and a comparison make it credible.", steal: ["rarely reaches one per cent of that figure", "would therefore not build a single new hospital"] },
      { label: "2nd supporting paragraph", text: "The second reason is that cultural spending generates economic and social returns of its own. Subsidised museums and theatres attract tourists and create jobs, and they give children from poorer areas access to music and drama that their families could never afford. These benefits reduce the pressure on other services, particularly policing and mental health care. Medellín in Colombia illustrates this well: during the 2000s the city built public libraries and music schools in its most deprived districts, and violent crime in those areas fell sharply over the same period.", note: "Topic sentence states idea 2. Sentences 2 and 3 explain the mechanism (jobs, access, less pressure on services). Sentence 4 gives a named city and a concrete outcome.", steal: ["generates economic and social returns of its own", "reduce the pressure on other services"] },
      { label: "Conclusion", text: "In conclusion, I do not believe governments should choose services over the arts, since cultural funding is a minor cost and it brings economic and social gains that services alone cannot deliver.", note: "One sentence that restates the opinion and compresses both reasons. Nothing new is added.", steal: [] }
    ],
    why: {
      TR: "A clear position is given in the introduction, held throughout and restated in the conclusion. Each reason is explained and backed by a specific example, so the position is fully developed rather than merely stated.",
      CC: "The introduction names the two reasons in the order the body paragraphs use. Each paragraph has one central idea, with 'The first reason is', 'therefore', 'for example' and 'illustrates this well' used naturally rather than mechanically.",
      LR: "Precise, topic-specific vocabulary (subsidised, deprived districts, distributes, run into tens of billions) with no memorised phrases. Collocations such as 'reduce the pressure on' and 'a minor cost' are natural.",
      GRA: "A mix of simple and complex sentences: concessive clauses (whereas, while), a colon introducing an example, a relative clause and a conditional (would therefore not build). No errors."
    }
  },

  "PLAN:1": {
    type: "opinion",
    words: 276,
    plan: [
      "Position: agree. Two reasons: physical health, and attention and social skills.",
      "Body 1: screens replace movement; obesity and short-sightedness rising. Example: Taiwan outdoor time rule cut myopia.",
      "Body 2: outdoor play builds concentration and cooperation; apps are designed to hook. Example: a primary school that banned phones and saw behaviour improve.",
      "Conclusion: restate: agree, both reasons."
    ],
    paras: [
      { label: "Introduction", text: "Many people believe that young children now spend far too many hours looking at phones and tablets and far too few playing outside. I completely agree with this view, because excessive screen use is damaging children's physical health and weakening the attention and social skills that outdoor play develops.", note: "Sentence 1 paraphrases the question (screens -> phones and tablets; outdoors -> playing outside). Sentence 2 states the opinion and the two main ideas in order.", steal: ["far too many hours", "weakening the attention and social skills that outdoor play develops"] },
      { label: "1st supporting paragraph", text: "Firstly, time spent on a screen is almost always time spent sitting still indoors. A child who watches videos for four hours a day is not running, climbing or cycling, and childhood obesity has risen steadily in countries where tablets are common. Eyesight suffers as well, because focusing on a small bright screen for long periods is linked to short-sightedness. Taiwan recognised this problem in 2010 and required primary schools to send pupils outside for at least two hours a day. Within a few years the rate of myopia among young children, which had been rising for decades, began to fall.", note: "Topic sentence states idea 1 in plain words. Sentences 2 and 3 explain two physical effects. Sentences 4 and 5 give a real, specific example with a date, a policy and an outcome.", steal: ["is linked to", "which had been rising for decades, began to fall"] },
      { label: "2nd supporting paragraph", text: "Secondly, outdoor play teaches skills that no app can. When children build a den or organise a game of football, they have to negotiate, take turns and concentrate on a task that gives no instant reward. Most games and video platforms, by contrast, are deliberately designed to hold attention with constant novelty, so heavy users find ordinary lessons slow and frustrating. A primary school near Manchester that banned devices and extended its outdoor break time reported that behaviour incidents halved within a single term and that teachers noticed pupils listening for longer.", note: "Topic sentence states idea 2. Sentence 2 explains what outdoor play develops; sentence 3 explains why screens undermine it. Sentence 4 is a plausible invented example with a measurable result.", steal: ["skills that no app can", "deliberately designed to hold attention"] },
      { label: "Conclusion", text: "In conclusion, I agree that children are spending too long on screens and too little time outside, since this harms their bodies and deprives them of the concentration and cooperation that outdoor play builds.", note: "One sentence: restates the opinion and summarises both ideas with new wording (bodies; concentration and cooperation).", steal: [] }
    ],
    why: {
      TR: "The question is answered directly with a strong, consistent position. Both reasons are explained and supported with a specific example, and the conclusion returns to the question wording.",
      CC: "Firstly / Secondly / by contrast / In conclusion give a clear sequence without overuse. Reference words (this problem, this view) tie sentences together, and each paragraph develops one idea.",
      LR: "Natural, precise words: short-sightedness, myopia, deliberately designed, constant novelty, deprives them of. No idioms or memorised phrases.",
      GRA: "Wide range used accurately: relative clauses, a non-defining clause with commas, a past perfect ('had been rising'), 'by contrast' as a parenthetical, and reported results in the past simple."
    }
  },

  "PLAN:2": {
    type: "discussion",
    words: 289,
    plan: [
      "View 1 (disagree): students should only study; grades decide their future, service takes time.",
      "View 2 (agree): service teaches responsibility and skills that exams cannot. Example: Ontario's 40-hour requirement.",
      "Opinion: agree with compulsory service, a few hours a week costs little and gives a lot.",
      "Conclusion: although time is precious, the benefits justify a small requirement."
    ],
    paras: [
      { label: "Introduction", text: "While some people think secondary students should be required to do voluntary work in their communities, others argue that their time is better spent entirely on academic study. Although exam results clearly matter, I believe a modest service requirement is justified because it develops responsibility and practical skills that classrooms cannot teach.", note: "Sentence 1 paraphrases both views (high school -> secondary; unpaid community service -> voluntary work in their communities). Sentence 2 names the view you disagree with briefly, then gives your opinion and the reason.", steal: ["their time is better spent", "a modest service requirement is justified"] },
      { label: "1st supporting paragraph (the view you disagree with)", text: "Those who favour a purely academic focus argue that the final years of school decide a young person's future. University places and scholarships depend on grades, so every hour given to volunteering is an hour taken from revision, and the students who suffer most are those already struggling. In South Korea, for instance, many teenagers study until late at night, and parents there would see compulsory service as an unwelcome distraction from entrance examinations. However, I do not share this view, because a requirement of two or three hours a week is small next to the forty or more that students already spend on lessons and homework.", note: "Topic sentence presents view 1 fairly. Sentence 2 explains the logic. Sentence 3 is a specific example. Sentence 4 states that you disagree and why.", steal: ["Those who favour", "an unwelcome distraction from"] },
      { label: "2nd supporting paragraph (the view you agree with)", text: "Supporters of compulsory service believe it teaches lessons that no examination can. Helping at a food bank or visiting elderly residents forces teenagers to deal with people unlike themselves, keep commitments and solve real problems, and these experiences build the maturity employers and universities say they want. The Canadian province of Ontario has required forty hours of community involvement for a school diploma since 1999, and surveys of graduates there consistently show that many continue volunteering as adults. I agree with this view, because a short requirement produces habits and skills that last well beyond school.", note: "Topic sentence presents view 2. Sentence 2 explains what service develops. Sentence 3 is a real, specific example. Sentence 4 states that you agree and why.", steal: ["forces teenagers to deal with people unlike themselves", "habits and skills that last well beyond school"] },
      { label: "Conclusion", text: "In conclusion, although study time is precious in the final years of school, a small service requirement takes little of it away, and I believe the skills students gain make it well worth including.", note: "One sentence: 'although' + view 1 and your response to it, then why you agree with view 2.", steal: [] }
    ],
    why: {
      TR: "Both views are presented with an explanation and an example, the opinion appears in the introduction and conclusion, and the writer says clearly which view is rejected and why.",
      CC: "The two body paragraphs mirror each other (view, explanation, example, agree or disagree), and the conclusion follows the 'although' pattern so the reader can see both sides weighed.",
      LR: "Topic vocabulary used precisely (scholarships, revision, entrance examinations, food bank, maturity, diploma). 'Those who favour' and 'Supporters of' vary the way each view is introduced.",
      GRA: "Concession (While, Although, However), 'so' and 'because' clauses, a present perfect with 'since 1999', and a comparative structure ('small next to the forty or more'). All accurate."
    }
  },

  "PLAN:3": {
    type: "discussion",
    words: 290,
    plan: [
      "View 1 (disagree): tourism harms: crowds, pollution, locals priced out. Example: Venice.",
      "View 2 (agree): tourism brings income, jobs and funds conservation. Example: Costa Rica eco-tourism.",
      "Opinion: benefits outweigh harm when it is managed; harm is a failure of management, not of tourism.",
      "Conclusion: although damage happens in badly run places, overall gain is larger."
    ],
    paras: [
      { label: "Introduction", text: "Some people argue that foreign visitors bring more problems than gains to the places they travel to, while others believe host nations gain a great deal from them. Although poorly managed tourism can damage a destination, I agree with the second view, because the income and employment it creates generally outweigh the costs.", note: "Sentence 1 paraphrases both views (international tourism -> foreign visitors; countries visited -> host nations). Sentence 2 concedes view 1 briefly and gives the opinion with the reason.", steal: ["bring more problems than gains", "generally outweigh the costs"] },
      { label: "1st supporting paragraph (the view you disagree with)", text: "Critics of tourism point to the strain that millions of visitors place on local communities. Crowds fill historic centres, short-term rentals push up housing costs until residents can no longer afford to live there, and the waste and traffic that visitors generate fall on local taxpayers. Venice is the clearest case: its permanent population has fallen below 50,000 while around 30 million people visit each year, and the city has introduced an entry fee to try to limit numbers. However, I do not share this view, because Venice shows what happens when a destination is not managed, not that tourism itself is harmful.", note: "Topic sentence presents view 1. Sentence 2 explains three concrete harms. Sentence 3 is a specific example with figures. Sentence 4 states the disagreement and the reason.", steal: ["place a strain on", "push up housing costs until"] },
      { label: "2nd supporting paragraph (the view you agree with)", text: "Supporters argue that tourism is one of the few industries that can bring money directly into poorer regions. Visitors pay for hotels, guides, food and transport, which creates jobs for people without formal qualifications, and governments then have a financial reason to protect the landscapes and monuments that attract them. Costa Rica demonstrates this: by building its economy around nature tourism, the country has raised its forest cover from roughly a quarter of its land in the 1980s to more than half today. I agree with this view, because it shows that visitors can fund conservation and development rather than destroy them.", note: "Topic sentence presents view 2. Sentence 2 explains two benefits (jobs, incentive to conserve). Sentence 3 is a real example with approximate figures. Sentence 4 states the agreement and the reason.", steal: ["bring money directly into poorer regions", "have a financial reason to protect"] },
      { label: "Conclusion", text: "In conclusion, although unmanaged tourism can overwhelm a city such as Venice, I believe the employment and conservation funding it provides elsewhere mean that host countries benefit far more than they lose.", note: "One sentence: 'although' + view 1 and your response, then why you agree with view 2.", steal: [] }
    ],
    why: {
      TR: "Both views are developed equally with explanation and example, and the writer's own view is stated in the introduction, at the end of each body paragraph and in the conclusion.",
      CC: "Each paragraph follows the same pattern (claim, explanation, example, response), so the reader always knows where the argument is. 'Critics' and 'Supporters' signal the two sides.",
      LR: "Natural collocations throughout: place a strain on, short-term rentals, formal qualifications, forest cover, fund conservation. No learned phrases or idioms.",
      GRA: "Complex sentences with 'while', 'until' and 'which' clauses, a colon before an example, a comparison with 'from ... to', and accurate present perfect for changes up to now."
    }
  },

  "PLAN:4": {
    type: "advantages",
    words: 282,
    plan: [
      "Advantages: no commuting, so more time and lower costs; wider hiring pool for employers.",
      "Disadvantages: isolation and weaker teamwork; home and work blur, longer hours.",
      "Examples: a software company hiring across the country; a survey of remote staff working extra hours.",
      "Conclusion: summarise two advantages, then two disadvantages."
    ],
    paras: [
      { label: "Introduction", text: "A growing number of employees now do their jobs from their own homes instead of travelling to a workplace. This change gives workers more time and lower costs and lets companies recruit from a far wider area, but it also isolates people from their colleagues and makes it harder to switch off.", note: "Sentence 1 paraphrases the trend (working from home -> do their jobs from their own homes). Sentence 2 outlines two advantages and two disadvantages in the order the body paragraphs use.", steal: ["recruit from a far wider area", "makes it harder to switch off"] },
      { label: "1st supporting paragraph (advantages)", text: "The clearest advantage is that remote staff no longer commute. An hour or more each way is returned to them for family, rest or exercise, and they save the cost of fuel, train fares and lunches bought near the office. A second benefit falls to employers, who can hire the best candidate wherever that person lives. A London software firm, for example, is no longer limited to developers who can afford housing in the capital; it can recruit in Glasgow or Lisbon and fill the post with a stronger applicant.", note: "Topic sentence 1 states advantage 1, sentence 2 explains it. Sentence 3 states advantage 2, sentence 4 explains it with a concrete example.", steal: ["is returned to them for", "is no longer limited to"] },
      { label: "2nd supporting paragraph (disadvantages)", text: "The main drawback is that working alone weakens the informal contact a team depends on. Problems that would be solved in a two-minute conversation become long email threads, and new employees in particular struggle to learn how a company works when they have never met their colleagues. A further problem is that the boundary between work and home disappears. When the laptop is always on the kitchen table, many people answer messages late into the evening. A 2021 survey by the Office for National Statistics found that home workers in the UK did around six hours of unpaid overtime a week, more than office-based staff.", note: "Topic sentence 1 states disadvantage 1, sentence 2 explains it. Sentence 3 states disadvantage 2, sentences 4 to 6 explain it and give an example with a source and a figure.", steal: ["weakens the informal contact a team depends on", "the boundary between work and home disappears"] },
      { label: "Conclusion", text: "In conclusion, working from home frees employees from commuting and lets firms recruit nationally or internationally, but it also leaves staff isolated from their teams and blurs the line between working hours and private life.", note: "One sentence that summarises both advantages, then both disadvantages, in new words.", steal: [] }
    ],
    why: {
      TR: "Two advantages and two disadvantages are each stated, explained and supported, with one example in each body paragraph, which is exactly what the question asks for.",
      CC: "The introduction, topic sentences and conclusion list the same four ideas in the same order, so the essay is easy to follow. 'The clearest advantage', 'A second benefit', 'The main drawback', 'A further problem' mark each idea.",
      LR: "Precise, natural vocabulary: commute, train fares, informal contact, email threads, unpaid overtime, blurs the line. No idioms, no memorised linkers.",
      GRA: "Varied structures used accurately: relative clauses, a semicolon joining related ideas, 'when' time clauses, passive ('is returned to them'), and figures reported in the past simple."
    }
  },

  "PLAN:5": {
    type: "advantages",
    words: 296,
    plan: [
      "Side: advantages outweigh. Say so in intro and conclusion.",
      "Advantages: cleaner air and safer streets; more pleasant centres that attract shoppers. Example: Madrid Central, Pontevedra.",
      "Disadvantages: hard for disabled and elderly people and for deliveries; businesses fear losing drivers. Example: shops near a new pedestrian zone.",
      "Conclusion: both sides, advantages win because the disadvantages can be managed with exemptions."
    ],
    paras: [
      { label: "Introduction", text: "Many city authorities now limit or ban private vehicles from their central districts. This policy brings cleaner air and safer, livelier streets, although it creates difficulties for people with limited mobility and for businesses that rely on deliveries, and in my view the benefits clearly outweigh these drawbacks.", note: "Sentence 1 paraphrases the question (car use is being restricted in the centre -> limit or ban private vehicles from their central districts). Sentence 2 outlines two advantages, two disadvantages, and because the question asks, says which side wins.", steal: ["limit or ban private vehicles", "the benefits clearly outweigh these drawbacks"] },
      { label: "1st supporting paragraph (advantages)", text: "The first advantage is a healthier environment. Traffic is the main source of nitrogen dioxide in most city centres, and removing it lowers pollution and cuts the number of pedestrians hit by cars. The second advantage is that a centre without traffic becomes a place people want to spend time in. Streets once used for parking can hold cafés, markets and trees, and footfall rises rather than falls. The Spanish city of Pontevedra removed cars from its centre in 1999. Pollution there fell by around two thirds, no pedestrian has died in a traffic collision since 2011, and the population of the centre, which had been declining, has grown.", note: "Topic sentence 1 states advantage 1, sentence 2 explains it. Sentence 3 states advantage 2, sentences 4 to 6 explain it and give a specific example with three outcomes.", steal: ["becomes a place people want to spend time in", "footfall rises rather than falls"] },
      { label: "2nd supporting paragraph (disadvantages)", text: "The main disadvantage is that not everyone can walk or cycle. Elderly and disabled residents may depend on being driven to the door of a shop or clinic, and a blanket ban can shut them out of the centre altogether. A further problem is the effect on businesses. Restaurants and shops need daily deliveries, and owners fear that suburban customers who drive in will go to out-of-town retail parks instead. When Madrid introduced its low-emission zone in 2018, several traders' associations campaigned against it for this reason, and the scheme was briefly suspended after a change of mayor.", note: "Topic sentence 1 states disadvantage 1, sentence 2 explains it. Sentence 3 states disadvantage 2, sentences 4 and 5 explain it and give a real example.", steal: ["a blanket ban", "shut them out of the centre altogether"] },
      { label: "Conclusion", text: "In conclusion, restricting cars makes city centres cleaner, safer and more attractive, while causing real inconvenience for less mobile residents and for traders. Since these problems can be handled with permits and delivery hours, I believe the advantages outweigh the disadvantages.", note: "Two sentences: both advantages and both disadvantages, then the judgement the question asked for, with a brief reason.", steal: [] }
    ],
    why: {
      TR: "The question asks which side outweighs, and the answer is given in the introduction and conclusion. Two advantages and two disadvantages are explained, with a specific example in each body paragraph.",
      CC: "Ideas appear in the same order in the introduction, body and conclusion. 'The first advantage', 'The second advantage', 'The main disadvantage', 'A further problem' signpost without sounding mechanical.",
      LR: "Topic-specific and precise: nitrogen dioxide, footfall, low-emission zone, traders' associations, limited mobility, retail parks. Collocations are natural.",
      GRA: "Accurate use of present perfect with 'since 2011', a non-defining relative clause ('which had been declining'), a three-part list of results, 'when' clauses and a concessive 'while'. Sentence lengths vary."
    }
  },

  "PLAN:6": {
    type: "problem-solution",
    words: 288,
    plan: [
      "Problems: loneliness and poor health, especially for older people; more homes needed, so housing costs and energy use rise.",
      "Solutions: community programmes and regular contact schemes; build smaller flats and shared housing.",
      "Examples: UK Minister for Loneliness and GP social prescribing; Danish co-housing.",
      "Conclusion: summarise problems, then solutions."
    ],
    paras: [
      { label: "Introduction", text: "In much of the world, a growing share of adults now live in single-person households. This trend leads to isolation that damages health, particularly among the elderly, and to a shortage of affordable housing, but both problems can be reduced through community contact schemes and smaller, shared homes.", note: "Sentence 1 paraphrases the question (living alone -> single-person households). Sentence 2 states two problems and two solutions in the order the body paragraphs follow.", steal: ["a growing share of adults", "single-person households"] },
      { label: "1st supporting paragraph (problems)", text: "The first problem is loneliness. People who live alone, especially after retirement or the death of a partner, can go for days without a conversation, and doctors now link long-term isolation to depression, heart disease and earlier death. The second problem is pressure on housing. Every person who lives alone needs a kitchen, a bathroom and heating that would otherwise be shared, so the same population requires far more homes and far more energy. In the United Kingdom, for instance, around eight million people now live alone, and the government considered the health effects serious enough to appoint a minister for loneliness in 2018.", note: "Topic sentence 1 states problem 1, sentence 2 explains it. Topic sentence 3 states problem 2, sentence 4 explains it. Sentence 5 is an example that supports the paragraph.", steal: ["can go for days without a conversation", "pressure on housing"] },
      { label: "2nd supporting paragraph (solutions)", text: "The first solution is for local authorities and health services to organise regular contact for people at risk. Family doctors in parts of England already refer isolated patients to walking groups, gardening clubs and volunteer befriending schemes instead of prescribing medication, and early results show fewer repeat appointments. The second solution is to change what is built. Planners could approve more small, well-designed flats and shared developments with private bedrooms and communal kitchens and gardens. Denmark has built co-housing communities of this kind since the 1970s, and residents there report both lower living costs and far more daily contact with neighbours than people in ordinary blocks.", note: "Topic sentence 1 gives solution 1, which answers problem 1; sentence 2 explains it with an example. Topic sentence 3 gives solution 2, which answers problem 2; sentences 4 and 5 explain it and give a specific example.", steal: ["refer isolated patients to", "communal kitchens and gardens"] },
      { label: "Conclusion", text: "In conclusion, the rise in people living alone brings isolation and a strain on housing, but organised social contact and a shift towards smaller and shared homes would ease both.", note: "One sentence: both problems, then both solutions, in new words.", steal: [] }
    ],
    why: {
      TR: "Two problems and two solutions are stated, and each solution directly answers one of the problems. Each body paragraph has a specific example, and the introduction and conclusion match.",
      CC: "Problems and solutions are presented in the same order with clear signposts (The first problem, The second problem, The first solution, The second solution). Paragraphs are balanced and ideas progress logically.",
      LR: "Precise, natural vocabulary: single-person households, befriending schemes, prescribing medication, communal, co-housing, strain on housing. Nothing memorised or forced.",
      GRA: "A mix of simple and complex sentences: 'instead of' + -ing, present perfect with 'since the 1970s', a 'so' result clause, and a parenthetical 'especially after...' phrase. No errors."
    }
  },

  "PLAN:7": {
    type: "problem-solution",
    words: 298,
    plan: [
      "Causes: universities produce more graduates in some subjects than the job market needs; degrees are theoretical, employers want experience.",
      "Solutions: publish employment data per course and advise students; make work placements part of degrees.",
      "Examples: law and media graduates in India / UK; German dual study and UK sandwich degrees.",
      "Conclusion: summarise causes, then solutions."
    ],
    paras: [
      { label: "Introduction", text: "Many people who finish a degree end up working in an area unrelated to the subject they chose. The causes are that some courses produce far more graduates than the job market can absorb and that degrees teach theory without the experience employers want, but honest careers advice and work placements would help.", note: "Sentence 1 paraphrases the question (cannot find work in the field they studied -> working in an area unrelated to the subject they chose). Sentence 2 states two causes and two solutions.", steal: ["than the job market can absorb", "theory without the experience employers want"] },
      { label: "1st supporting paragraph (problems)", text: "The first cause is a mismatch between what students study and what the economy needs. Popular subjects such as law, psychology and media attract thousands of applicants every year, yet posts in those professions grow slowly, so most graduates must look elsewhere. The second cause is that many courses prepare students poorly for work. Three years of lectures and essays rarely include the software, teamwork and client contact a first job requires, so employers prefer candidates with experience. In India, for example, surveys have found that fewer than half of engineering graduates are considered employable in engineering roles because their courses are so theoretical.", note: "Topic sentence 1 states cause 1, sentence 2 explains it. Topic sentence 3 states cause 2, sentence 4 explains it. Sentence 5 is a specific example with a figure.", steal: ["a mismatch between what students study and what the economy needs", "prepare students poorly for work"] },
      { label: "2nd supporting paragraph (solutions)", text: "The first solution is to give applicants honest information before they choose. Governments could require every university to publish the proportion of each course's graduates who work in that field after two years, and careers advisers should use these figures when students decide what to apply for. The second solution is to build work experience into the degree. Universities could make a six-month placement with a local employer a condition of graduating. German universities have offered dual study programmes of this kind for decades, in which students alternate between the lecture hall and a company, and most are offered a job by that company before they finish.", note: "Topic sentence 1 gives solution 1, matching cause 1; sentence 2 explains it. Topic sentence 3 gives solution 2, matching cause 2; sentences 4 and 5 explain it and give a specific example.", steal: ["honest information before they choose", "alternate between the lecture hall and a company"] },
      { label: "Conclusion", text: "In conclusion, graduates struggle to work in their field because too many study subjects with few openings and because courses lack practical content, but published employment data and compulsory placements would address both causes.", note: "One sentence: both causes, then both solutions, in different words from the introduction.", steal: [] }
    ],
    why: {
      TR: "The question asks for causes and solutions, and both are given, with each solution clearly tied to one cause. Each body paragraph includes a specific, plausible example.",
      CC: "The same two-then-two order runs through the introduction, body and conclusion. Signposts (The first cause, The second cause, The first solution, The second solution) and reference words ('these figures', 'of this kind') keep it cohesive.",
      LR: "Precise vocabulary for the topic: absorb, mismatch, employable, placement, dual study programmes, openings. Natural collocations with no idioms.",
      GRA: "Complex structures used accurately: 'yet' and 'so' clauses, 'in which' relative clause, modal 'could' and 'should' for recommendations, and a passive ('are considered employable')."
    }
  },

  "PLAN:8": {
    type: "two-part",
    words: 296,
    plan: [
      "Q1 why: crafts pay badly and take years to learn, while young people see better-paid work in cities and offices.",
      "Q2: negative, because skills and knowledge disappear and rural communities lose their livelihoods.",
      "Examples: Japanese craft workers ageing; handloom weavers in India.",
      "Conclusion: summarise both answers."
    ],
    paras: [
      { label: "Introduction", text: "In many countries, young people are turning away from traditional trades such as weaving, pottery and carpentry. This is mainly because these trades pay little and take years to master while modern careers reward people faster, and I see it as negative because the knowledge is lost once the last practitioners retire.", note: "Sentence 1 paraphrases the question (traditional crafts and skills -> traditional trades, with examples). Sentence 2 answers question 1 directly, then question 2 directly.", steal: ["take years to master", "once the last practitioners retire"] },
      { label: "1st supporting paragraph (1st question)", text: "The main reason is economic. A traditional craft requires a long, low-paid apprenticeship, and even a skilled worker then competes with factory goods that cost a fraction of the price. At the same time, young people can see that a job in software, nursing or logistics offers a stable salary and the chance to live in a city. Faced with that choice, most families steer their children towards the office rather than the workshop. In Japan, for example, the average age of registered craft workers is now over sixty, and their number has fallen by about two thirds since the 1980s because so few young people take up apprenticeships.", note: "Topic sentence answers question 1. Sentences 2 and 3 explain the two pressures (low reward, better alternatives); sentence 4 explains the result. Sentence 5 is a specific example with figures.", steal: ["a fraction of the price", "towards the office rather than the workshop"] },
      { label: "2nd supporting paragraph (2nd question)", text: "I consider this a negative development, because a craft cannot be recovered once the chain of teaching is broken. Techniques for dyeing cloth, carving wood or building boats are rarely written down; they live in the hands of people who learned by watching, and when those people die the skill dies with them. Communities also lose an income independent of any factory, since craft goods sell directly to visitors and collectors. Handloom villages in India illustrate this: where weaving has been abandoned, former weavers have become low-paid migrant labourers, whereas villages that kept the skill now sell to designers and tourists at prices that support families.", note: "Topic sentence answers question 2 with a reason. Sentences 2 and 3 explain two consequences (lost knowledge, lost income). Sentence 4 is a specific example contrasting two outcomes.", steal: ["once the chain of teaching is broken", "the skill dies with them"] },
      { label: "Conclusion", text: "In conclusion, young people are abandoning traditional crafts because these pay poorly compared with modern careers, and this is harmful because irreplaceable skills and local income disappear with them.", note: "One sentence: summarises the answer to question 1, then the answer to question 2.", steal: [] }
    ],
    why: {
      TR: "Both questions are answered directly in the introduction and developed in separate paragraphs, with a clear position on whether the trend is positive or negative. Each answer has an explanation and a specific example.",
      CC: "Paragraph 1 deals only with reasons and paragraph 2 only with effects, in the order the introduction set. Linking is natural ('At the same time', 'Faced with that choice', 'illustrate this').",
      LR: "Precise and varied: apprenticeship, practitioners, logistics, registered craft workers, migrant labourers, irreplaceable. Nothing memorised.",
      GRA: "Semicolons, a 'whereas' contrast, a 'since' reason clause, present perfect for changes to now, and participle phrases ('Faced with that choice'). Accurate throughout."
    }
  },

  "PLAN:9": {
    type: "two-part",
    words: 299,
    plan: [
      "Q1 reasons: advertising and social media create wants; cheap credit and one-click shopping remove the barriers to buying.",
      "Q2 effects: household debt and stress; waste and environmental damage; people judged by possessions.",
      "Examples: buy-now-pay-later use in the UK; UK clothing waste figures.",
      "Conclusion: summarise reasons, then effects."
    ],
    paras: [
      { label: "Introduction", text: "In most developed economies, consumers now purchase far more than they actually require. The main reasons are that advertising and social media constantly create new wants and that credit and online shopping make buying almost effortless, and the effects are rising household debt and a serious waste problem.", note: "Sentence 1 paraphrases the question (buying more goods than they need -> purchase far more than they actually require). Sentence 2 answers question 1 (two reasons) and question 2 (two effects) directly.", steal: ["constantly create new wants", "make buying almost effortless"] },
      { label: "1st supporting paragraph (1st question)", text: "The first reason is that people are surrounded by messages telling them what to want. Advertising has always done this, but social media has made it far more personal, because users now see friends and influencers showing off new clothes, phones and furniture every day. The second reason is that the barriers to buying have almost disappeared. A purchase that once meant a trip to town and cash in hand now takes a single tap, and buy-now-pay-later services spread the cost over months so that the price barely registers. In the United Kingdom, for instance, around a fifth of adults used such services in 2024, mostly people in their twenties and thirties buying items they could not otherwise have afforded.", note: "Topic sentence 1 gives reason 1, sentence 2 explains it. Topic sentence 3 gives reason 2, sentence 4 explains it. Sentence 5 is a specific example with a figure.", steal: ["the barriers to buying have almost disappeared", "the price barely registers"] },
      { label: "2nd supporting paragraph (2nd question)", text: "The first effect is financial pressure on households. Spending that outruns income leads to debt, and the stress of repayments contributes to anxiety and family arguments. The second effect is waste on a scale the environment cannot absorb. Goods bought on impulse are used briefly and thrown away, so landfill grows and the energy and raw materials used to make them are lost. The clothing industry shows this clearly: in the UK alone, an estimated 300,000 tonnes of clothing is discarded every year, much of it barely worn, while shoppers buy more garments than any previous generation.", note: "Topic sentence 1 gives effect 1, sentence 2 explains it. Topic sentence 3 gives effect 2, sentence 4 explains it. Sentence 5 is a specific example with a figure.", steal: ["spending that outruns income", "on a scale the environment cannot absorb"] },
      { label: "Conclusion", text: "In conclusion, people buy more than they need because advertising fuels desire and credit removes the obstacles, and the result is a society carrying more debt and producing more waste than it can manage.", note: "One sentence: summarises the reasons, then the effects.", steal: [] }
    ],
    why: {
      TR: "Both questions are answered directly in the introduction and each is developed in its own paragraph with two ideas, explanations and a specific example. The conclusion covers both answers.",
      CC: "Reasons and effects are kept apart, each introduced with a clear signpost (The first reason, The second reason, The first effect, The second effect). Reference words ('such services', 'this', 'those goods') link sentences.",
      LR: "Precise vocabulary: influencers, buy-now-pay-later, barely registers, outruns, landfill, discarded, garments. Collocations are natural and there are no idioms.",
      GRA: "Accurate complex sentences: 'so that' result clauses, 'while' contrast, a colon introducing evidence, passive forms ('are discarded'), and a participle phrase ('buying items they could not otherwise have afforded'). Punctuation is controlled."
    }
  }
});
