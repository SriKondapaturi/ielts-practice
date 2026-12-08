// Reading Test 18 — original content
window.READING_TESTS = window.READING_TESTS || [];
window.READING_TESTS.push({
  id: "R18", difficulty: "harder",
  title: "Reading Test 18",
  passages: [
    {
      number: 1,
      title: "Charting the deep",
      subtitle: "Why we know the surface of Mars in more detail than the floor of our own oceans",
      wordCount: 895,
      lettered: false,
      paragraphs: [
        "The sea covers a little over seventy per cent of the Earth, yet for most of human history nobody knew what lay beneath it. Sailors needed to know the depth of water in harbours and along coasts, and for that they used the lead line: a weighted rope, marked at intervals, that was lowered over the side until it touched the bottom. A hollow in the base of the lead was filled with tallow, so that when the line came back up it carried a sample of whatever the seabed was made of, and a navigator could tell sand from shell or mud. The method worked well in shallow water. In the open ocean it was another matter. The first ships to attempt soundings in several thousand metres of water, in the mid-nineteenth century, found that paying out and hauling back the line could occupy the crew for the better part of a morning, and that currents dragged the weight sideways, so that even these laborious readings could not be trusted.",
        "The technology that finally opened the deep sea to measurement was not developed with the seabed in mind. After the loss of a liner to an iceberg in 1912, and more urgently during the First World War, when submarines threatened shipping, engineers worked on ways of detecting objects underwater using sound. The result was echo sounding. A ship sends a pulse of sound downwards and records the time it takes for the echo to return; since sound travels through seawater at roughly 1,500 metres per second, the delay gives the depth directly. By the 1920s survey ships were producing continuous profiles of the seabed beneath their track, and the mid-ocean ridges and deep trenches appeared on charts for the first time. A single beam, however, measures only the line directly below the vessel. The decisive improvement came in the 1970s with multibeam sonar, which sends out a fan of narrow beams and so maps a strip of seabed several times as wide as the water is deep. Multibeam systems produce maps of remarkable detail, but they are slow. The marine geophysicist Ingrid Haaland has calculated that one vessel working continuously would need between two and three hundred years to cover the ocean floor on its own.",
        "It might seem that satellites, which have mapped the land in extraordinary detail, could do the same for the sea. They cannot, at least not directly, because seawater blocks almost all the radiation that satellite instruments use; even sunlight penetrates no more than a few hundred metres. What satellites can measure, with astonishing precision, is the height of the sea surface. Radar altimeters record the distance from the satellite to the water to within a few centimetres, and the ocean surface turns out not to be flat. The extra mass of a submerged mountain draws water towards it, so the sea bulges slightly above a seamount and dips above a trench. From these bumps and hollows, researchers can infer the shape of the floor beneath. The technique has given us the familiar global picture of the ocean basins, but it is a blurred one: features less than about 10 kilometres across simply do not register, and the estimated depth at any point may be wrong by several hundred metres. The smooth blue relief maps in atlases are therefore, for the most part, prediction rather than measurement.",
        "The gap between the two is startling. When the Ocean Floor Initiative, an international programme aiming to produce a complete map of the seabed, was launched in 2017, its organisers estimated that only six per cent of the floor had been surveyed by modern methods. By 2023 the figure had risen to about a quarter, largely by gathering data that already existed. The areas that remain blank are the hardest and least profitable to reach: the Southern Ocean, the central Pacific, the waters beneath polar ice and the coastal seas of many poorer countries, which have never had the money to send a ship.",
        "Why does it matter? The shape of the seabed governs the behaviour of the water above it. Ocean currents, which carry heat around the planet, are steered by ridges and channels, and models of climate, sea level and tsunamis are only as good as the depth data that feed them. Submarine cables, which carry almost all intercontinental internet traffic, must be routed around slopes that might collapse. Fisheries, the protection of deep-sea habitats and the growing argument about mining the ocean floor for metals all depend on knowing what is there.",
        "The obstacle is less technical than financial and institutional. Enormous archives of seabed data are held by navies, which have surveyed wide areas for their own purposes and release only a fraction of the results. Oil, gas and cable companies hold detailed surveys which they regard as commercial property. The Initiative has persuaded some of these organisations to donate older data, and it has begun to equip fishing boats, yachts and cargo ships with inexpensive recorders that log depth as they go about their ordinary business. Uncrewed survey vessels are beginning to lower the cost further. Haaland's colleague Tomasz Rybak puts the total bill for mapping the entire ocean floor at between three and five billion dollars, which he points out is roughly what a single mission to Mars costs. The ocean, he observes, is rather closer."
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 6],
          instructions: [
            "Complete the notes below.",
            "Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
            "Write your answers in boxes 1-6 on your answer sheet."
          ],
          notesTitle: "Measuring the depth of the sea",
          lines: [
            "Lead line",
            "• a weighted [[1]] with marks along its length",
            "• a hollow in the lead was filled with [[2]], which brought up a sample of the seabed",
            "• unreliable in deep water because of currents",
            "Echo sounding",
            "• depth calculated from the time an echo takes to return; sound moves at about [[3]] metres per second in seawater",
            "• multibeam sonar (1970s) maps a wide strip of seabed",
            "Satellites",
            "• radar altimeters measure the height of the sea [[4]]",
            "• water is pulled towards an underwater mountain by its [[5]]",
            "• features smaller than about [[6]] km across cannot be detected"
          ],
          questions: [
            { n: 1, answer: ["rope"] },
            { n: 2, answer: ["tallow"] },
            { n: 3, answer: ["1,500", "1500"] },
            { n: 4, answer: ["surface"] },
            { n: 5, answer: ["mass"] },
            { n: 6, answer: ["10", "ten"] }
          ]
        },
        {
          type: "tfng",
          range: [7, 13],
          instructions: [
            "Do the following statements agree with the information given in Reading Passage 1?",
            "In boxes 7-13 on your answer sheet, write"
          ],
          legend: [
            ["TRUE", "if the statement agrees with the information"],
            ["FALSE", "if the statement contradicts the information"],
            ["NOT GIVEN", "if there is no information on this"]
          ],
          questions: [
            { n: 7, text: "Taking a single measurement with a lead line in deep water was a lengthy process.", answer: "TRUE", evidence: "found that paying out and hauling back the line could occupy the crew for the better part of a morning" },
            { n: 8, text: "Echo sounding was invented in order to chart the ocean floor.", answer: "FALSE", evidence: "The technology that finally opened the deep sea to measurement was not developed with the seabed in mind." },
            { n: 9, text: "Multibeam sonar gives more accurate results in shallow water than in deep water.", answer: "NOT GIVEN", evidence: "Multibeam systems produce maps of remarkable detail, but they are slow." },
            { n: 10, text: "Satellite maps of the seabed are largely based on direct observation of the floor.", answer: "FALSE", evidence: "The smooth blue relief maps in atlases are therefore, for the most part, prediction rather than measurement." },
            { n: 11, text: "The Ocean Floor Initiative is funded mainly by national governments.", answer: "NOT GIVEN", evidence: "When the Ocean Floor Initiative, an international programme aiming to produce a complete map of the seabed, was launched in 2017" },
            { n: 12, text: "Navies hold more seabed data than commercial companies do.", answer: "NOT GIVEN", evidence: "Enormous archives of seabed data are held by navies, which have surveyed wide areas for their own purposes and release only a fraction of the results." },
            { n: 13, text: "Rybak compares the cost of mapping the oceans with the cost of space exploration.", answer: "TRUE", evidence: "puts the total bill for mapping the entire ocean floor at between three and five billion dollars, which he points out is roughly what a single mission to Mars costs." }
          ]
        }
      ]
    },
    {
      number: 2,
      title: "Farming above the street",
      subtitle: "What growing food on city roofs can and cannot achieve",
      wordCount: 941,
      lettered: true,
      paragraphs: [
        "Most of the food eaten in a modern city has travelled a long way to get there, and most of the city's own surface is sealed under concrete and asphalt. Yet one surface remains largely unused. In a densely built city, flat roofs account for between a fifth and a quarter of the land area. The idea is not new; what is new is scale. Over the past fifteen years commercial farms have opened on the roofs of supermarkets, warehouses and exhibition halls in Montreal, Paris, Singapore and elsewhere.",
        "Three main techniques are used. The simplest is to grow in soil, in raised beds laid out across the roof. Ordinary garden soil, however, is far too heavy: a layer thirty centimetres deep, once saturated with rain, weighs around 400 kilograms per square metre, more than most roofs are designed to carry. Growers therefore use engineered substrates, mixtures of compost with expanded clay, which weigh roughly half as much. The second technique is hydroponics, in which plants grow with their roots in channels of circulating water to which nutrients have been added. Hydroponic systems use up to ninety per cent less water than a field growing the same crop, but they rely on pumps and therefore on a continuous supply of electricity. The third is the rooftop greenhouse, which allows production all year round and can capture heat that would otherwise escape through the roof of the building beneath. Greenhouses are the most productive of the three, and by a wide margin the most expensive to build.",
        "Whether any of this pays is a separate question. The agricultural economist Delphine Marchand examined the accounts of forty rooftop farms in Europe and North America and found that fewer than half covered their costs from the sale of produce alone. The ones that did had made the same choice: they grew crops that are valuable, perishable and light, such as salad leaves, fresh herbs and edible flowers, and sold them to restaurants within a few kilometres, where a chef will pay a premium for something cut that morning. Nobody makes money growing potatoes or grain on a roof; staple crops are too cheap and too heavy. The rest survived on other income, from tours, workshops, a cafe, or supplying the offices in the building below.",
        "If the food is only part of the story, the rest of it begins with heat. A dark roof absorbs sunlight and can reach a surface temperature of fifty or sixty degrees on a summer afternoon, which is one reason why a city centre is several degrees warmer than the countryside around it. Plants shade the roof, and the water they release through their leaves carries heat away as it evaporates. The building engineer Kwame Boateng fitted sensors to a rooftop farm in Lisbon and to the bare roof of an identical building next door. On the hottest days the surface beneath the growing beds was as much as twenty-five degrees cooler than the uncovered roof, and the offices on the top floor of the farmed building used about a quarter less energy for air conditioning. In winter the substrate acts as insulation, though Boateng found the saving on heating much smaller.",
        "Water is the other half of the case. Rain falling on a sealed city has nowhere to go but the drains, which cannot cope in a heavy storm. A roof covered in ten centimetres of growing medium retains about half the rain that falls on it during a typical storm and releases the rest slowly, which flattens the peak that overwhelms the sewers. This is why the city of Rotterdam pays a subsidy, calculated per square metre, to anyone who establishes a rooftop farm or garden. The planner Anneliese Vogt, who designed the scheme, is candid that the city is not paying for lettuce. The payments are a cheaper way of reducing the load on the drainage network than digging up the streets to lay larger pipes.",
        "The limits are equally real. The first is structural: most existing roofs were never designed to hold wet soil, people and equipment, and strengthening them can cost more than the farm itself, so most commercial rooftop farms are on new buildings or industrial sheds. The second is access. Every sack of compost and every crate of produce has to go up and come down, usually through a shared goods lift. The third is exposure: a roof is windier, sunnier and drier than a field, so crops lose water faster and need windbreaks and shade cloth. And the fourth is scale. The grower Rafael Ortega, who runs one of the largest rooftop farms in Spain, has calculated that if every structurally suitable roof in his city were farmed as intensively as his own, the roofs would supply under three per cent of the vegetables its residents eat, and none of their grain, oil or protein. 'We are not going to feed the city from its roofs,' he says.",
        "The honest case for rooftop farming, then, rests not on any single benefit but on the combination. A farm that produces a modest quantity of expensive salad, cools the building beneath it, holds back storm water, employs a few people and shows schoolchildren where food comes from is doing several useful things at once, none of which would justify it alone. Boateng suggests that the fairest way to judge such a farm is as a piece of building infrastructure that happens to grow food, to be compared with a reflective roof coating or a rainwater tank rather than with a farm in the countryside. On that comparison, in many cities, it already wins."
      ],
      questionGroups: [
        {
          type: "matchinfo",
          range: [14, 18],
          paragraphsRange: "A-G",
          instructions: [
            "Reading Passage 2 has seven paragraphs, A-G.",
            "Which paragraph contains the following information?",
            "Write the correct letter, A-G, in boxes 14-18 on your answer sheet."
          ],
          questions: [
            { n: 14, text: "a reason, unconnected with food, why one city gives money to rooftop growers", answer: "E" },
            { n: 15, text: "an estimate of the proportion of a city's vegetables that its roofs could produce", answer: "F" },
            { n: 16, text: "a comparison between the weight of two different growing materials", answer: "B" },
            { n: 17, text: "a suggestion about what a rooftop farm should be compared with", answer: "G" },
            { n: 18, text: "examples of produce that can be sold profitably from a roof", answer: "C" }
          ]
        },
        {
          type: "summary-box",
          range: [19, 22],
          instructions: [
            "Complete the summary using the list of words, A-H, below.",
            "Write the correct letter, A-H, in boxes 19-22 on your answer sheet."
          ],
          summaryTitle: "Three ways of growing food on a roof",
          text: "The simplest approach is to grow crops in beds, but because ordinary soil is too [[19]] for most buildings, growers use a specially prepared substitute. In hydroponic systems the roots sit in moving water that contains [[20]]; these systems need far less water than a field, but cannot operate without [[21]]. Rooftop greenhouses allow crops to be grown throughout the year and can make use of [[22]] that would otherwise be lost from the building below, but they are the most costly option to construct.",
          options: [
            { letter: "A", text: "light" }, { letter: "B", text: "electricity" }, { letter: "C", text: "nutrients" }, { letter: "D", text: "heavy" },
            { letter: "E", text: "rainfall" }, { letter: "F", text: "heat" }, { letter: "G", text: "cheap" }, { letter: "H", text: "labour" }
          ],
          questions: [
            { n: 19, answer: "D", evidence: "Ordinary garden soil, however, is far too heavy: a layer thirty centimetres deep, once saturated with rain, weighs around 400 kilograms per square metre" },
            { n: 20, answer: "C", evidence: "in which plants grow with their roots in channels of circulating water to which nutrients have been added." },
            { n: 21, answer: "B", evidence: "but they rely on pumps and therefore on a continuous supply of electricity." },
            { n: 22, answer: "F", evidence: "which allows production all year round and can capture heat that would otherwise escape through the roof of the building beneath." }
          ]
        },
        {
          type: "matchfeatures",
          range: [23, 26],
          instructions: [
            "Look at the following statements (Questions 23-26) and the list of people below.",
            "Match each statement with the correct person, A-D.",
            "Write the correct letter, A-D, in boxes 23-26 on your answer sheet."
          ],
          optionsTitle: "List of People",
          options: [
            { letter: "A", text: "Delphine Marchand" },
            { letter: "B", text: "Kwame Boateng" },
            { letter: "C", text: "Anneliese Vogt" },
            { letter: "D", text: "Rafael Ortega" }
          ],
          questions: [
            { n: 23, text: "Rooftop farms could only ever meet a small fraction of a city's demand for food.", answer: "D", evidence: "the roofs would supply under three per cent of the vegetables its residents eat, and none of their grain, oil or protein." },
            { n: 24, text: "Supporting rooftop farms costs less than enlarging underground pipes.", answer: "C", evidence: "The payments are a cheaper way of reducing the load on the drainage network than digging up the streets to lay larger pipes." },
            { n: 25, text: "Only a minority of rooftop farms make enough from their produce to cover their costs.", answer: "A", evidence: "examined the accounts of forty rooftop farms in Europe and North America and found that fewer than half covered their costs from the sale of produce alone." },
            { n: 26, text: "A rooftop farm should be assessed as part of the building rather than as agriculture.", answer: "B", evidence: "the fairest way to judge such a farm is as a piece of building infrastructure that happens to grow food" }
          ]
        }
      ]
    },
    {
      number: 3,
      title: "Who is to blame when nobody is driving?",
      subtitle: "",
      wordCount: 1000,
      lettered: false,
      paragraphs: [
        "Around 1.2 million people die on the world's roads every year, and in roughly nine crashes out of ten the cause is a human being: distracted, tired or drunk. The promise of the autonomous vehicle is that removing the driver removes the error. Whether or not that promise is kept, the technology introduces a new difficulty. When a machine makes a decision that results in harm, the ordinary way of assigning responsibility, which is to identify the person who acted carelessly, has no obvious object. Much of what has been written about it, I shall argue, has concentrated on a question that is vivid but misleading, while the questions that will actually determine whether these vehicles do more good than harm have been neglected.",
        "The vivid question is a variant of the trolley problem, a thought experiment in which a runaway vehicle will kill five people unless it is diverted onto a track where it will kill one. Transferred to the road, it asks what a self-driving car should do when a collision is unavoidable: swerve into a wall and kill its occupant, or continue and kill two pedestrians? An online survey run by the Moral Vehicle project gathered tens of millions of responses. Most respondents thought a car should minimise the total number of deaths, and most said they would not buy a car programmed to sacrifice its passengers. For several years no discussion of autonomous vehicles was complete without this paradox.",
        "Three objections have been raised, and all three are sound. The first is that the dilemma almost never occurs. A vehicle facing two certain outcomes and no third option has already failed, because a competently designed system would have slowed down long before the choice arose. The morally significant decisions are not the dramatic ones but the routine ones: how fast to take a blind corner, how much distance to leave behind a cyclist. These settings determine how much risk the vehicle imposes on everyone around it, and they are made quietly, by engineers, with no public debate. The second objection is that the dilemma assumes a certainty that no sensor possesses. A real vehicle does not know that there are two pedestrians ahead; it assigns probabilities to shifting interpretations, and acting well under uncertainty bears little resemblance to a choice between fixed outcomes. The third objection, pressed most forcefully by the philosopher Ingrid Lauritsen, is that the trolley framing invites engineers to select a single moral rule and write it into the software, when the prior question is who has the authority to choose. It turns a collective decision into a technical specification. I accept all of this, with one qualification. Manufacturers long denied that their vehicles made anything resembling an ethical choice; the trolley debate, for all its unreality, forced them to concede that they do.",
        "The second strand of the literature concerns what the ethicist Matthias Kroll named the responsibility gap. The engineer cannot foresee every situation the software will meet; the owner was not driving; the machine cannot meaningfully be punished. Nobody, it seems, has both the control and the knowledge that responsibility normally requires. Some writers conclude that autonomous vehicles should not be allowed on public roads until this gap is closed. I think this exaggerates the novelty of the problem. Societies already live with harms caused by systems too complex for any individual to oversee: aircraft, medicines, power grids. They cope through product liability, regulation, and insurance that compensates the injured without first establishing fault. Several countries have applied the same logic, making the manufacturer liable for whatever happens while the car is driving itself. Far from leaving a gap, this improves on the present arrangement. A company that bears the cost of every crash has a powerful incentive to prevent crashes, whereas the threat of prosecution has never made drivers appreciably safer. The feeling that someone must be found to blame is real, but it is a psychological need rather than a requirement of justice. What the injured need is compensation, and what everyone else needs is for the next injury not to happen.",
        "The questions that deserve attention are duller and harder. The first is how safe is safe enough. Two standards have been proposed. One would permit a system once it is demonstrably safer than the average human driver; the other would require it to match the best human drivers. The first would license a technology that still kills thousands of people a year, though fewer than it saves. The second would delay deployment by decades, at the cost of every life that deployment would have spared. The first is, I believe, defensible in principle and unattainable in practice, because deaths caused by machines are not counted in the same ledger as deaths caused by people. A single fatal crash attributed to software receives more scrutiny than a hundred caused by drivers on the same day. The second question is transparency. A regulator cannot judge a system it is not permitted to examine, and manufacturers treat their decision rules as trade secrets. A vehicle allowed on public roads should have its rules open to independent audit, as the trial data for a new medicine are, which does not require that the code itself be published. The third question is distribution. A system tuned to protect its occupants transfers risk to pedestrians and cyclists, who have not consented to it and gain nothing from it. Regulators should insist that no group of road users faces greater danger from autonomous vehicles than from human drivers today.",
        "The trolley problem asked whom the car should kill. The better question is what level of risk, distributed in what way, a society is prepared to accept, and who should answer for it. Those are not engineering questions, and legislatures, not laboratories, are where they belong. I expect autonomous vehicles to save a great many lives. The decision about how many, and whose, should not be left to the people who sell them."
      ],
      questionGroups: [
        {
          type: "ynng",
          range: [27, 32],
          instructions: [
            "Do the following statements agree with the claims of the writer in Reading Passage 3?",
            "In boxes 27-32 on your answer sheet, write"
          ],
          legend: [
            ["YES", "if the statement agrees with the claims of the writer"],
            ["NO", "if the statement contradicts the claims of the writer"],
            ["NOT GIVEN", "if it is impossible to say what the writer thinks about this"]
          ],
          questions: [
            { n: 27, text: "Discussion of autonomous vehicles has focused on the issues that matter most.", answer: "NO", evidence: "has concentrated on a question that is vivid but misleading, while the questions that will actually determine whether these vehicles do more good than harm have been neglected." },
            { n: 28, text: "Most people surveyed would be prepared to own a car designed to sacrifice its passengers.", answer: "NO", evidence: "most said they would not buy a car programmed to sacrifice its passengers." },
            { n: 29, text: "The debate about the trolley problem produced at least one worthwhile result.", answer: "YES", evidence: "the trolley debate, for all its unreality, forced them to concede that they do." },
            { n: 30, text: "Autonomous vehicles should be kept off public roads until the question of responsibility is resolved.", answer: "NO", evidence: "Some writers conclude that autonomous vehicles should not be allowed on public roads until this gap is closed. I think this exaggerates the novelty of the problem." },
            { n: 31, text: "Holding manufacturers liable for crashes will increase the price of autonomous vehicles.", answer: "NOT GIVEN", evidence: "A company that bears the cost of every crash has a powerful incentive to prevent crashes" },
            { n: 32, text: "Some countries will adopt autonomous vehicles more quickly than others.", answer: "NOT GIVEN", evidence: "Several countries have applied the same logic, making the manufacturer liable for whatever happens while the car is driving itself." }
          ]
        },
        {
          type: "mcq",
          range: [33, 36],
          instructions: [
            "Choose the correct letter, A, B, C or D.",
            "Write the correct letter in boxes 33-36 on your answer sheet."
          ],
          questions: [
            {
              n: 33,
              text: "According to the writer, the first objection to the trolley problem is that",
              options: [
                "a car could never identify the people it was about to hit.",
                "the decisions that matter are taken long before any emergency.",
                "human drivers are never faced with such a choice.",
                "no manufacturer would programme a car to harm its occupant."
              ],
              answer: "B", evidence: "The morally significant decisions are not the dramatic ones but the routine ones: how fast to take a blind corner, how much distance to leave behind a cyclist."
            },
            {
              n: 34,
              text: "Ingrid Lauritsen criticises the trolley framing because it",
              options: [
                "assumes that engineers understand ethics better than philosophers.",
                "produces rules too complicated to be written into software.",
                "gives technical staff a decision that belongs to society.",
                "ignores the differences between national legal systems."
              ],
              answer: "C", evidence: "when the prior question is who has the authority to choose. It turns a collective decision into a technical specification."
            },
            {
              n: 35,
              text: "The writer believes that the responsibility gap",
              options: [
                "is a genuinely new problem created by autonomous vehicles.",
                "can only be closed by holding the owner of the vehicle responsible.",
                "resembles problems that other complex systems already raise.",
                "will disappear once the public understands how the vehicles work."
              ],
              answer: "C", evidence: "Societies already live with harms caused by systems too complex for any individual to oversee: aircraft, medicines, power grids."
            },
            {
              n: 36,
              text: "Why does the writer think the 'safer than average' standard cannot be achieved in practice?",
              options: [
                "Politicians are unwilling to accept statistical arguments.",
                "Deaths caused by machines attract far more attention than others.",
                "Average human drivers are safer than the figures suggest.",
                "Manufacturers refuse to release their safety data."
              ],
              answer: "B", evidence: "because deaths caused by machines are not counted in the same ledger as deaths caused by people."
            }
          ]
        },
        {
          type: "endings",
          range: [37, 40],
          instructions: [
            "Complete each sentence with the correct ending, A-G, below.",
            "Write the correct letter, A-G, in boxes 37-40 on your answer sheet."
          ],
          options: [
            { letter: "A", text: "would postpone the arrival of the vehicles by many years." },
            { letter: "B", text: "need not mean that the software itself is made public." },
            { letter: "C", text: "should be made by elected bodies rather than by engineers." },
            { letter: "D", text: "gives companies a strong reason to invest in avoiding accidents." },
            { letter: "E", text: "depends on information that no sensor is able to supply." },
            { letter: "F", text: "increases the danger faced by people outside the vehicle." },
            { letter: "G", text: "would satisfy the public's wish to find someone at fault." }
          ],
          questions: [
            { n: 37, text: "Making the manufacturer answerable for crashes", answer: "D", evidence: "A company that bears the cost of every crash has a powerful incentive to prevent crashes" },
            { n: 38, text: "Opening a vehicle's decision rules to independent inspection", answer: "B", evidence: "as the trial data for a new medicine are, which does not require that the code itself be published." },
            { n: 39, text: "A system designed to give priority to its own passengers", answer: "F", evidence: "A system tuned to protect its occupants transfers risk to pedestrians and cyclists, who have not consented to it and gain nothing from it." },
            { n: 40, text: "The choice of how much risk is acceptable", answer: "C", evidence: "Those are not engineering questions, and legislatures, not laboratories, are where they belong." }
          ]
        }
      ]
    }
  ]
});
