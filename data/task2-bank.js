/* Task 2 question bank: 30 original questions in current Cambridge IELTS Academic style (books 13 to 20).
   Six of each type: opinion (incl. positive/negative development), discussion, advantages, problem-solution, two-part.
   None repeats a question in data/writing.js (tests W1 to W8, drills) or IELTS.PLAN_PROMPTS in js/structures.js. */
window.TASK2_BANK = [
  /* ---------- OPINION (agree/disagree, positive/negative) ---------- */
  {
    id: "T2B1", topic: "Education and language", type: "opinion", difficulty: "standard",
    prompt: "Some people believe that children should begin learning a foreign language at primary school rather than at secondary school.\n\nTo what extent do you agree or disagree?",
    ideas: [
      "For: young children pick up pronunciation and grammar naturally and without fear of mistakes; early exposure builds confidence and cultural openness; bilingual pupils show better memory and attention; countries such as the Netherlands and Sweden start early and reach very high fluency.",
      "Against: primary timetables are already full and literacy in the first language should come first; many primary teachers are not trained language specialists, so lessons are shallow; motivation and study skills at 12 or 13 allow faster progress; without continuity the early years are forgotten.",
      "A band 8 answer takes one clear position (for example 'strongly agree, provided teachers are trained'), gives two developed reasons, and uses a specific example such as an immersion programme or a named education system."
    ]
  },
  {
    id: "T2B2", topic: "Money and technology", type: "opinion", difficulty: "standard",
    prompt: "In many countries, people increasingly pay for goods and services with cards or mobile phones rather than with cash, and some shops no longer accept cash at all.\n\nIs this a positive or negative development?",
    ideas: [
      "Positive: faster and more convenient payments; less theft and fewer robberies of shops; every transaction is recorded, which reduces tax evasion and makes budgeting easier; cheaper for businesses than handling and banking cash (Sweden, China).",
      "Negative: excludes elderly people, the poor and those without bank accounts; loss of privacy as banks and companies track every purchase; dependence on networks and power (payments fail in outages); people spend more when money is invisible.",
      "A band 8 answer gives a clear overall judgement (for example 'largely positive, but only if cash remains an option') and sustains it, rather than listing both sides equally and leaving the reader to decide."
    ]
  },
  {
    id: "T2B3", topic: "Ageing population", type: "opinion", difficulty: "harder",
    prompt: "In some countries, the average age of the population is rising, and older people now make up a much larger proportion of society than in the past.\n\nIs this a positive or negative development?",
    ideas: [
      "Positive: longer lives reflect better healthcare and living standards; older people contribute experience, volunteering and childcare for grandchildren; the 'silver economy' creates demand for new services; a slower-growing population reduces pressure on housing and the environment.",
      "Negative: fewer workers support more pensioners, so taxes rise or pensions fall; health and care systems are stretched; labour shortages in key sectors; younger generations may feel their interests are ignored politically (Japan and Italy as examples).",
      "A band 8 answer avoids 'both positive and negative' as a non-answer; it decides, for example 'a sign of success that becomes negative only if governments fail to adapt', and shows adaptation measures such as later retirement and immigration."
    ]
  },
  {
    id: "T2B4", topic: "Science and government spending", type: "opinion", difficulty: "standard",
    prompt: "Some people believe that space exploration is a waste of money and that governments should spend these funds on solving problems here on Earth.\n\nTo what extent do you agree or disagree?",
    ideas: [
      "Agree: billions spent on rockets could fund hospitals, schools and clean water; benefits of space travel are distant and uncertain; private companies can fund exploration if it is profitable; climate change and poverty are urgent now.",
      "Disagree: space research produces technology used daily (satellite navigation, weather forecasting, water filters, medical imaging); satellites monitor climate change and crops; inspires young people into science; the cost is a tiny share of national budgets compared with defence.",
      "A band 8 answer often partially disagrees: agree that human missions to Mars are hard to justify, but satellite and research programmes pay for themselves. The position must appear in the introduction and conclusion and be supported with specific technologies."
    ]
  },
  {
    id: "T2B5", topic: "Art and creativity", type: "opinion", difficulty: "standard",
    prompt: "An increasing number of people are learning to paint, play a musical instrument or write through online videos and apps rather than from a teacher.\n\nIs this a positive or negative development?",
    ideas: [
      "Positive: free or cheap access for people who could never afford lessons; learn at any time and at your own pace; huge choice of styles and teachers worldwide; adults who were put off at school return to the arts.",
      "Negative: no personal feedback, so bad habits in posture, technique or grammar go uncorrected; most learners give up without the discipline of a weekly lesson; videos teach copying rather than creativity; local music and art teachers lose work.",
      "A band 8 answer could argue 'positive for beginners and hobbyists, inadequate for anyone serious', giving a concrete example such as a guitarist who learns chords from videos but needs a teacher to progress."
    ]
  },
  {
    id: "T2B6", topic: "Gender equality and work", type: "opinion", difficulty: "harder",
    prompt: "Some people think that men and women are naturally suited to different kinds of work, and that this explains why some professions are dominated by one gender.\n\nTo what extent do you agree or disagree?",
    ideas: [
      "Disagree: professions change when barriers fall (medicine and law went from almost all male to majority female in many countries within two generations); girls outperform boys in science at school where it is encouraged; differences within each gender are larger than between them; stereotypes, hiring bias and lack of role models explain the gaps.",
      "Partial agreement: on average, women and men express different preferences, for example more women choosing caring roles even in equal societies such as Norway; physical strength matters in a few jobs; but preference is shaped by upbringing and cannot justify unequal pay or exclusion.",
      "A band 8 answer handles the two claims in the question separately: whether natural differences exist, and whether they explain the imbalance. The strongest essays disagree with the second even if they accept a little of the first, and use a historical example of a profession that changed."
    ]
  },

  /* ---------- DISCUSSION (both views + opinion) ---------- */
  {
    id: "T2B7", topic: "Sport and government spending", type: "discussion", difficulty: "standard",
    prompt: "Some people think that governments should fund elite athletes so that their country can succeed in international competitions. Others believe this money should be spent on sport for the general population.\n\nDiscuss both these views and give your own opinion.",
    ideas: [
      "Elite funding: medals bring national pride and unity; successful athletes inspire children to take up sport; international profile attracts tourism and investment; without state support only wealthy athletes could train full-time (UK lottery funding after 1996).",
      "Grassroots funding: public health benefits of millions exercising far outweigh a few medals; local pools, pitches and coaches are what families actually use; obesity and inactivity cost health systems billions; elite sport can be funded by sponsors and broadcasting.",
      "A band 8 answer states the opinion in the introduction (for example 'the bulk should go to community sport, with modest elite support'), develops each view with an example, and explains why one view is weaker rather than simply describing it."
    ]
  },
  {
    id: "T2B8", topic: "Happiness and money", type: "discussion", difficulty: "standard",
    prompt: "Some people believe that having a high income is the key to a happy life. Others think that happiness depends mainly on things that money cannot buy.\n\nDiscuss both these views and give your own opinion.",
    ideas: [
      "Income matters: money removes the daily stress of bills, debt and insecure housing; buys healthcare, education and free time; studies show well-being rises with income up to a comfortable level; poverty is strongly linked to anxiety and poor health.",
      "Other things matter more: beyond a certain income, extra money adds little (lottery winners return to earlier happiness levels); close relationships, purposeful work, health and community predict life satisfaction better; chasing income costs time with family and friends.",
      "A band 8 answer avoids a vague 'both are important' and offers a precise position such as 'money is necessary up to a threshold, after which relationships and purpose decide', supported by one study or a named country ranking (Nordic happiness surveys)."
    ]
  },
  {
    id: "T2B9", topic: "Animals", type: "discussion", difficulty: "standard",
    prompt: "Some people think that keeping animals in zoos is cruel and that zoos should be closed. Others believe that zoos play an important role in protecting endangered species and educating the public.\n\nDiscuss both these views and give your own opinion.",
    ideas: [
      "Close zoos: enclosures are tiny compared with natural ranges; animals show stress behaviours such as pacing; most zoo species are not endangered and few are ever released; documentaries and virtual reality educate without captivity.",
      "Keep zoos: breeding programmes saved species such as the Arabian oryx and California condor; zoos fund conservation in the wild; seeing a real animal builds public support for protecting habitats; modern zoos are regulated and research-based.",
      "A band 8 answer distinguishes between kinds of zoo (roadside attractions versus accredited conservation centres) and gives a clear opinion, for example 'reform rather than close', with one concrete species example."
    ]
  },
  {
    id: "T2B10", topic: "Cities and housing", type: "discussion", difficulty: "harder",
    prompt: "Some people believe that the best way to house a growing urban population is to build high-rise apartment blocks. Others think that cities should expand outwards with low-rise housing and gardens.\n\nDiscuss both these views and give your own opinion.",
    ideas: [
      "High-rise: uses scarce land efficiently; residents live near work and public transport, cutting commuting and emissions; protects farmland and green belts; cheaper per unit to supply water, power and services (Singapore's public housing).",
      "Low-rise expansion: families prefer gardens and space; tall blocks can become isolated and poorly maintained (post-war estates in Europe); lower density suits children and the elderly; building outwards is quicker and cheaper per project.",
      "A band 8 answer notes the hidden costs of sprawl (car dependence, loss of countryside, long commutes) and typically favours well-designed medium or high density near transport, while conceding that quality of design matters more than height alone."
    ]
  },
  {
    id: "T2B11", topic: "History and education", type: "discussion", difficulty: "standard",
    prompt: "Some people think that studying history is of little value to young people, who should concentrate on subjects that prepare them for the future. Others believe that history is essential for understanding the present.\n\nDiscuss both these views and give your own opinion.",
    ideas: [
      "Little value: employers want coding, mathematics, languages and communication; school time is limited; history syllabuses often focus on memorising dates and kings; the future will not resemble the past because of technology.",
      "Essential: current conflicts, borders and inequalities cannot be understood without their origins; history teaches evaluation of sources and recognition of propaganda, skills needed in the age of online misinformation; societies that forget past mistakes repeat them; national and personal identity.",
      "A band 8 answer separates the content of history from its skills, argues that the skills are precisely what the future needs, and gives a concrete example such as understanding a present-day crisis through its historical causes."
    ]
  },
  {
    id: "T2B12", topic: "Energy and environment", type: "discussion", difficulty: "harder",
    prompt: "Some people believe that nuclear power is the best way to meet growing demand for energy without damaging the environment. Others think that renewable sources such as wind and solar are a safer and better option.\n\nDiscuss both these views and give your own opinion.",
    ideas: [
      "Nuclear: produces large amounts of electricity continuously regardless of weather; very low carbon emissions per unit; small land footprint; France generates about 70% of its electricity from nuclear with low emissions; modern reactor designs are safer.",
      "Renewables: no risk of accidents like Chernobyl or Fukushima and no radioactive waste lasting thousands of years; costs of solar and wind have fallen sharply and plants are built in months, not decades; can be installed locally and at household scale; storage technology is improving.",
      "A band 8 answer shows awareness of the real trade-off (intermittency versus waste and cost) and gives a reasoned opinion, for example 'renewables as the core, with nuclear as backup where storage is insufficient', rather than treating one option as perfect."
    ]
  },

  /* ---------- ADVANTAGES AND DISADVANTAGES ---------- */
  {
    id: "T2B13", topic: "Food and diet", type: "advantages", difficulty: "standard",
    prompt: "In many countries, a growing number of people are choosing to eat little or no meat, and supermarkets and restaurants are responding with a wide range of meat-free products.\n\nDo the advantages of this trend outweigh the disadvantages?",
    ideas: [
      "Advantages: lower risk of heart disease and some cancers; livestock farming produces around 15% of global greenhouse gases and uses vast land and water; fewer animals suffer in intensive farms; food companies innovate and prices of alternatives fall.",
      "Disadvantages: risk of deficiencies (iron, B12, protein) if diets are poorly planned; many processed meat substitutes are high in salt and additives; farmers and rural communities dependent on livestock lose income; cultural and family meals change.",
      "A band 8 answer clearly states which side wins and why (usually advantages, because the health and climate gains affect everyone, while the drawbacks can be managed), and uses specific nutrients, figures or a named company or country."
    ]
  },
  {
    id: "T2B14", topic: "Family and children", type: "advantages", difficulty: "standard",
    prompt: "In some families, grandparents live in the same home as their grandchildren and play a large part in bringing them up.\n\nWhat are the advantages and disadvantages of this arrangement?",
    ideas: [
      "Advantages: free, loving and trusted childcare lets both parents work; children absorb family history, language and values; grandparents stay active and less lonely; shared costs of housing and food; three generations support each other in illness.",
      "Disadvantages: conflict between generations over discipline, diet and screen time; parents may feel their authority is undermined; lack of privacy and space; caring for small children exhausts elderly people; children may be raised with outdated attitudes.",
      "A band 8 answer gives two advantages and two disadvantages, each explained and one illustrated with a concrete example (for example a dual-income family in India or Italy), and the conclusion summarises both sides without needing to say which outweighs, since the question does not ask."
    ]
  },
  {
    id: "T2B15", topic: "Work", type: "advantages", difficulty: "harder",
    prompt: "Some companies now allow their employees to work four days a week instead of five for the same salary, on condition that they complete the same amount of work.\n\nDo the advantages of this arrangement outweigh the disadvantages?",
    ideas: [
      "Advantages: trials in the UK, Iceland and New Zealand found output unchanged or higher with lower stress and sick leave; staff retention improves and recruitment is easier; an extra day for family, study or exercise; fewer commutes cut emissions and office costs.",
      "Disadvantages: intense, compressed days increase pressure and errors; unsuitable for hospitals, shops, schools and factories that must be staffed every day, creating a divide between office workers and others; customers expect five-day service; some firms quietly expect unpaid overtime.",
      "A band 8 answer weighs rather than lists: for example, advantages outweigh in knowledge industries where output can be measured, but the model cannot be applied universally. One trial result as evidence lifts the Task Response score."
    ]
  },
  {
    id: "T2B16", topic: "Globalisation", type: "advantages", difficulty: "harder",
    prompt: "Today, many large companies have factories and offices in several countries and sell the same products all over the world.\n\nDo the advantages of this development outweigh the disadvantages?",
    ideas: [
      "Advantages: jobs, training and investment in developing countries; cheaper goods for consumers through economies of scale; spread of technology and management skills; consistent quality and safety standards; international careers.",
      "Disadvantages: local businesses cannot compete and close; profits leave the host country and taxes are paid wherever rates are lowest; pressure on wages and working conditions in a race to the bottom; cultural uniformity (the same brands in every high street); environmental damage in weakly regulated countries.",
      "A band 8 answer takes a view (for example 'advantages outweigh for consumers and workers overall, but only with regulation of tax and labour standards') and supports it with a concrete case such as electronics manufacturing in Vietnam or a fast-food chain's global presence."
    ]
  },
  {
    id: "T2B17", topic: "Transport and environment", type: "advantages", difficulty: "harder",
    prompt: "Some governments are considering making air travel more expensive through higher taxes, in order to reduce the number of flights people take.\n\nDo the advantages of this policy outweigh the disadvantages?",
    ideas: [
      "Advantages: aviation emissions are growing faster than any other transport sector and are currently under-taxed (no fuel duty on international flights); higher prices shift short trips to rail; revenue can fund cleaner transport; frequent flyers, a wealthy minority, pay most.",
      "Disadvantages: hurts families visiting relatives abroad and workers in tourism-dependent economies such as island states; wealthy travellers are unaffected while ordinary people are priced out; businesses and students need international travel; airlines may simply move hubs to untaxed countries.",
      "A band 8 answer addresses fairness directly, for example proposing a frequent-flyer levy rather than a flat tax, and concludes that the advantages outweigh only if the policy is designed to protect low-income travellers and is coordinated between countries."
    ]
  },
  {
    id: "T2B18", topic: "Crime and law", type: "advantages", difficulty: "harder",
    prompt: "In some countries, police officers wear small cameras on their uniforms that record everything they see and hear while on duty.\n\nDo the advantages of this outweigh the disadvantages?",
    ideas: [
      "Advantages: officers and the public both behave better when recorded (complaints against police fell sharply in early US trials); objective evidence in court speeds up cases and protects innocent suspects; protects honest officers from false accusations; builds public trust.",
      "Disadvantages: privacy of victims, witnesses and people filmed inside their homes; officers may switch cameras off at key moments, so trust depends on strict rules; cost of equipment and storing millions of hours of footage; recordings can be selectively released or edited.",
      "A band 8 answer concludes clearly (usually advantages outweigh, provided there are rules on when cameras must be on and who can see footage) and uses one specific example such as a court case or a published trial result."
    ]
  },

  /* ---------- PROBLEM AND SOLUTION / CAUSE AND SOLUTION ---------- */
  {
    id: "T2B19", topic: "Health", type: "problem-solution", difficulty: "harder",
    prompt: "In many countries, people are sleeping fewer hours each night than previous generations did.\n\nWhy is this happening?\n\nWhat could be done to help people sleep more?",
    ideas: [
      "Causes: phones and streaming in bed (blue light and endless content); long working hours, commuting and shift work; 24-hour culture with late shopping and entertainment; stress and anxiety; caffeine and energy drinks; noisy, hot, brightly lit cities.",
      "Solutions: employers limit late-evening emails and offer flexible starts; schools start later for teenagers (trials in the US improved grades and attendance); public health campaigns treating sleep like diet and exercise; phone 'night modes' and screen-free bedrooms; doctors screening for sleep problems.",
      "A band 8 answer links each solution to a cause it answers, gives one concrete scheme or study, and avoids a shopping list: two well-developed causes and two matching solutions score higher than six brief ones."
    ]
  },
  {
    id: "T2B20", topic: "Media", type: "problem-solution", difficulty: "standard",
    prompt: "A growing number of people get their news from social media, where false or misleading stories can spread very quickly.\n\nWhat problems does this cause?\n\nWhat measures could be taken to deal with these problems?",
    ideas: [
      "Problems: people make health decisions based on false claims (vaccine misinformation); elections are influenced by foreign campaigns and fake accounts; trust in all media falls so genuine journalism is dismissed; algorithms show users only views they already hold, deepening division; panic and violence from rumours.",
      "Measures: media literacy taught in schools (Finland's curriculum is a common example); platforms label or slow the sharing of unverified stories and remove fake accounts; laws fining platforms that leave harmful falsehoods up; public funding for independent fact-checkers and quality journalism; users verifying before sharing.",
      "A band 8 answer names who should act (governments, platforms, schools, individuals) and gives one concrete example of a real consequence and one real measure, rather than saying only 'people should be careful'."
    ]
  },
  {
    id: "T2B21", topic: "Tourism", type: "problem-solution", difficulty: "harder",
    prompt: "In some well-known tourist cities, local residents complain that the number of visitors has become far too large.\n\nWhat problems does this cause for residents?\n\nHow could these problems be reduced?",
    ideas: [
      "Problems: apartments converted to short-term holiday rentals push rents up and residents out (Barcelona, Venice, Amsterdam); shops serving locals replaced by souvenir stalls; crowded streets and transport, noise at night and litter; historic buildings and fragile sites damaged; local culture performed for tourists rather than lived.",
      "Solutions: limit or license short-term rentals; tourist taxes and daily visitor caps or timed tickets for the busiest sites (Venice's day-tripper fee); promote less-visited regions and off-season travel; invest tourist revenue in local housing and services; restrict cruise ships and tour-group sizes.",
      "A band 8 answer picks two or three problems and matches each with a specific solution, naming a city that has tried it and noting one limitation (for example that caps reduce income for people who depend on tourists)."
    ]
  },
  {
    id: "T2B22", topic: "Cities and housing", type: "problem-solution", difficulty: "harder",
    prompt: "In many large cities, the cost of renting or buying a home has risen much faster than wages, so that many young people cannot afford to live near where they work.\n\nWhat are the causes of this problem?\n\nWhat solutions can you suggest?",
    ideas: [
      "Causes: jobs concentrated in a few cities so demand outstrips supply; slow planning permission and local opposition to new building; investors and foreign buyers treating housing as an asset; low interest rates for a decade pushed prices up; short-term holiday rentals remove homes from the market; wage growth stagnant.",
      "Solutions: governments build or subsidise social and affordable housing (Vienna, where over half of residents live in subsidised homes); faster approval for dense housing near transport; taxes on empty homes and second properties; rent regulation with care to avoid cutting supply; encourage employers and remote work to spread jobs to smaller cities.",
      "A band 8 answer shows the cause-and-effect chain clearly (demand, supply, finance) and proposes two developed solutions tied to those causes, with one named city example and one acknowledged drawback."
    ]
  },
  {
    id: "T2B23", topic: "Environment and animals", type: "problem-solution", difficulty: "standard",
    prompt: "In many parts of the world, the number of wild animal and plant species is declining rapidly.\n\nWhat are the causes of this loss?\n\nWhat can be done to stop it?",
    ideas: [
      "Causes: habitat destruction for farming, logging and cities (Amazon and Indonesian rainforests cleared for cattle and palm oil); climate change shifting temperatures faster than species can adapt; pollution of rivers and oceans, including pesticides killing insects; overfishing and poaching; invasive species carried by trade.",
      "Solutions: protected areas and wildlife corridors, with the 30% of land and sea target agreed by governments in 2022; paying farmers and countries to keep forests standing; strict penalties and enforcement for poaching and the wildlife trade; consumers choosing certified products; restoring wetlands and rewilding; cutting emissions.",
      "A band 8 answer avoids generic 'raise awareness' and gives concrete mechanisms (a named protected-area scheme, a specific law or payment system), connecting each solution to a cause and mentioning who pays."
    ]
  },
  {
    id: "T2B24", topic: "Education", type: "problem-solution", difficulty: "harder",
    prompt: "In many countries, a large proportion of new teachers leave the profession within a few years of qualifying.\n\nWhy is this happening?\n\nWhat could be done to encourage more teachers to stay?",
    ideas: [
      "Causes: heavy workload of marking, planning and administration beyond classroom hours; salaries that fall behind other graduate careers; poor pupil behaviour and little support from leadership; constant inspections and exam pressure; large classes; limited promotion unless they leave the classroom.",
      "Solutions: mentoring and reduced timetables in the first two years (Singapore and Finland invest heavily in new teachers); pay rises targeted at early-career and shortage subjects; cut administrative tasks and give teachers more professional trust; clear classroom career paths; smaller classes and behaviour support staff.",
      "A band 8 answer picks two causes (for example workload and pay) and two matching solutions, explains why each would work, and cites one country or scheme as evidence instead of asserting that 'governments should do more'."
    ]
  },

  /* ---------- TWO-PART (double question) ---------- */
  {
    id: "T2B25", topic: "Consumerism and environment", type: "two-part", difficulty: "standard",
    prompt: "Many people replace their mobile phones, clothes and other possessions long before they stop working or wear out.\n\nWhy do people do this?\n\nWhat effects does this have on the environment and on society?",
    ideas: [
      "Reasons: advertising and yearly product launches make last year's model feel old; social pressure and status on social media; fast fashion so cheap that repair costs more than replacement; manufacturers design products that are hard to repair or stop updating software; credit and instalment plans make buying painless.",
      "Effects: mountains of electronic and textile waste, much of it shipped to poorer countries (Ghana's e-waste and clothing dumps); mining of rare metals and heavy water and carbon use for items used briefly; household debt; a culture where identity depends on buying; but also jobs and economic growth.",
      "A band 8 answer answers both questions directly in the introduction, gives two developed reasons and two developed effects, and includes at least one specific figure or place. Effects on 'environment and society' are both required."
    ]
  },
  {
    id: "T2B26", topic: "Culture and tradition", type: "two-part", difficulty: "harder",
    prompt: "In many countries, traditional festivals and celebrations have become mainly occasions for shopping and entertainment rather than for their original religious or cultural meaning.\n\nWhy has this change happened?\n\nIs it a positive or negative development?",
    ideas: [
      "Reasons: retailers and advertisers turn every festival into a sales season (Christmas, Diwali, Lunar New Year); societies are more secular and multicultural so religious meaning fades; urban living separates people from the rural and seasonal roots of festivals; media and film define how celebrations should look.",
      "Negative: loss of meaning, reflection and community rituals; financial pressure and debt to buy gifts; waste and over-consumption; older generations feel their heritage is trivialised. Positive: festivals become inclusive of people of all faiths; family gatherings continue in a new form; economic boost for small businesses and jobs; traditions have always evolved.",
      "A band 8 answer gives a clear verdict on the second question (for example 'mostly negative, though not disastrous') and explains the reasons with a specific festival and a specific commercial practice, rather than general statements about 'modern life'."
    ]
  },
  {
    id: "T2B27", topic: "Language", type: "two-part", difficulty: "standard",
    prompt: "In many countries, the number of people who speak the local or regional language is falling as more people use a global language such as English.\n\nWhy is this happening?\n\nShould governments try to protect these languages?",
    ideas: [
      "Reasons: better jobs, universities and the internet require English or a national language; parents choose the language they think gives children opportunities; schools and media use the dominant language; migration to cities mixes speakers; young people see minority languages as old-fashioned.",
      "Should protect: each language carries unique knowledge, literature and ways of seeing the world; identity and self-respect of communities; bilingual children gain cognitive benefits; revival is possible (Welsh in Wales, Maori in New Zealand, Hebrew). Against heavy intervention: individuals should choose; funds could go to health or education; forced use breeds resentment; some languages will disappear regardless.",
      "A band 8 answer takes a definite stance on the second question (usually yes, with specific methods such as bilingual schooling, media and official status) and avoids treating it as a neutral advantages-disadvantages question."
    ]
  },
  {
    id: "T2B28", topic: "Media, work and young people", type: "two-part", difficulty: "harder",
    prompt: "Many young people today say they want to become famous, for example as singers, sports stars or online influencers, rather than follow a traditional career.\n\nWhy is this the case?\n\nIs this a positive or negative development?",
    ideas: [
      "Reasons: social media makes fame look achievable to anyone with a phone; influencers display wealth and freedom without visible hard work; traditional careers appear less secure and less well paid than before; reality talent shows reward instant success; attention and 'likes' are a measurable form of status.",
      "Negative: the odds are tiny and many give up education for a dream; self-worth tied to followers causes anxiety; society needs nurses, engineers and teachers; fame without skill is fragile. Positive: encourages creativity, entrepreneurship and communication skills; some genuinely build businesses; it challenges the idea that there is only one respectable path.",
      "A band 8 answer separates wanting fame from having a creative career, gives a verdict (for example 'largely negative because of the unrealistic odds and the values it reflects'), and illustrates with a specific platform or survey finding."
    ]
  },
  {
    id: "T2B29", topic: "Sport and health", type: "two-part", difficulty: "standard",
    prompt: "In many countries, people are doing less physical exercise than in the past, even though most of them know that it is good for their health.\n\nWhy is this the case?\n\nWhat could be done to encourage people to be more active?",
    ideas: [
      "Reasons: desk jobs, cars and lifts have removed exercise from daily life; long hours and commuting leave no time or energy; cheap entertainment on screens; cities designed for cars with no safe cycling or walking routes; gym membership is expensive; knowing is not the same as having a habit.",
      "Measures: build exercise into routine through cycle lanes, pedestrian zones and safe routes to school (Copenhagen, where a majority commute by bike); employers offering standing desks, lunchtime activity and showers; free or cheap community sport and parks; doctors prescribing exercise; school PE that children enjoy so the habit lasts.",
      "A band 8 answer notices the key phrase 'even though they know' and argues that information is not the barrier, so solutions must change environments and routines; one named city or scheme as evidence."
    ]
  },
  {
    id: "T2B30", topic: "Science and food", type: "two-part", difficulty: "harder",
    prompt: "Scientists are now able to produce foods such as meat and milk in laboratories without using animals, and several companies plan to sell these products widely.\n\nWhy are they developing these foods?\n\nDo you think this is a positive or negative development?",
    ideas: [
      "Reasons: livestock farming uses huge amounts of land and water and emits methane; a growing world population will demand far more protein by 2050; animal welfare concerns; cultured meat avoids antibiotics and disease risks from intensive farming; commercial opportunity for food technology firms.",
      "Positive: could cut emissions and free land for forests; no slaughter; consistent, safe food supply for cities and regions without farmland. Negative: energy-intensive production may not be greener yet; threatens farmers and rural communities; consumers distrust 'artificial' food; control of the food supply by a few corporations; long-term health effects unknown.",
      "A band 8 answer gives two clear reasons, then a reasoned judgement (for example 'positive in principle, but only if energy use falls and farmers are supported'), and refers to a specific example such as Singapore being the first country to approve cultured chicken in 2020."
    ]
  }
];
