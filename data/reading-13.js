// Reading Test 13 — original content
window.READING_TESTS = window.READING_TESTS || [];
window.READING_TESTS.push({
  id: "R13", difficulty: "harder",
  title: "Reading Test 13",
  passages: [
    {
      number: 1,
      title: "The ice harvest",
      subtitle: "How winter cold was cut, stored and sold around the world before the refrigerator existed",
      wordCount: 895,
      lettered: false,
      paragraphs: [
        "Before refrigeration, the only way to keep anything cold in summer was to save the cold of winter. The idea is ancient: Persian engineers kept ice through the desert summer in tall domed structures, and the Romans carried snow down from the mountains. In northern Europe the habit returned in the seventeenth century, when the fashion for iced drinks spread outwards from the courts of Italy and France. The first English ice house was built for a king in 1619, and within a century the structure had become a standard feature of the great landed estates.",
        "The design was remarkably consistent. An ice house was essentially a deep brick-lined chamber, usually shaped like an egg standing on its narrow end, dug into the side of a bank or hill. Builders preferred a slope that faced north, so that the entrance was shaded for most of the day, and they covered the dome of the chamber with a thick mound of earth, which was often planted with trees to shade it further. Access was through a long low passage, fitted with two or three doors at intervals so that no single opening ever connected the chamber directly with the warm air outside. Inside, the blocks of ice were packed tightly together and the space between the ice and the wall was filled with straw, which trapped a layer of still air around the mass. At the very bottom of the chamber was a drain, and this was the most important feature of all, because meltwater left standing in contact with the ice would destroy it many times faster than air.",
        "Filling it was a winter task for the estate's labourers. When the ice on the ornamental lake was about fifteen centimetres thick, it was scored into squares, broken free with poles and dragged up the bank on sledges. The work was cold and dangerous, and it depended entirely on the weather: a mild winter meant an empty ice house, and by the early nineteenth century wealthy households in London were already buying ice shipped in from Norway to make good the shortfall.",
        "It was in the United States, however, that ice became a commodity on a grand scale, and the man usually credited with the idea was a Boston merchant named Frederic Tudor. In 1806 Tudor loaded a ship with ice cut from a pond near the city and sent it to the Caribbean island of Martinique, where nobody had anywhere to keep it. Most of the cargo melted on the dock and the venture lost a great deal of money. Tudor persisted. He insulated the holds of his ships with sawdust, a waste product that the sawmills of New England produced in vast quantities and were glad to give away, and he built ice houses at every port he supplied, so that the cargo could be unloaded straight into storage. In 1833 one of his ships left Boston with 180 tonnes of ice bound for Calcutta. The voyage took four months and crossed the equator twice, yet roughly 100 tonnes survived, and the ice sold for a handsome profit to the British residents of the city.",
        "Supply kept pace with demand thanks to a second innovation. In 1825 one of Tudor's suppliers, Nathaniel Wyeth, devised a horse-drawn cutter whose parallel iron blades scored the surface of a frozen pond into a grid, so that the ice could be split along the grooves into blocks of a regular size that could be packed tightly in a ship's hold with almost no wasted space. By the 1850s ice was among the most valuable exports of New England, shipped to the southern states, the Caribbean, South America, India and even Australia. Norway developed a parallel trade with Britain, cutting ice from mountain lakes and sliding it down wooden chutes to waiting ships, and at its peak in the 1890s the Norwegian industry was exporting more than a million tonnes a year.",
        "Ice changed how people ate. Breweries could brew through the summer, fish could be landed fresh rather than salted, and meat could cross a continent in railway wagons cooled by blocks of ice. In towns, the iceman became a familiar figure, delivering a block each morning to the wooden icebox that stood in the kitchen of every household that could afford one. The trade had its critics. Ice cut from rivers that also carried a city's waste was condemned by doctors as a danger to health, and a series of warm winters in the 1880s and 1890s, remembered in the newspapers as ice famines, sent prices soaring and drove customers to look for alternatives.",
        "The alternatives were already waiting. From the 1870s, factories began to manufacture ice by compressing and expanding ammonia, a process that drew heat out of water in tanks regardless of the season. Factory ice was clean, available all year and soon cheaper than ice carried across an ocean. The natural trade shrank through the early twentieth century and was finished off by the electric domestic refrigerator. Norway's exports to Britain ended in the 1920s, and the last of the great New England ponds was harvested commercially a decade later. The ice houses of the country estates were left to fill with leaves. Several hundred survive, and their cool, dark, undisturbed chambers are now valued by conservationists as roosting sites for bats."
      ],
      questionGroups: [
        {
          type: "tfng",
          range: [1, 6],
          instructions: [
            "Do the following statements agree with the information given in Reading Passage 1?",
            "In boxes 1-6 on your answer sheet, write"
          ],
          legend: [
            ["TRUE", "if the statement agrees with the information"],
            ["FALSE", "if the statement contradicts the information"],
            ["NOT GIVEN", "if there is no information on this"]
          ],
          questions: [
            { n: 1, text: "By the eighteenth century, an ice house was a normal part of a large British estate.", answer: "TRUE", evidence: "within a century the structure had become a standard feature of the great landed estates." },
            { n: 2, text: "Ice houses were generally positioned so that the entrance caught the sun.", answer: "FALSE", evidence: "Builders preferred a slope that faced north, so that the entrance was shaded for most of the day" },
            { n: 3, text: "Estates sometimes sold surplus ice from their lakes to nearby villages.", answer: "NOT GIVEN", evidence: "a mild winter meant an empty ice house, and by the early nineteenth century wealthy households in London were already buying ice shipped in from Norway" },
            { n: 4, text: "Tudor's first shipment of ice to the Caribbean earned him a profit.", answer: "FALSE", evidence: "Most of the cargo melted on the dock and the venture lost a great deal of money." },
            { n: 5, text: "Wyeth's machine produced blocks of a standard size.", answer: "TRUE", evidence: "so that the ice could be split along the grooves into blocks of a regular size" },
            { n: 6, text: "Norwegian ice was regarded as purer than ice harvested in America.", answer: "NOT GIVEN", evidence: "Norway developed a parallel trade with Britain, cutting ice from mountain lakes and sliding it down wooden chutes to waiting ships" }
          ]
        },
        {
          type: "diagram",
          range: [7, 10],
          instructions: [
            "Label the diagram below.",
            "Choose ONE WORD ONLY from the passage for each answer.",
            "Write your answers in boxes 7-10 on your answer sheet."
          ],
          caption: "Cross-section of an estate ice house",
          svg: "<svg viewBox='0 0 640 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='13'>" +
            "<path d='M20 150 L140 150 L230 120 L330 95 L430 120 L560 170 L620 180' stroke='#6b8e4e' stroke-width='3' fill='none'/>" +
            "<path d='M140 150 L230 120 L330 95 L430 120 L560 170 L620 180 L620 400 L20 400 L20 150 Z' fill='#e9dfc9' stroke='none'/>" +
            "<path d='M20 150 L140 150 L230 120 L330 95 L430 120 L560 170 L620 180' stroke='#6b8e4e' stroke-width='3' fill='none'/>" +
            "<line x1='20' y1='400' x2='620' y2='400' stroke='#555' stroke-width='2'/>" +
            "<path d='M330 95 l-4 -22 l-9 6 l6 -18 l-8 4 l15 -26 l15 26 l-8 -4 l6 18 l-9 -6 l-4 22 Z' fill='#4f7d3a' stroke='#2f5222'/>" +
            "<path d='M400 112 l-4 -20 l-8 5 l5 -16 l-7 4 l14 -24 l14 24 l-7 -4 l5 16 l-8 -5 l-4 20 Z' fill='#4f7d3a' stroke='#2f5222'/>" +
            "<path d='M260 110 l-3 -18 l-8 5 l5 -15 l-7 3 l13 -22 l13 22 l-7 -3 l5 15 l-8 -5 l-3 18 Z' fill='#4f7d3a' stroke='#2f5222'/>" +
            "<path d='M330 140 C 410 140 430 210 425 280 C 420 350 380 385 330 385 C 280 385 240 350 235 280 C 230 210 250 140 330 140 Z' fill='#b9b1a3' stroke='#444' stroke-width='2'/>" +
            "<path d='M330 158 C 395 158 412 220 408 280 C 404 340 372 368 330 368 C 288 368 256 340 252 280 C 248 220 265 158 330 158 Z' fill='#f4efe4' stroke='#444' stroke-width='1.5'/>" +
            "<path d='M330 158 C 395 158 412 220 408 280 C 404 340 372 368 330 368 C 288 368 256 340 252 280 C 248 220 265 158 330 158 Z' fill='none' stroke='#c8a85a' stroke-width='9' stroke-dasharray='5 4' opacity='0.9'/>" +
            "<g fill='#d8ecf6' stroke='#5b8fb0' stroke-width='1'>" +
            "<rect x='282' y='250' width='32' height='26'/><rect x='316' y='250' width='32' height='26'/><rect x='350' y='250' width='32' height='26'/>" +
            "<rect x='272' y='278' width='32' height='26'/><rect x='306' y='278' width='32' height='26'/><rect x='340' y='278' width='32' height='26'/><rect x='374' y='278' width='20' height='26'/>" +
            "<rect x='276' y='306' width='32' height='26'/><rect x='310' y='306' width='32' height='26'/><rect x='344' y='306' width='32' height='26'/>" +
            "<rect x='290' y='334' width='32' height='22'/><rect x='324' y='334' width='32' height='22'/>" +
            "</g>" +
            "<rect x='322' y='366' width='16' height='34' fill='#8fa3b3' stroke='#444'/>" +
            "<rect x='120' y='168' width='140' height='40' fill='#f4efe4' stroke='#444' stroke-width='1.5'/>" +
            "<path d='M260 168 L262 168' stroke='#f4efe4'/>" +
            "<rect x='120' y='168' width='8' height='40' fill='#8a6d3b' stroke='#444'/>" +
            "<rect x='170' y='168' width='6' height='40' fill='#8a6d3b' stroke='#444'/>" +
            "<rect x='220' y='168' width='6' height='40' fill='#8a6d3b' stroke='#444'/>" +
            "<rect x='110' y='162' width='12' height='52' fill='none' stroke='#444' stroke-width='1.5'/>" +
            "<text x='30' y='192' fill='#333'>entrance</text>" +
            "<line x1='470' y1='60' x2='400' y2='104' stroke='#333'/><text class='gap' data-gap='7' x='476' y='56'>7 ..........</text><text x='476' y='72' fill='#333' font-size='11'>piled over the dome and planted with trees</text>" +
            "<line x1='173' y1='208' x2='150' y2='260' stroke='#333'/><text class='gap' data-gap='8' x='60' y='278'>8 ..........</text><text x='60' y='294' fill='#333' font-size='11'>two or three along the passage</text>" +
            "<line x1='405' y1='230' x2='470' y2='230' stroke='#333'/><text class='gap' data-gap='9' x='476' y='226'>9 ..........</text><text x='476' y='242' fill='#333' font-size='11'>between the ice and the wall</text>" +
            "<line x1='338' y1='392' x2='470' y2='392' stroke='#333'/><text class='gap' data-gap='10' x='476' y='380'>10 ..........</text><text x='476' y='396' fill='#333' font-size='11'>removes meltwater</text>" +
            "<text x='150' y='330' fill='#333' font-size='12'>blocks of ice</text><line x1='230' y1='326' x2='275' y2='318' stroke='#333'/>" +
            "<text x='145' y='130' fill='#333' font-size='12'>north-facing slope</text>" +
            "</svg>",
          questions: [
            { n: 7, answer: ["earth"] },
            { n: 8, answer: ["doors"] },
            { n: 9, answer: ["straw"] },
            { n: 10, answer: ["drain"] }
          ]
        },
        {
          type: "sentence",
          range: [11, 13],
          instructions: [
            "Complete the sentences below.",
            "Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
            "Write your answers in boxes 11-13 on your answer sheet."
          ],
          questions: [
            { n: 11, text: "Tudor lined the holds of his ships with ______, which local mills were happy to give away.", answer: ["sawdust"] },
            { n: 12, text: "The 1833 voyage from Boston to Calcutta took ______ to complete.", answer: ["four months", "4 months"] },
            { n: 13, text: "From the 1870s, ice factories produced cold by compressing and expanding ______.", answer: ["ammonia"] }
          ]
        }
      ]
    },
    {
      number: 2,
      title: "Turning off the tap",
      subtitle: "Cities around the world are trying to persuade their residents to use less water. What actually works?",
      wordCount: 950,
      lettered: true,
      paragraphs: [
        "For most of the twentieth century, a city that needed more water built something: a dam, a reservoir, a pipeline from a distant river. That era is closing. The cheapest sites have been used, the environmental cost of the rest is unacceptable, and in many regions the rivers themselves are shrinking. Water companies have therefore turned from supply to demand, and found it a far more awkward problem. Persuading millions of people to change a habit as private as how long they stand in the shower is harder than pouring concrete, because water is cheap, arrives invisibly, and the cost of wasting it falls on nobody in particular. Over two decades, however, evidence has built up about what works and why.",
        "The obvious starting point is to tell people the facts. The water economist Ingrid Halvorsen reviewed forty such campaigns and found that the average reduction in household consumption was between two and three per cent, and that in most cases it had vanished within a few months of the campaign ending. Campaigns that gave people specific instructions, such as a precise time for a shower or a method for checking a toilet for leaks, performed considerably better than those that simply described the shortage. People, it appears, are rarely short of concern; what they lack is a clear idea of what to do with it.",
        "A different approach appeals not to concern but to competition. In the city of Kinbury, the behavioural scientist Tomas Reinholt had the water company send 25,000 households a quarterly report comparing their consumption with that of similar homes nearby. No advice was offered. Over two years consumption in the trial group fell by about five per cent relative to a control group, and the fall lasted as long as the reports kept arriving. The heaviest users cut back the most. At the other end of the scale, however, households that learned they were already using less than their neighbours began, modestly, to use more. Reinholt corrected this by adding a symbol of approval to the reports of the frugal, after which the drift stopped. Information about what other people do is a powerful force, but it pushes in both directions.",
        "Economists have long argued that the simplest remedy is to charge more for water. This works, but far less well than textbook theory predicts. Adaeze Okafor, who assembled more than a hundred studies of residential water pricing, found that a ten per cent increase in price typically reduced consumption by only three to four per cent. Part of the explanation is that a bill arriving every three months, long after the water was used, gives households little opportunity to connect a particular habit with a particular expense. Many cities have adopted rising block tariffs, in which the first portion of a household's water is cheap and each portion above it costs more, to discourage waste while protecting basic needs. Okafor notes an overlooked drawback: a large family on a low income consumes more than a wealthy couple simply because there are more people in the house, so it is the large family that pays the higher rate.",
        "Price has little effect if use is not measured at all, and in some countries, Britain among them, many households have historically paid a flat charge whatever they consumed. Installing a meter changes that, and the results are among the most consistent in the field. Carla Donnelly followed 40,000 homes in the Westhaven region after meters were fitted and recorded a twelve per cent fall in consumption in the first year. Half of that reduction was still evident five years later. Meters also reveal leaks that would otherwise run unnoticed; in Westhaven, a tenth of the saving came from repairs to pipes householders had not known were damaged. Devices that display consumption in real time have added a further three to five per cent by closing the gap between using water and knowing one has used it.",
        "The most dramatic reductions on record were achieved not by any of these measures but by fear. In 2017 the coastal city of Port Jesmond, in the third year of a severe drought, announced the date on which its reservoirs would run dry. The city published daily consumption figures, imposed strict limits on each household, fined those who exceeded them and ran a relentless campaign. Within three months, consumption fell from around 1,200 million litres a day to a little over 500 million, a cut no voluntary scheme had approached. Felix Mbatha, who studied the episode, attributes the result to the combination of genuine alarm and a visible, shared effort in which every resident could see what the others were doing. The rains came, the deadline was cancelled, and within two years consumption had crept back up by more than a third. Mbatha's conclusion is sobering: the campaign worked because the threat was real and immediate, conditions a city cannot manufacture at will.",
        "What emerges is that no single measure is sufficient and that the most effective programmes combine several. Meters make consumption visible, comparison makes it social, prices make it costly and instructions make action possible. Two further lessons are easy to miss. The first is that surveys in which people declare that they care deeply about water tell a city almost nothing about what those people will do, since declared concern and measured consumption are barely related. The second is that changes owing nothing to persuasion, such as regulations requiring efficient toilets, taps and washing machines in new buildings, have probably saved more water than every campaign put together. The most useful thing persuasion can do is to make a resource that normally flows unnoticed impossible to ignore."
      ],
      questionGroups: [
        {
          type: "headings",
          range: [14, 19],
          instructions: [
            "Reading Passage 2 has seven paragraphs, A-G.",
            "Choose the correct heading for each paragraph from the list of headings below.",
            "Write the correct number, i-ix, in boxes 14-19 on your answer sheet."
          ],
          headings: [
            "The long-term benefits of a crisis",
            "Why facts alone change little",
            "Rewarding the households that save the most",
            "Making use of what the neighbours are doing",
            "Why measuring use matters more than charging for it",
            "Charging more achieves less than theory predicts",
            "Finding hidden leaks with new technology",
            "Why reducing demand has replaced increasing supply",
            "A result that depended on circumstances that cannot be repeated to order",
            "The case for combining methods"
          ],
          example: { paragraph: "A", answer: "viii" },
          questions: [
            { n: 14, paragraph: "B", answer: "ii" },
            { n: 15, paragraph: "C", answer: "iv" },
            { n: 16, paragraph: "D", answer: "vi" },
            { n: 17, paragraph: "E", answer: "v" },
            { n: 18, paragraph: "F", answer: "ix" },
            { n: 19, paragraph: "G", answer: "x" }
          ]
        },
        {
          type: "matchinfo",
          range: [20, 23],
          paragraphsRange: "A-G",
          instructions: [
            "Reading Passage 2 has seven paragraphs, A-G.",
            "Which paragraph contains the following information?",
            "Write the correct letter, A-G, in boxes 20-23 on your answer sheet."
          ],
          questions: [
            { n: 20, text: "a measure that caused some households to use more water than before", answer: "C" },
            { n: 21, text: "a comparison between what people say they care about and how they actually behave", answer: "G" },
            { n: 22, text: "a reason why consumers are unable to link their habits to their costs", answer: "D" },
            { n: 23, text: "figures showing how rapidly consumption fell during a shortage", answer: "F" }
          ]
        },
        {
          type: "matchfeatures",
          range: [24, 27],
          instructions: [
            "Look at the following findings (Questions 24-27) and the list of researchers below.",
            "Match each finding with the correct researcher, A-E.",
            "Write the correct letter, A-E, in boxes 24-27 on your answer sheet."
          ],
          optionsTitle: "List of Researchers",
          options: [
            { letter: "A", text: "Ingrid Halvorsen" },
            { letter: "B", text: "Tomas Reinholt" },
            { letter: "C", text: "Adaeze Okafor" },
            { letter: "D", text: "Carla Donnelly" },
            { letter: "E", text: "Felix Mbatha" }
          ],
          questions: [
            { n: 24, text: "A proportion of the saving produced by one measure persisted for years.", answer: "D", evidence: "Half of that reduction was still evident five years later." },
            { n: 25, text: "The effect of a measure disappeared quickly unless people were told exactly what to do.", answer: "A", evidence: "Campaigns that gave people specific instructions, such as a precise time for a shower or a method for checking a toilet for leaks, performed considerably better" },
            { n: 26, text: "An exceptional outcome was explained by anxiety combined with collective action that everyone could observe.", answer: "E", evidence: "attributes the result to the combination of genuine alarm and a visible, shared effort in which every resident could see what the others were doing." },
            { n: 27, text: "Raising the cost of water produces a proportionally much smaller fall in use.", answer: "C", evidence: "found that a ten per cent increase in price typically reduced consumption by only three to four per cent." }
          ]
        }
      ]
    },
    {
      number: 3,
      title: "What makes a good decision?",
      subtitle: "",
      wordCount: 1000,
      lettered: false,
      paragraphs: [
        "Ask most people whether a decision was a good one and they will tell you how it turned out. Students of decision-making have long tried to dislodge this habit, with limited success. Outcomes are the product of the decision and of everything that happened afterwards, much of which no one could have known at the time, so judging a choice by its result confuses skill with luck. A decision can only be evaluated as a process: what was known, what was considered, how the alternatives were weighed. This matters because the books and courses that promise to improve our choices almost all begin by collecting examples of success and working backwards, which is precisely the error they claim to correct.",
        "What, then, should the process be? Two traditions give opposite answers. The first holds that experienced people should trust their intuition. Its best-known advocate, the psychologist Heloise Marchant, spent years observing fire officers, intensive-care nurses and military commanders making urgent choices, and found that they rarely compared options at all. They recognised a situation as one of a type they had met before, retrieved the response that had worked, rehearsed it mentally and acted. Their intuition, in Marchant's account, is not a mysterious faculty but compressed experience: thousands of past cases, matched so quickly that the person is aware only of the conclusion. Asked to slow down and analyse, such experts often performed worse.",
        "The second tradition is suspicious of exactly this confidence. Its central figure, the statistician Konrad Weiss, concedes that Marchant's firefighters are skilled, but argues that this is possible only because fire behaves in regular ways and reveals almost at once whether a judgement was correct. Intuition is trustworthy, Weiss maintains, where the environment is regular and feedback is rapid and unambiguous, as in chess, driving and the hospital ward. It is untrustworthy where feedback is slow, sparse or contaminated by chance, as it is for anyone selecting staff or picking investments, who may practise for decades without learning whether their judgements were any good. In such environments, Weiss showed, simple statistical rules combining a handful of measurable factors consistently outperformed experienced professionals.",
        "On closer inspection the two traditions disagree less than their champions suggest. Both accept that intuition is learned, depends on feedback, and should not be trusted everywhere. The live question is how to tell which kind of environment one is in, and people are poor judges of this. The confidence that accompanies an intuitive judgement is produced by the fluency with which the answer arrived, not by its accuracy. Nothing in the experience of being sure distinguishes the expert whose intuition has been trained by reliable feedback from one whose intuition has merely been rehearsed.",
        "A decision also depends on the state of the person making it, and a widely discussed line of research suggests that the capacity for careful choice is depleted by use. Anneli Sorensen tracked the rulings of officials who adjudicate consumer complaints, and found that the proportion decided in the complainant's favour declined steadily through each session and recovered abruptly after a break. Her interpretation is that a tired mind drifts towards whichever option requires least effort, which in adjudication is to leave things as they are. Critics point out that cases are not presented in random order, so a decline across a session may reflect how the day was scheduled rather than any change in the officials, and attempts to reproduce the pattern elsewhere have found it smaller or absent. Whatever the truth, the advice that follows, to take difficult decisions early and to be wary of one's defaults when tired, costs so little that there is no reason not to follow it.",
        "Some remedies work on the process itself, and one of the most widely adopted is the pre-mortem. Before a plan is finally approved, the group that produced it is asked to imagine that a year has passed and the plan has failed completely, and then to write, individually, a short history of how this came about. The exercise rests on an odd property of the imagination: people told that an event has definitely happened generate roughly a third more reasons for it than people asked whether it might. It has a social advantage too. In most organisations, the junior member who voices doubts about the chief executive's plan is seen as disloyal, but once failure has been declared a fact, doubts become explanations and can be offered safely. The technique has critics. The lists it produces are long and nothing in them is weighted, they argue, so a trivial risk and a fatal one receive equal attention, and a team that has spent an afternoon rehearsing disaster may be left not wiser but paralysed. Evidence that pre-mortems make plans more likely to succeed, rather than merely better catalogued, remains thin.",
        "A more fundamental objection comes from the organisational theorist Petra Lindqvist, who argues that decision science rests on a fiction. Its experiments study a solitary individual choosing between fixed options at one moment, yet the decisions that matter most are made by groups, over months, through negotiation in which the options keep changing and the moment of choice can rarely be located. To ask what makes a good decision, she suggests, is to presuppose an event that seldom occurs. She is equally sceptical of the literature on bias, which has given organisations a new vocabulary without changing their conduct: checklists are adopted, completed and ignored.",
        "The original question is left with a more modest answer than the literature usually offers. A good decision is one made by a process suited to its environment, by people who have asked what their confidence is worth, tried to imagine how they might be wrong, and left a record that can be examined afterwards without reference to how things turned out. The search for a single rule that makes decisions good, in every setting and for every person, is itself an example of the kind of decision the evidence warns against."
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [28, 31],
          instructions: [
            "Choose the correct letter, A, B, C or D.",
            "Write the correct letter in boxes 28-31 on your answer sheet."
          ],
          questions: [
            {
              n: 28,
              text: "In the first paragraph, the writer criticises popular guides to decision-making because they",
              options: [
                "ignore the part played by luck in their own examples.",
                "offer advice that is too general to be followed.",
                "overestimate how much people can know in advance.",
                "concentrate on failures rather than successes."
              ],
              answer: "A", evidence: "almost all begin by collecting examples of success and working backwards, which is precisely the error they claim to correct."
            },
            {
              n: 29,
              text: "What does Weiss believe about the intuition of experienced professionals?",
              options: [
                "It is of little value in situations that require rapid action.",
                "It improves only when professionals are made to analyse their choices.",
                "It can be relied on only where results quickly reveal whether a judgement was right.",
                "It is generally superior to statistical rules in complex situations."
              ],
              answer: "C", evidence: "Intuition is trustworthy, Weiss maintains, where the environment is regular and feedback is rapid and unambiguous"
            },
            {
              n: 30,
              text: "According to the writer, the main difficulty in reconciling the two traditions is that",
              options: [
                "experts in different fields rarely agree about what feedback means.",
                "people cannot tell from how they feel whether their intuition has been properly trained.",
                "analysis takes too long to be useful in most real situations.",
                "the two traditions define intuition in incompatible ways."
              ],
              answer: "B", evidence: "Nothing in the experience of being sure distinguishes the expert whose intuition has been trained by reliable feedback from one whose intuition has merely been rehearsed."
            },
            {
              n: 31,
              text: "What objection do critics raise to Sorensen's research?",
              options: [
                "The officials she studied were unusually inexperienced.",
                "Her sample of rulings was too small to show a pattern.",
                "The breaks between sessions were too short to be meaningful.",
                "The order in which cases were heard could explain her results."
              ],
              answer: "D", evidence: "cases are not presented in random order, so a decline across a session may reflect how the day was scheduled rather than any change in the officials"
            }
          ]
        },
        {
          type: "summary",
          range: [32, 36],
          instructions: [
            "Complete the summary below.",
            "Choose ONE WORD ONLY from the passage for each answer.",
            "Write your answers in boxes 32-36 on your answer sheet."
          ],
          summaryTitle: "The pre-mortem",
          text: "Before a plan receives final approval, each member of the team is asked to picture a point one year in the future at which the plan has [[32]], and to describe in writing how this came about. The method exploits the fact that people who are told something has certainly occurred can think of considerably more [[33]] for it than people who are merely asked to consider the possibility. It also allows [[34]] members of a team to raise concerns that might otherwise be taken as a sign of disloyalty. Opponents of the method point out that it treats every risk as equally important because the risks are not [[35]], and that teams may end up [[36]] rather than better informed.",
          questions: [
            { n: 32, answer: ["failed"] },
            { n: 33, answer: ["reasons"] },
            { n: 34, answer: ["junior"] },
            { n: 35, answer: ["weighted"] },
            { n: 36, answer: ["paralysed"] }
          ]
        },
        {
          type: "ynng",
          range: [37, 40],
          instructions: [
            "Do the following statements agree with the claims of the writer in Reading Passage 3?",
            "In boxes 37-40 on your answer sheet, write"
          ],
          legend: [
            ["YES", "if the statement agrees with the claims of the writer"],
            ["NO", "if the statement contradicts the claims of the writer"],
            ["NOT GIVEN", "if it is impossible to say what the writer thinks about this"]
          ],
          questions: [
            { n: 37, text: "The strength of an expert's confidence is a useful indicator of how far their intuition can be trusted.", answer: "NO", evidence: "The confidence that accompanies an intuitive judgement is produced by the fluency with which the answer arrived, not by its accuracy." },
            { n: 38, text: "It is sensible to deal with hard decisions early in the day even though the research behind the advice is disputed.", answer: "YES", evidence: "the advice that follows, to take difficult decisions early and to be wary of one's defaults when tired, costs so little that there is no reason not to follow it." },
            { n: 39, text: "Decisions reached by groups are generally better than those made by individuals.", answer: "NOT GIVEN", evidence: "yet the decisions that matter most are made by groups, over months, through negotiation in which the options keep changing" },
            { n: 40, text: "Looking for one rule that applies to every decision is itself a mistake.", answer: "YES", evidence: "The search for a single rule that makes decisions good, in every setting and for every person, is itself an example of the kind of decision the evidence warns against." }
          ]
        }
      ]
    }
  ]
});
