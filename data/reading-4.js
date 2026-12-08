// Reading Test 4 — original content
window.READING_TESTS = window.READING_TESTS || [];
window.READING_TESTS.push({
  id: "R4", difficulty: "easy",
  title: "Reading Test 4",
  passages: [
    {
      number: 1,
      title: "The slowest flavour in the world",
      subtitle: "How vanilla is grown, picked and cured by hand",
      wordCount: 910,
      lettered: false,
      paragraphs: [
        "Vanilla is the second most expensive spice on Earth, after saffron, and for most of its history it was also one of the most mysterious. The plant is a climbing orchid, Vanilla planifolia, native to the humid forests of eastern Mexico, where the Totonac people were cultivating it long before the Spanish arrived in the sixteenth century. European gardeners soon obtained cuttings and succeeded in growing healthy vines in heated glasshouses, but for more than two hundred years not a single one of those vines produced a pod. The flowers opened, wilted and fell. The reason, it turned out, was that the orchid depends on a small Mexican bee to carry pollen from one part of the flower to another, and nothing in Europe, or on the Indian Ocean islands where the French had planted it, was able to do the job.",
        "The solution came not from a botanist but from a twelve-year-old boy. In 1841, on the French island of Réunion, an enslaved child named Edmond Albius worked out that the thin membrane separating the male and female parts of the flower could be lifted aside with a wooden needle, after which the two parts could be pressed together with the thumb. The technique took a few seconds per flower and required no equipment beyond a sliver of wood. It spread quickly to the neighbouring island of Madagascar, and it remains, almost unchanged, the way every commercial vanilla flower in the world is pollinated today. No machine has ever been built that can do it.",
        "That single fact explains much about the spice. A vanilla vine is trained up a living support tree, usually one with low branches so that the flowers stay within reach of the grower. The vine takes three years to flower for the first time, and when the flowers do appear they open for a single morning only. A grower must walk the rows every day during the two-month flowering season and pollinate each flower by hand before noon, when it begins to close. A skilled worker can manage between one and two thousand flowers in a morning. Since each flower that is successfully pollinated becomes exactly one pod, and a vine should carry no more than about a dozen pods if the quality is to be good, the grower is also deciding, flower by flower, what the harvest will be.",
        "The pods then take roughly nine months to reach full size, and at this stage they are green, odourless and worth nothing. The famous fragrance does not exist in the living plant. It is produced during a curing process that is long, laborious and still carried out largely as it was in the nineteenth century. Harvest begins when the tip of the pod turns yellow. The pods are picked individually, since on a single vine they ripen at different times, and taken to the curing shed within a day or two.",
        "The first stage is known as killing, because its purpose is to stop the pod from growing and to start the chemical changes that create the flavour. In Madagascar the pods are placed in baskets and plunged into hot water, at around 65 degrees Celsius, for about three minutes. The pods are then drained and immediately wrapped in woollen blankets inside wooden boxes, where they remain for between seven and ten days. This stage, called sweating, keeps the pods warm and damp so that the enzymes released by the killing can act. The pods turn from green to dark brown and begin to give off the first hint of their scent.",
        "Next comes drying, which takes several weeks. Each morning the pods are unwrapped and laid out on racks in the sun for a few hours, then wrapped again before the heat of the afternoon can damage them. Later they are moved to the shade, where they dry more slowly, until they have lost about four-fifths of their original weight and have become flexible and oily. The final stage is conditioning. The dried pods are bundled together and stored in closed trunks lined with waxed paper for anything from three to six months. During this time the flavour deepens and the thin white crystals of vanillin, the principal flavour compound, may form on the surface of the finest pods. From flower to finished spice, the process has taken well over a year.",
        "Madagascar now produces around three-quarters of the world's natural vanilla, almost all of it from small family plots in the north-east of the island. The dependence on a single region makes the price extraordinarily unstable: a cyclone in 2017 destroyed much of the crop, and the wholesale price rose above that of silver, by weight, for a time. High prices in turn bring theft, and many growers harvest their pods early, before they are fully ripe, rather than risk losing them from the vine. Early picking lowers the quality, which depresses the price in the following season, and the cycle begins again. It is not surprising, then, that the great majority of the vanilla flavour consumed in the world is not natural at all. Vanillin can be manufactured cheaply, and most of it is now synthesised from petrochemicals, with a smaller amount produced from the waste liquid of paper mills. Synthetic vanillin is pure and consistent, but the real pod contains more than two hundred other aromatic compounds, which is why cooks who have tasted both are rarely in doubt about which they prefer."
      ],
      questionGroups: [
        {
          type: "flowchart",
          range: [1, 5],
          instructions: [
            "Complete the flow-chart below.",
            "Choose ONE WORD ONLY from the passage for each answer.",
            "Write your answers in boxes 1-5 on your answer sheet."
          ],
          flowchartTitle: "From flower to spice",
          lines: [
            "Flowers open for one morning and are pollinated by hand, using a wooden [[1]] and the thumb.",
            "After about nine months the pods are picked one at a time, when the [[2]] of each pod becomes yellow.",
            "Killing: pods are put into hot [[3]] for around three minutes.",
            "Sweating: pods are wrapped in [[4]] inside wooden boxes for 7-10 days and turn dark brown.",
            "Drying in sun and then shade for several weeks; finally, conditioning in closed [[5]] for 3-6 months."
          ],
          questions: [
            { n: 1, answer: ["needle"] },
            { n: 2, answer: ["tip"] },
            { n: 3, answer: ["water"] },
            { n: 4, answer: ["blankets"] },
            { n: 5, answer: ["trunks"] }
          ]
        },
        {
          type: "tfng",
          range: [6, 10],
          instructions: [
            "Do the following statements agree with the information given in Reading Passage 1?",
            "In boxes 6-10 on your answer sheet, write"
          ],
          legend: [
            ["TRUE", "if the statement agrees with the information"],
            ["FALSE", "if the statement contradicts the information"],
            ["NOT GIVEN", "if there is no information on this"]
          ],
          questions: [
            { n: 6, text: "European glasshouse vanilla plants failed to produce pods because they were kept at the wrong temperature.", answer: "FALSE", evidence: "The reason, it turned out, was that the orchid depends on a small Mexican bee to carry pollen from one part of the flower to another" },
            { n: 7, text: "Edmond Albius received a reward for his discovery.", answer: "NOT GIVEN", evidence: "an enslaved child named Edmond Albius worked out that the thin membrane separating the male and female parts of the flower could be lifted aside with a wooden needle" },
            { n: 8, text: "A vanilla vine produces flowers in its first year of growth.", answer: "FALSE", evidence: "The vine takes three years to flower for the first time, and when the flowers do appear they open for a single morning only." },
            { n: 9, text: "Growers limit the number of pods on each vine in order to maintain quality.", answer: "TRUE", evidence: "a vine should carry no more than about a dozen pods if the quality is to be good" },
            { n: 10, text: "Freshly harvested vanilla pods have no smell.", answer: "TRUE", evidence: "at this stage they are green, odourless and worth nothing. The famous fragrance does not exist in the living plant." }
          ]
        },
        {
          type: "short",
          range: [11, 13],
          instructions: [
            "Answer the questions below.",
            "Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
            "Write your answers in boxes 11-13 on your answer sheet."
          ],
          questions: [
            { n: 11, text: "In which year was hand pollination of vanilla first worked out?", answer: ["1841"] },
            { n: 12, text: "What natural event caused the price of vanilla to rise sharply in 2017?", answer: ["a cyclone", "cyclone"] },
            { n: 13, text: "What is most artificial vanillin made from today?", answer: ["petrochemicals"] }
          ]
        }
      ]
    },
    {
      number: 2,
      title: "The lake that walked away",
      subtitle: "A great inland sea in Central Asia has lost most of its water within a single lifetime. Can any of it be brought back?",
      wordCount: 950,
      lettered: true,
      paragraphs: [
        "On the edge of the town of Kerkul, in the dry steppe of Central Asia, a row of fishing boats lies on its side in the sand. Their paint has long since peeled. When the oldest of them was built, in the late 1950s, the shore of Lake Tashir lay a few hundred metres away and the town's cannery processed thousands of tonnes of fish a year. Today the water is more than sixty kilometres distant. Lake Tashir, once one of the largest inland bodies of water in the world, has lost roughly ninety per cent of its volume and three-quarters of its surface area in sixty years, and what remains is split into several shallow, intensely salty pools.",
        "The cause is not in dispute. The lake has no outlet and is fed by two rivers that rise in the mountains far to the south-east. From the 1960s onwards, central planners diverted most of their flow into a network of canals to irrigate cotton, a crop that requires enormous quantities of water and that was to be grown on an unprecedented scale. The canals were dug through sandy soil without lining, and the hydrologist Aigerim Saduakas has estimated that between a third and a half of the water they carried seeped away before it reached a single field. By the 1980s the larger of the two rivers no longer reached the lake at all in most years. Evaporation from the lake's surface, in a climate where summer temperatures exceed forty degrees, did the rest.",
        "The consequences spread far beyond the water's edge. As the lake shrank, the concentration of salt in it rose from about ten grams per litre to more than a hundred, and the twenty or so commercial fish species died out one after another. Some 40,000 jobs in fishing and processing disappeared. The dry lake bed, meanwhile, became a source of dust. Winds lift an estimated 75 million tonnes of salt and sediment from it each year and carry it hundreds of kilometres to settle on farmland and on the glaciers that feed the rivers, accelerating their melt. The dust also contains residues of the pesticides and fertilisers washed off the cotton fields for decades, and rates of respiratory disease in the surrounding districts are among the highest in the country. Even the climate has changed: without the moderating effect of a large body of water, summers have become hotter and winters colder.",
        "For a long time, the official response was to look for more water somewhere else. In the 1970s and 1980s, engineers drew up a vast scheme to reverse the flow of several rivers in Siberia and bring their water south across two thousand kilometres of desert through a canal wider than most motorways. The plan was studied for over a decade before being abandoned on grounds of cost and the unknown effects on the Arctic Ocean, into which the Siberian rivers naturally drain. In retrospect, the economist Ruslan Temirbekov has argued, the scheme served mainly to postpone harder decisions. As long as a grand solution was on the drawing board, nobody had to consider using less water.",
        "The one measure that has unquestionably worked is modest by comparison. In the 1990s the hydraulic engineer Bolat Nurzhanov proposed giving up on the lake as a whole and saving a part of it. The northern basin, which was still fed by the smaller of the two rivers, was separated from the much larger southern basin by a low earth dam thirteen kilometres long, so that the river's water would no longer drain away across the salt flats to the south. The first dam, built by local labour in 1992, was washed away within a few years, but a permanent concrete structure was completed in 2005 with a loan from an international development bank. The results surprised even its designers. The water level in the northern basin rose by four metres in eight months rather than the ten years predicted, salinity fell to a level at which fish could survive, and within a decade the catch had recovered enough for a processing plant in Kerkul to reopen.",
        "The southern basin, which held the great majority of the original lake, continues to shrink, and few expect it ever to recover. Saving it would require the larger river to flow again, and that river now passes through two countries before reaching the lake. The upstream country wishes to build dams for hydroelectric power and release water in winter, when electricity demand is highest; the downstream country needs the same water in summer for its fields. Negotiations have continued for years with little result, and Saduakas points out that even agreement would not be enough, since the cotton economy around the canals now supports several million people who cannot simply be told to grow something else.",
        "What the lake does offer is a lesson, and it is being applied, slowly, along the rivers that feed it. Farmers on some of the oldest irrigated land have been switching from cotton to wheat and fruit, which use far less water, and lining the main canals with concrete has cut losses on one stretch by half. On the exposed lake bed itself, foresters have planted hundreds of thousands of saxaul, a hardy desert shrub whose roots hold the sand in place and whose branches trap the drifting salt. None of this will bring the fishing boats of Kerkul back to the water. But Nurzhanov, now in his seventies, is not discouraged. 'We proved that a lake can be saved if you are willing to save a smaller one,' he says. 'That is not the lesson anyone wanted. It is the one that turned out to be true.'"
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
            "Why the larger part of the lake cannot be saved",
            "A hugely ambitious plan that came to nothing",
            "Changes in farming and planting that reduce the damage",
            "A town left behind by its lake",
            "How a new industry replaced fishing",
            "Damage to health, jobs and weather",
            "Water taken for a thirsty crop",
            "The success of a smaller target",
            "Predicting how quickly the lake would refill"
          ],
          example: { paragraph: "A", answer: "iv" },
          questions: [
            { n: 14, paragraph: "B", answer: "vii" },
            { n: 15, paragraph: "C", answer: "vi" },
            { n: 16, paragraph: "D", answer: "ii" },
            { n: 17, paragraph: "E", answer: "viii" },
            { n: 18, paragraph: "F", answer: "i" },
            { n: 19, paragraph: "G", answer: "iii" }
          ]
        },
        {
          type: "matchinfo",
          range: [20, 23],
          paragraphsRange: "A-G",
          instructions: [
            "Reading Passage 2 has seven paragraphs, A-G.",
            "Which paragraph contains the following information?",
            "Write the correct letter, A-G, in boxes 20-23 on your answer sheet.",
            "NB You may use any letter more than once."
          ],
          questions: [
            { n: 20, text: "a reference to the effect of dust on the sources of the lake's rivers", answer: "C" },
            { n: 21, text: "an explanation of why a scheme was not completed", answer: "D" },
            { n: 22, text: "a comparison between the lake's former size and that of other lakes", answer: "A" },
            { n: 23, text: "a figure for the increase in the saltiness of the water", answer: "C" }
          ]
        },
        {
          type: "sentence",
          range: [24, 26],
          instructions: [
            "Complete the sentences below.",
            "Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            "Write your answers in boxes 24-26 on your answer sheet."
          ],
          questions: [
            { n: 24, text: "According to Saduakas, much of the water in the canals was lost because they had no ______.", answer: ["lining"] },
            { n: 25, text: "The first dam across the lake, completed in 1992, was made of ______.", answer: ["earth"] },
            { n: 26, text: "The upstream country wants to use the river's water to generate ______.", answer: ["hydroelectric power", "electricity", "power"] }
          ]
        }
      ]
    },
    {
      number: 3,
      title: "Does handwriting still matter?",
      subtitle: "",
      wordCount: 995,
      lettered: false,
      paragraphs: [
        "In 2014, the education authority of one Scandinavian country announced that joined-up handwriting would no longer be compulsory in its primary schools. The hours would be given instead to typing. The decision provoked a reaction out of all proportion to its practical significance. Columnists mourned the loss of a civilised skill; grandparents wrote to newspapers about letters their grandchildren would never be able to read. The argument about whether the pen has a future in a world of screens has been going on for at least two decades, and it is worth asking what, beneath the nostalgia, the evidence actually shows.",
        "The historian Margaret Ellison has pointed out that every new writing technology has been greeted by predictions of mental decline. Plato recorded Socrates' warning that the written word would destroy memory, since people would no longer need to hold anything in their heads. The printing press was accused of cheapening knowledge, the typewriter of making prose mechanical, and the ballpoint pen, when it arrived in classrooms in the 1950s, of ruining children's hands. 'The pattern is so consistent,' Ellison writes, 'that one is tempted to dismiss the whole debate as the anxiety of one generation about the habits of the next.' It is a fair warning. But the fact that earlier fears proved exaggerated does not mean the present ones are.",
        "The strongest case for the pen comes from the psychology laboratory. Anneliese Vogt, a cognitive psychologist at the University of Freiburg, asked two groups of university students to take notes on the same series of lectures, one group using pens and the other laptops. The typists wrote far more, often transcribing the lecturer almost word for word. But when both groups were tested a week later on conceptual questions, those who had written by hand scored significantly higher. Vogt's explanation is that the slowness of handwriting is precisely its advantage. Because it is impossible to record everything, the writer must select, summarise and rephrase, and that processing is where learning happens. When her laptop group was explicitly instructed not to transcribe, they did so anyway. The habit, she concluded, is very hard to break.",
        "A second line of evidence concerns young children learning to read. The neuroscientist Tomas Hagen, working in Oslo, recorded the brain activity of five-year-olds as they learned unfamiliar letters, either by writing them with a pen, by tracing them, or by typing them on a keyboard. Only the children who had formed the letters freehand showed, when they later saw those letters again, the pattern of activity in reading-related regions that is seen in fluent adult readers. Hagen argues that the motor act of producing a shape, with all its variability and imperfection, teaches the brain to recognise that shape in its many forms; pressing a key, which produces an identical letter every time, teaches nothing of the kind. His results have been replicated with older children and with adults learning unfamiliar scripts.",
        "Not every researcher reads the data this way. The education researcher Priya Raman has examined national test results in two countries that cut handwriting instruction after 2010 and found no measurable decline in reading or writing scores over the following decade. In her view the laboratory studies, while sound, measure effects that are real but small and that are swamped in practice by the quality of teaching and the amount of time children spend reading. The economist Daniel Mbeki goes further. He has calculated that a primary pupil in England spends roughly 200 hours learning to form and join letters, and he asks what else might be done with that time. 'We do not teach children to shoe horses,' he observes, 'however elegant the skill.'",
        "Mbeki's comparison is memorable, but it misses the point. Nobody teaches horse-shoeing because nobody needs a shod horse. Handwriting is not valuable because adults will do a great deal of it; most will not. It is valuable because of what the learning of it appears to do to the learner, and here Raman's national test scores are too blunt an instrument. They measure whether children can read and write at twelve. They cannot show whether those children would have read a little more fluently, or remembered a little more of what they were taught, had they spent their early years forming letters with their hands. Hagen's and Vogt's experiments do show that, and until they are contradicted by better experiments rather than by averages, they should carry more weight.",
        "That said, the defenders of handwriting have often argued for the wrong thing. The policy that caused such outrage in 2014 did not abolish handwriting; it abolished the requirement to join letters in a particular style, and there is no evidence whatever that cursive script has any cognitive advantage over printed letters. The hours spent perfecting loops and slopes are indeed, as Mbeki says, hours that could be better used. What matters is that children form letters by hand in their first years of school, and that students of any age are encouraged to take notes with a pen when the purpose is to understand rather than to record. Beyond that, how the letters look is a matter of taste, and taste should not be taught as if it were science.",
        "There is also a danger in the opposite direction. Ellison's historical pattern cuts both ways: if every generation has wrongly feared the new technology, every generation has also wrongly assumed that the old skill would disappear. What is new about the screen is not that it replaces handwriting but that it is so much faster and more convenient that handwriting may simply never be practised enough to become automatic. A skill that is never automatic is never useful. The question for schools, then, is not whether to choose between the pen and the keyboard, since children will certainly need both, but whether to protect the slower tool long enough for it to do its work. On the evidence so far, they should."
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [27, 29],
          instructions: [
            "Choose the correct letter, A, B, C or D.",
            "Write the correct letter in boxes 27-29 on your answer sheet."
          ],
          questions: [
            {
              n: 27,
              text: "What does the writer say about the 2014 decision in the first paragraph?",
              options: [
                "It was copied by several other countries.",
                "It attracted more attention than it deserved.",
                "It was opposed by most teachers.",
                "It was reversed within a few years."
              ],
              answer: "B", evidence: "The decision provoked a reaction out of all proportion to its practical significance."
            },
            {
              n: 28,
              text: "The writer refers to Margaret Ellison's historical pattern in the second paragraph in order to",
              options: [
                "show that fears about new technology have always been correct.",
                "argue that the debate about handwriting is not worth having.",
                "acknowledge a reason for doubting current concerns.",
                "explain why the ballpoint pen was slow to be accepted."
              ],
              answer: "C", evidence: "It is a fair warning. But the fact that earlier fears proved exaggerated does not mean the present ones are."
            },
            {
              n: 29,
              text: "According to Vogt, students who took notes on laptops learned less because they",
              options: [
                "were distracted by other activities on their computers.",
                "produced fewer notes than those using pens.",
                "could not read their notes clearly afterwards.",
                "copied the lecture rather than processing it."
              ],
              answer: "D", evidence: "The typists wrote far more, often transcribing the lecturer almost word for word."
            }
          ]
        },
        {
          type: "mcq-multi",
          range: [30, 31],
          select: 2,
          instructions: [
            "Choose TWO letters, A-E.",
            "Write the correct letters in boxes 30 and 31 on your answer sheet."
          ],
          stem: "Which TWO of the following statements about Tomas Hagen's research are made in the passage?",
          options: [
            "It involved children who already knew the letters being tested.",
            "It compared three ways of learning letters.",
            "It was carried out in more than one country.",
            "Its findings have been confirmed by later studies.",
            "It showed that typing improved children's reading speed."
          ],
          questions: [{ n: 30 }, { n: 31 }],
          answer: ["B", "D"]
        },
        {
          type: "summary",
          range: [32, 35],
          instructions: [
            "Complete the summary below.",
            "Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
            "Write your answers in boxes 32-35 on your answer sheet."
          ],
          summaryTitle: "Doubts about the case for handwriting",
          text: "Priya Raman studied the [[32]] of two countries that reduced handwriting lessons and found no fall in literacy. She accepts that the laboratory findings are genuine but believes their effects are [[33]] compared with the influence of good teaching and time spent reading. Daniel Mbeki estimates that an English primary pupil spends about [[34]] learning handwriting, and he compares the skill to shoeing [[35]], which is no longer taught because it is no longer needed.",
          questions: [
            { n: 32, answer: ["test results", "test scores"] },
            { n: 33, answer: ["small"] },
            { n: 34, answer: ["200 hours", "200"] },
            { n: 35, answer: ["horses"] }
          ]
        },
        {
          type: "ynng",
          range: [36, 40],
          instructions: [
            "Do the following statements agree with the claims of the writer in Reading Passage 3?",
            "In boxes 36-40 on your answer sheet, write"
          ],
          legend: [
            ["YES", "if the statement agrees with the claims of the writer"],
            ["NO", "if the statement contradicts the claims of the writer"],
            ["NOT GIVEN", "if it is impossible to say what the writer thinks about this"]
          ],
          questions: [
            { n: 36, text: "Mbeki's comparison with horse-shoeing is a persuasive argument against teaching handwriting.", answer: "NO", evidence: "Mbeki's comparison is memorable, but it misses the point. Nobody teaches horse-shoeing because nobody needs a shod horse." },
            { n: 37, text: "National test scores are not sensitive enough to detect the benefits of handwriting.", answer: "YES", evidence: "here Raman's national test scores are too blunt an instrument. They measure whether children can read and write at twelve." },
            { n: 38, text: "Joined-up writing is more beneficial to children's thinking than printed letters.", answer: "NO", evidence: "there is no evidence whatever that cursive script has any cognitive advantage over printed letters" },
            { n: 39, text: "Teachers generally prefer to use keyboards in their own work.", answer: "NOT GIVEN", evidence: "The question for schools, then, is not whether to choose between the pen and the keyboard, since children will certainly need both" },
            { n: 40, text: "Schools should ensure that children continue to practise handwriting.", answer: "YES", evidence: "but whether to protect the slower tool long enough for it to do its work. On the evidence so far, they should." }
          ]
        }
      ]
    }
  ]
});
