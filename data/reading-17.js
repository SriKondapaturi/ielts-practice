// Reading Test 17 — original content
window.READING_TESTS = window.READING_TESTS || [];
window.READING_TESTS.push({
  id: "R17", difficulty: "harder",
  title: "Reading Test 17",
  passages: [
    {
      number: 1,
      title: "Catching the wind",
      subtitle: "How the builders of the Iranian desert cooled their houses without electricity, and why architects are studying their methods again",
      wordCount: 860,
      lettered: false,
      paragraphs: [
        "The city of Yazd lies in the centre of the Iranian plateau, between two deserts, in a region where summer temperatures regularly exceed forty degrees and rain falls on only a handful of days each year. Anyone approaching the old town sees its skyline before anything else: hundreds of slender towers rising above the flat mud-brick roofs, some square and some octagonal, each one pierced near the top by tall openings. These are badgirs, a Persian word usually translated as wind catchers, and for at least six centuries, and quite possibly far longer, they have kept the houses beneath them habitable through the desert summer.",
        "The age of the device is uncertain. Paintings on pottery found in southern Iran, dated to around 4000 BC, show a building with a tower-like structure that some archaeologists interpret as a wind catcher, while others regard it as a watchtower or simply a decoration. The earliest surviving examples are medieval, and written accounts left by travellers of the fourteenth century describe them as already commonplace. Similar towers appear in Egypt, along the coasts of the Arabian Gulf and in parts of Pakistan, and scholars disagree about whether the idea was born in one place and carried along trade routes or was arrived at independently wherever the climate demanded it.",
        "The principle is straightforward, although the execution is subtle. A wind catcher is a tall shaft, usually rising several metres above the roof, which is divided internally by thin brick partitions into between two and eight vertical channels. Near the top, each channel opens through a tall narrow vent in one face of the tower. When a breeze strikes the tower, air is forced down the channel whose vent faces the wind, and the slightly lower pressure on the sheltered side draws warm air from inside the house up the opposite channel and out. The result is a continuous current through the rooms below even when the wind at street level is barely perceptible. In regions where the wind comes reliably from one direction, towers were built with a single vent facing it; in Yazd, where the wind shifts, the four-sided and eight-sided forms allowed the tower to work whatever the weather was doing.",
        "Moving air is pleasant, but on its own it is not cool, and the wind catcher's real ingenuity lies in what happens to the air on the way down. In the grander houses the shaft descends past the living rooms into a basement, where the air passed over a shallow pool before entering the rooms. The pool was fed by a qanat, one of the underground channels that carry water from the hills to the desert towns, and as the hot dry air crossed the surface, evaporation lowered its temperature by as much as ten degrees. Families spent the hottest hours of the afternoon in the basement for this reason. At night the process reversed. With no wind, the thick walls of the tower, which had absorbed heat all day, warmed the air inside the shaft so that it rose and escaped, drawing cooler night air in through doors and courtyards. By dawn the brickwork had given up its heat, and for the first hours of the morning the tower cooled the incoming air by contact alone.",
        "Houses were not the only buildings to benefit. Wind catchers were fitted to the great domed cisterns, known as ab anbars, in which towns stored their drinking water, keeping it cool enough to drink in midsummer and preventing it from becoming stagnant. They were also attached to the ice houses in which ice, made in shallow trenches on winter nights, was stored under a mound of insulating earth until it was needed in July. The tallest wind catcher ever built, in a garden on the edge of Yazd, stands thirty-three metres high and was raised in the eighteenth century above a pavilion with a fountain at its centre; visitors standing beneath it report a steady downdraught on even the stillest afternoon.",
        "The arrival of electricity in the twentieth century very nearly finished the wind catcher. Air conditioning was cheaper to install than a tower and demanded no skill from the builder, and in Yazd many old houses were abandoned or had their towers bricked up. The revival began in the 1990s, driven less by nostalgia than by the cost of energy. Architects in hot countries started to study the old towers with instruments, measuring air speeds and temperatures, and found that a well-designed example could reduce the energy a building used for cooling by more than half. A visitor centre in a national park in the American state of Utah, completed in 2000, uses towers fitted with pads that are kept wet by pumps, so that air drawn in through them is cooled by evaporation before it falls into the rooms below, and a university campus in the Gulf has a tower forty-five metres high serving an open square. The newest designs add sensors and motorised louvres, but the physics is unchanged, and the engineers responsible for them readily admit that the builders of Yazd, working without instruments of any kind, had understood it perfectly well."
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
            { n: 1, text: "The wind catchers of Yazd are all built to the same design.", answer: "FALSE", evidence: "hundreds of slender towers rising above the flat mud-brick roofs, some square and some octagonal, each one pierced near the top by tall openings." },
            { n: 2, text: "Experts are divided over what the pottery paintings from southern Iran depict.", answer: "TRUE", evidence: "some archaeologists interpret as a wind catcher, while others regard it as a watchtower or simply a decoration." },
            { n: 3, text: "Wind catchers were brought to Egypt by merchants travelling from Iran.", answer: "NOT GIVEN", evidence: "scholars disagree about whether the idea was born in one place and carried along trade routes or was arrived at independently wherever the climate demanded it." },
            { n: 4, text: "A tower with a single vent is suitable for places where the wind direction rarely changes.", answer: "TRUE", evidence: "In regions where the wind comes reliably from one direction, towers were built with a single vent facing it" },
            { n: 5, text: "The water stored in ab anbars was replaced at regular intervals.", answer: "NOT GIVEN", evidence: "keeping it cool enough to drink in midsummer and preventing it from becoming stagnant." },
            { n: 6, text: "Renewed interest in wind catchers in the 1990s was mainly a result of affection for traditional building styles.", answer: "FALSE", evidence: "The revival began in the 1990s, driven less by nostalgia than by the cost of energy." }
          ]
        },
        {
          type: "diagram",
          range: [7, 10],
          instructions: [
            "Label the diagram below.",
            "Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            "Write your answers in boxes 7-10 on your answer sheet."
          ],
          caption: "Cross-section of a traditional house with a wind catcher",
          svg: "<svg viewBox='0 0 640 440' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='13'>" +
            "<line x1='40' y1='300' x2='600' y2='300' stroke='#555' stroke-width='2'/><text x='560' y='294' font-size='11' fill='#555'>ground</text>" +
            "<rect x='200' y='180' width='240' height='120' fill='#f3ede0' stroke='#444' stroke-width='1.5'/>" +
            "<text x='236' y='245' fill='#333'>living rooms</text>" +
            "<rect x='200' y='300' width='240' height='70' fill='#e6dfd0' stroke='#444' stroke-width='1.5'/>" +
            "<rect x='270' y='60' width='80' height='120' fill='#efe9dc' stroke='#444' stroke-width='3'/>" +
            "<line x1='290' y1='60' x2='290' y2='180' stroke='#444' stroke-width='1'/><line x1='310' y1='60' x2='310' y2='180' stroke='#444' stroke-width='1'/><line x1='330' y1='60' x2='330' y2='180' stroke='#444' stroke-width='1'/>" +
            "<rect x='273' y='64' width='14' height='34' fill='#9bb7cc' stroke='#444'/><rect x='293' y='64' width='14' height='34' fill='#9bb7cc' stroke='#444'/><rect x='313' y='64' width='14' height='34' fill='#9bb7cc' stroke='#444'/><rect x='333' y='64' width='14' height='34' fill='#9bb7cc' stroke='#444'/>" +
            "<line x1='280' y1='104' x2='280' y2='172' stroke='#2a6f97' stroke-width='2'/><polygon points='275,170 285,170 280,180' fill='#2a6f97'/>" +
            "<line x1='340' y1='176' x2='340' y2='108' stroke='#c47a12' stroke-width='2'/><polygon points='335,110 345,110 340,100' fill='#c47a12'/>" +
            "<line x1='280' y1='180' x2='280' y2='340' stroke='#2a6f97' stroke-width='1.5' stroke-dasharray='4 3'/><polygon points='275,338 285,338 280,348' fill='#2a6f97'/>" +
            "<rect x='220' y='348' width='80' height='14' fill='#9ec5e8' stroke='#2a6f97'/>" +
            "<line x1='60' y1='350' x2='220' y2='350' stroke='#2a6f97' stroke-width='1.2'/><line x1='60' y1='362' x2='220' y2='362' stroke='#2a6f97' stroke-width='1.2'/><rect x='60' y='351' width='160' height='10' fill='#cfe3f3'/>" +
            "<text x='62' y='344' font-size='11' fill='#2a6f97'>qanat (brings water from the hills)</text>" +
            "<rect x='440' y='250' width='120' height='50' fill='none' stroke='#888' stroke-dasharray='3 3'/><text x='466' y='280' fill='#555'>courtyard</text>" +
            "<line x1='250' y1='40' x2='275' y2='68' stroke='#333'/><text x='196' y='36' fill='#333'>vent</text>" +
            "<line x1='310' y1='120' x2='420' y2='96' stroke='#333'/><text class='gap' data-gap='7' x='426' y='100'>7 ..........</text><text x='426' y='116' fill='#333' font-size='11'>divide the shaft into channels</text>" +
            "<line x1='270' y1='150' x2='200' y2='130' stroke='#333'/><text class='gap' data-gap='10' x='60' y='126'>10 ..........</text><text x='60' y='142' fill='#333' font-size='11'>take in heat by day, give it out at night</text>" +
            "<line x1='440' y1='335' x2='470' y2='335' stroke='#333'/><text class='gap' data-gap='9' x='476' y='339'>9 ..........</text><text x='476' y='355' fill='#333' font-size='11'>used by the family on hot afternoons</text>" +
            "<line x1='240' y1='362' x2='170' y2='400' stroke='#333'/><text class='gap' data-gap='8' x='60' y='404'>8 ..........</text><text x='60' y='420' fill='#333' font-size='11'>air crosses this and is cooled by evaporation</text>" +
            "</svg>",
          questions: [
            { n: 7, answer: ["partitions", "brick partitions", "thin partitions"] },
            { n: 8, answer: ["pool", "shallow pool", "the pool", "a pool"] },
            { n: 9, answer: ["basement", "the basement", "a basement"] },
            { n: 10, answer: ["thick walls", "walls", "the walls", "tower walls", "brickwork"] }
          ]
        },
        {
          type: "notes",
          range: [11, 13],
          instructions: [
            "Complete the notes below.",
            "Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
            "Write your answers in boxes 11-13 on your answer sheet."
          ],
          notesTitle: "Other uses, and the modern revival",
          lines: [
            "Water cisterns (ab anbars)",
            "• wind catchers kept drinking water cool and stopped it becoming [[11]]",
            "Ice houses",
            "• ice made on winter nights and kept under earth until summer",
            "Tallest wind catcher",
            "• near Yazd; [[12]] metres high; built in the eighteenth century",
            "Visitor centre in Utah (2000)",
            "• towers contain pads which [[13]] keep wet; incoming air is cooled by evaporation"
          ],
          questions: [
            { n: 11, answer: ["stagnant"] },
            { n: 12, answer: ["33", "thirty-three"] },
            { n: 13, answer: ["pumps"] }
          ]
        }
      ]
    },
    {
      number: 2,
      title: "The economics of the crowd",
      subtitle: "Handing work to anonymous strangers over the internet has become an industry. Who benefits?",
      wordCount: 945,
      lettered: true,
      paragraphs: [
        "In 2006 a journalist writing about the growing habit of companies handing work to large, anonymous groups of people over the internet coined a word for it: crowdsourcing. The practice it described was already varied. At one end were micro-tasks, jobs lasting a few seconds, such as deciding whether a photograph contained a cat, distributed online to hundreds of thousands of workers and paid a few cents each. At the other were contests in which a firm published a problem, perhaps the design of a logo, and offered a prize to whoever produced the best solution. Between the two lay activities that were not paid at all: volunteers who mapped roads after earthquakes or corrected the entries in online encyclopaedias. What united them was not the type of work but the way it was obtained: through an open call rather than through employment or a contract with a named supplier.",
        "For the organisations issuing the call, the attractions are obvious. The economist Kieran Doyle, who has studied design contests on the platform Ideaforge, describes them as a way of buying search. A firm that hires a single designer pays for one attempt at the problem; a firm that runs a contest receives hundreds of attempts and pays only for the one it chooses. The prize is typically a fraction of what an agency would charge, and the firm bears no cost at all if nothing suitable arrives. Doyle's point is that the saving does not vanish; it is transferred. In the contests he examined, the winner received the prize and the remaining ninety-five per cent or more of entrants received nothing for work that was often considerable. The risk of failure, which an employer normally carries, has been handed to the participants.",
        "Why, then, do people take part? For micro-task workers the answer is largely money. For contests and unpaid projects the picture is more complicated. The behavioural economist Ingrid Halvorsen interviewed several hundred contributors to design contests and volunteer science projects and found that the chance of winning was rarely the main motive. Participants spoke of building a portfolio, learning from the entries of others, enjoying the problem for its own sake and belonging to a community of people who shared their interest. Halvorsen also uncovered a curious effect. When one volunteer project began offering a token payment for each contribution, the amount of work people did fell. A small sum, she argues, changes how a task is understood: what had felt like a gift to a cause came to feel like badly paid labour, and was valued accordingly.",
        "Work obtained from strangers raises an obvious question about quality. The computer scientist Tomasz Rybak has catalogued the methods used by micro-task platforms to answer it. The commonest is redundancy: the same task is sent to several workers, typically three or five, and the answer the majority gives is accepted. Platforms also insert 'gold' questions, whose answers are already known, to measure a worker's accuracy, and keep reputation scores that determine which tasks a worker is offered. Rybak's calculations expose an awkward trade-off. Each additional check raises reliability, but each also costs money, and for tasks that call for judgement rather than simple recognition, he found that the expense of verifying contributions can be greater than the expense of obtaining them in the first place. Beyond a certain point, in other words, it is cheaper to employ someone.",
        "The sharpest criticism of crowdsourcing concerns the people at the bottom of it. The labour economist Adaeze Nwosu tracked the earnings of two thousand micro-task workers over a year by installing software, with their consent, on their computers. The median hourly rate, once the time spent searching for tasks was included, came to less than a third of the legal minimum wage in the countries where most of the workers lived. That search time was the crucial finding: workers spent on average a quarter of their working hours looking for tasks and reading instructions, none of which was paid. Work that a requester rejected was not paid either. Nwosu compares the arrangement to the piecework of nineteenth-century garment workers, who were paid by the finished item, supplied their own tools, and had no claim on anyone when the work dried up.",
        "Such findings have had some effect. Several platforms now display the effective hourly rate a task will pay and refuse to list any that fall below a floor. Taskhive, one of the largest, introduced a system that lets workers rate the requesters who post tasks, so that a company known for rejecting good work without reason finds it hard to attract anyone. A few platforms are owned by the workers themselves and distribute profits among members rather than to shareholders, though these remain small. None of this has transformed the market, but it has made the worst practices harder to sustain.",
        "It is sometimes assumed that artificial intelligence will make the crowd unnecessary. The technology economist Lucia Ferrante argues that the opposite is more likely. Every system that learns to recognise images or speech was trained on examples labelled by people, and as the systems grow more ambitious, the labelling they require grows more demanding: a photograph of a street must now be annotated with every pedestrian, sign and lane marking, work that no algorithm can yet check for itself. The crowd, in Ferrante's view, is not a temporary scaffold to be removed when the building is finished; it is part of the building. The question that remains is the one Doyle and Nwosu raised from different directions: not whether the crowd will go on working, but who will collect the value of what it produces."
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
            "What drives contributors besides money",
            "The commercial logic of asking the crowd",
            "The growth of platforms owned by their workers",
            "A range of activities with one thing in common",
            "The unpaid hours behind the lowest-paid work",
            "Ways of making sure the work can be trusted",
            "Efforts to improve the position of contributors",
            "A future that will still depend on human labour",
            "How companies choose which platform to use"
          ],
          example: { paragraph: "A", answer: "iv" },
          questions: [
            { n: 14, paragraph: "B", answer: "ii" },
            { n: 15, paragraph: "C", answer: "i" },
            { n: 16, paragraph: "D", answer: "vi" },
            { n: 17, paragraph: "E", answer: "v" },
            { n: 18, paragraph: "F", answer: "vii" },
            { n: 19, paragraph: "G", answer: "viii" }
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
            { n: 20, text: "an example of a task that machines cannot yet complete unaided", answer: "G" },
            { n: 21, text: "a comparison between crowdsourcing and a much older way of organising work", answer: "E" },
            { n: 22, text: "a figure for the share of contest entrants who are not paid", answer: "B" },
            { n: 23, text: "a reference to a means by which workers can alert one another to unfair clients", answer: "F" }
          ]
        },
        {
          type: "matchfeatures",
          range: [24, 27],
          instructions: [
            "Look at the following statements (Questions 24-27) and the list of researchers below.",
            "Match each statement with the correct researcher, A-E.",
            "Write the correct letter, A-E, in boxes 24-27 on your answer sheet."
          ],
          optionsTitle: "List of Researchers",
          options: [
            { letter: "A", text: "Kieran Doyle" },
            { letter: "B", text: "Ingrid Halvorsen" },
            { letter: "C", text: "Tomasz Rybak" },
            { letter: "D", text: "Adaeze Nwosu" },
            { letter: "E", text: "Lucia Ferrante" }
          ],
          questions: [
            { n: 24, text: "Checking contributions can cost more than producing them.", answer: "C", evidence: "he found that the expense of verifying contributions can be greater than the expense of obtaining them in the first place." },
            { n: 25, text: "Organisations that run contests pass the risk of failure on to those who enter.", answer: "A", evidence: "The risk of failure, which an employer normally carries, has been handed to the participants." },
            { n: 26, text: "Introducing a small payment reduced how much people contributed.", answer: "B", evidence: "When one volunteer project began offering a token payment for each contribution, the amount of work people did fell." },
            { n: 27, text: "The time workers spend finding work is a large part of their working day.", answer: "D", evidence: "workers spent on average a quarter of their working hours looking for tasks and reading instructions, none of which was paid." }
          ]
        }
      ]
    },
    {
      number: 3,
      title: "The last thing to cross a border",
      subtitle: "Why humour travels so badly, and what its failures reveal",
      wordCount: 1000,
      lettered: false,
      paragraphs: [
        "Of all the things that human beings do together, laughing is among the most universal and the least understood. Infants laugh before they can speak, and no society has ever been described in which laughter is absent. Yet what provokes it varies so greatly from one place to another that the comedy of one country can be an embarrassment in the next. The paradox has occupied philosophers since antiquity and, more recently, psychologists, linguists and translators, whose findings suggest that the question of what is funny is in fact two questions wearing the same clothes.",
        "Three families of theory have dominated the discussion. The oldest holds that we laugh out of a sudden sense of superiority: the fall on the ice is amusing because it is someone else who has fallen. The second treats laughter as the release of energy that has been held in check, which is why jokes so often concern the forbidden. The third, and today the most widely accepted, locates humour in incongruity: a set-up leads the mind in one direction, the punchline reveals that it should have gone in another, and the pleasure lies in the moment of resolution. Each account captures something real, and each has well-known gaps. Superiority cannot explain puns, release cannot explain nonsense verse, and incongruity, as its critics observe, cannot explain why a mismatch is sometimes funny and sometimes merely puzzling or frightening. A more recent proposal attempts to repair the last of these by adding a condition: an incongruity amuses only when it violates some expectation or norm and is at the same time judged to be harmless. A joke that offends has failed the second test; an incongruity that threatens no one, such as a misprint, often fails the first.",
        "The theories share an assumption that deserves examination: that laughter is a response to humour. The linguist Noor Haddad tested it by recording more than a thousand hours of ordinary conversation in four languages and noting every laugh and what preceded it. Fewer than a fifth followed anything that could be described as a joke. The great majority came after remarks that were not funny at all, such as an arrangement to meet on Thursday, and they were produced far more often by the speaker than by the listener. Haddad's conclusion is that laughter, in everyday life, is less a reaction to comedy than a signal of affiliation: a way of indicating that the exchange is friendly and that no offence is intended or taken. The proportions were almost identical across the four languages, which suggests that the signal, at least, is universal.",
        "Whether the humour is universal is a separate matter. The psychologist Benedikt Lorenz collected several thousand jokes submitted by volunteers in more than twenty countries and asked respondents in each country to rate a translated sample from the others. The structures of the jokes proved remarkably portable: the incongruity-and-resolution pattern appeared everywhere, and the same formal devices, such as the list of three with a deflating final item, were recognised and enjoyed by respondents who had never encountered the originating culture. What did not travel was the target. Jokes at the expense of a neighbouring region, a profession or a national habit were rated highly at home and fell flat, or caused offence, abroad, not because respondents failed to understand them but because they lacked the shared knowledge that made the target fair game. Lorenz describes the mechanism of humour as a universal engine running on local fuel.",
        "Even the value placed on humour differs. In most Western societies a sense of humour is counted among the most desirable personal qualities, named in surveys of what people seek in friends and partners more often than intelligence or kindness. The cultural psychologist Mei-Ling Tsao, comparing attitudes in several East Asian and European countries, found that in the societies with a Confucian heritage, humour was more often regarded as a talent belonging to professional performers than as a virtue everyone should cultivate, and a tendency to joke was as likely to be read as a lack of seriousness as a sign of warmth. Tsao is careful to note that people in these societies laughed no less; what differed was the status of being funny, not the capacity to find things so.",
        "It is at the border between languages that these differences become most visible, and the translators of comedy have become its most rigorous students. The translation scholar Rafael Quintero compared the subtitles of forty film comedies in six languages, cataloguing what happened to every joke. Puns, which depend on a coincidence of sound that exists in one language and not another, were almost never rendered literally; a literal version preserves the meaning of the words and loses the joke, which is the one thing the line existed to deliver. Far more often translators used substitution, replacing the pun with an unrelated one that worked in the target language, or compensation, dropping a joke that could not be saved and inserting a new one a few lines later so that the overall density of laughter was maintained. The overriding constraint, Quintero found, was not linguistic but physical: a subtitle has to be read in the few seconds its line is on screen, and a joke that needs explaining has already died.",
        "The practices Quintero documents are sometimes condemned as unfaithful, and in a narrow sense they are. But fidelity to what? A translator who keeps the words of a pun and loses the laugh has preserved the one feature of the line that did not matter. The case of comedy exposes a choice that is present in all translation and usually hidden: between the content of an utterance and its effect. In this respect the failures of humour at the border are instructive rather than embarrassing. They show, more clearly than any laboratory, which part of a joke belongs to the human mind and which part belongs to the room in which it was told."
      ],
      questionGroups: [
        {
          type: "ynng",
          range: [28, 32],
          instructions: [
            "Do the following statements agree with the claims of the writer in Reading Passage 3?",
            "In boxes 28-32 on your answer sheet, write"
          ],
          legend: [
            ["YES", "if the statement agrees with the claims of the writer"],
            ["NO", "if the statement contradicts the claims of the writer"],
            ["NOT GIVEN", "if it is impossible to say what the writer thinks about this"]
          ],
          questions: [
            { n: 28, text: "Each of the three traditional theories accounts for some humour but not all of it.", answer: "YES", evidence: "Each account captures something real, and each has well-known gaps." },
            { n: 29, text: "In Haddad's recordings, most laughter followed something intended to be amusing.", answer: "NO", evidence: "Fewer than a fifth followed anything that could be described as a joke." },
            { n: 30, text: "Lorenz's study involved more participants than any previous survey of humour.", answer: "NOT GIVEN", evidence: "collected several thousand jokes submitted by volunteers in more than twenty countries and asked respondents in each country to rate a translated sample from the others." },
            { n: 31, text: "Translators of comedy receive less recognition than translators of serious literature.", answer: "NOT GIVEN", evidence: "the translators of comedy have become its most rigorous students." },
            { n: 32, text: "The problems of translating comedy reveal which aspects of humour are culturally specific.", answer: "YES", evidence: "They show, more clearly than any laboratory, which part of a joke belongs to the human mind and which part belongs to the room in which it was told." }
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
              text: "What does the writer say about the incongruity theory of humour?",
              options: [
                "It has largely been abandoned in favour of a more recent theory.",
                "It cannot account for the fact that some mismatches are not amusing.",
                "It explains verbal jokes better than it explains physical comedy.",
                "It was the first of the three theories to be proposed."
              ],
              answer: "B", evidence: "incongruity, as its critics observe, cannot explain why a mismatch is sometimes funny and sometimes merely puzzling or frightening."
            },
            {
              n: 34,
              text: "What did Lorenz's research reveal about jokes from other countries?",
              options: [
                "Those with a local target were usually misunderstood by foreign respondents.",
                "They were enjoyed only by respondents who knew the culture they came from.",
                "Their form was shared across cultures but their subject matter was not.",
                "Respondents generally preferred them to the jokes of their own country."
              ],
              answer: "C", evidence: "What did not travel was the target."
            },
            {
              n: 35,
              text: "According to Tsao, in the societies with a Confucian heritage that she studied,",
              options: [
                "people laughed less frequently than people in Europe.",
                "being amusing was seen as a skill for specialists rather than a quality for all.",
                "a sense of humour was valued as highly as intelligence.",
                "a habit of joking was taken as evidence of a warm character."
              ],
              answer: "B", evidence: "humour was more often regarded as a talent belonging to professional performers than as a virtue everyone should cultivate"
            },
            {
              n: 36,
              text: "What is the writer's view of translators who replace one joke with another?",
              options: [
                "They are being unfaithful and should do so as little as possible.",
                "They are keeping what mattered most about the original line.",
                "They are justified in subtitles but not in other kinds of translation.",
                "They are proving that humour cannot cross between languages."
              ],
              answer: "B", evidence: "A translator who keeps the words of a pun and loses the laugh has preserved the one feature of the line that did not matter."
            }
          ]
        },
        {
          type: "summary-box",
          range: [37, 40],
          instructions: [
            "Complete the summary using the list of words, A-H, below.",
            "Write the correct letter, A-H, in boxes 37-40 on your answer sheet."
          ],
          summaryTitle: "Quintero's study of subtitled comedy",
          text: "Quintero examined what happened to the jokes in forty comedies when they were subtitled. He found that translators hardly ever attempted a [[37]] rendering of a pun, since this keeps the words but loses the humour. Instead they generally relied on [[38]], putting a different pun in place of the original, or on [[39]], removing a joke that could not be rescued and adding a new one shortly afterwards. The most important limitation on what translators could do was [[40]], because viewers have only a moment in which to read each line.",
          options: [
            { letter: "A", text: "compensation" },
            { letter: "B", text: "dialogue" },
            { letter: "C", text: "explanation" },
            { letter: "D", text: "literal" },
            { letter: "E", text: "omission" },
            { letter: "F", text: "rhythm" },
            { letter: "G", text: "substitution" },
            { letter: "H", text: "time" }
          ],
          questions: [
            { n: 37, answer: "D", evidence: "were almost never rendered literally; a literal version preserves the meaning of the words and loses the joke" },
            { n: 38, answer: "G", evidence: "Far more often translators used substitution, replacing the pun with an unrelated one that worked in the target language" },
            { n: 39, answer: "A", evidence: "or compensation, dropping a joke that could not be saved and inserting a new one a few lines later" },
            { n: 40, answer: "H", evidence: "The overriding constraint, Quintero found, was not linguistic but physical: a subtitle has to be read in the few seconds its line is on screen" }
          ]
        }
      ]
    }
  ]
});
