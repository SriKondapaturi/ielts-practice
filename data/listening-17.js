// Listening Test 17 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L17", difficulty: "harder",
  title: "Listening Test 17",
  parts: [
    {
      number: 1,
      intro: "You will hear a woman phoning a café to ask about a weekly language exchange evening.",
      speakers: { M: { name: "Café organiser", gender: "male" }, W: { name: "Ines", gender: "female" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "M", t: "Good morning, the Lantern Café, Stefan speaking." },
        { s: "W", t: "Oh, hello. I saw a poster in the library about a language exchange evening at your café, and I wondered if you could tell me a bit more about it." },
        { s: "M", t: "Of course. I run it, actually, so you've got the right person. It's a very relaxed evening. People sit at tables according to the language they want to practise, and halfway through we swap round so everyone gets a turn speaking and a turn helping. Can I take your name, and then I'll put you on our mailing list so you get the weekly reminder?" },
        { s: "W", t: "Yes, it's Ines Pelham." },
        { s: "M", t: "Ines, like the Spanish name? I-N-E-S?" },
        { s: "W", t: "That's it, no accent. And the surname is P-E-L-H-A-M." },
        { s: "M", t: "P-E-L-H-A-M. Lovely. And which language are you hoping to practise? Most people come for Spanish, that's by far the biggest table, and we've usually got Italian and French as well." },
        { s: "W", t: "Actually it's Portuguese I'm after. I'm moving to Lisbon for work next year, and I've been doing an online course, but I've never actually spoken to anyone. I can offer German in return, I grew up in Hamburg." },
        { s: "M", t: "Portuguese. We do have a Portuguese table, it's small, four or five people, but two of them are native speakers from Brazil, so you'll get plenty of practice. And German speakers are always wanted, so that's a good swap." },
        { s: "W", t: "That sounds perfect. And which evening is it? The poster said Tuesday, I think." },
        { s: "M", t: "Ah, that poster's out of date, I'm afraid. It was Tuesdays for the first year, but the café started doing a quiz night on Tuesdays, which got a bit noisy, so since January we've been on Wednesdays." },
        { s: "W", t: "Wednesday. That's actually better for me." },
        { s: "M", t: "Good. The café closes to the public at six on Wednesdays, and we open the doors for the exchange at seven, but don't rush, because people drift in and nothing really starts until half past seven. That's when I ring a bell and we go to the tables." },
        { s: "W", t: "So half past seven is the real start." },
        { s: "M", t: "Exactly. And it runs until about nine thirty, though people often stay on." },
        { s: "W", t: "And is there a charge?" },
        { s: "M", t: "There is, I'm afraid. It used to be free, but we have to pay for the room now. It's 4 pounds an evening, which includes a hot drink. Or if you think you'll come regularly, you can buy a card for ten evenings for 30 pounds." },
        { s: "W", t: "I'll start with paying 4 pounds a time and see how it goes." },
        { cue: "continue", range: [6, 10] },
        { s: "M", t: "Now, can I take a phone number? If a session is ever cancelled, I text everyone rather than emailing, because people don't check email on the day." },
        { s: "W", t: "Sure. It's 0-7-7-2-2, 5-1-6, 3-4-8. Sorry, no, I always get the last bit wrong, it's 3-8-4. 0-7-7-2-2, 5-1-6, 3-8-4." },
        { s: "M", t: "5-1-6, 3-8-4. Got it. When would you like to come for the first time? This week's session is tomorrow, but I'd suggest the following one, because tomorrow we've got a film crew from the local news coming in and it'll be chaotic." },
        { s: "W", t: "Then let's say the week after. What date would that be?" },
        { s: "M", t: "Let me look. So that's the 7th of March. Oh, hang on, no. The 7th is the week the café is closed for redecoration, so there's no session that week at all. The next one after that is the 14th of March." },
        { s: "W", t: "The 14th, fine. I'll put that in my diary. And where exactly are you? I've only seen the poster." },
        { s: "M", t: "We're on Mill Street, number 22. If you're coming from the station, go past the market square and it's the second turning on your left. We're right next to the bookshop, and there's a green sign." },
        { s: "W", t: "Mill Street, M-I-L-L, I assume." },
        { s: "M", t: "That's right." },
        { s: "W", t: "Do I need to bring anything? A dictionary, or a notebook?" },
        { s: "M", t: "You don't need a dictionary, everybody just uses their phones for that. Some people bring a notebook, which is up to you. The one thing we do ask everyone to bring on their first evening is a photo. Anything you like, your home town, your family, a holiday. It gives the table something to talk about, because the first ten minutes can be awkward otherwise." },
        { s: "W", t: "A photo. I can manage that. One last thing, is it in the main café, or somewhere else?" },
        { s: "M", t: "In the summer we use the garden, but at this time of year we're in the room upstairs, above the café. It's quieter, and we can push the tables together. Just come in through the main door and the stairs are on your right." },
        { s: "W", t: "Upstairs. Thanks very much, Stefan. I'll see you on the 14th." },
        { s: "M", t: "Look forward to it. Bye now." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "The Lantern Café – Language exchange evening",
          lines: [
            "Example   How the evening works:   people sit at tables by language and swap halfway",
            "Caller's details",
            "• Name: Ines [[1]]",
            "• Wants to practise: [[2]] (can offer German)",
            "The evening",
            "• Day: [[3]]",
            "• Conversation starts at: [[4]] p.m.",
            "• Cost: £[[5]] per evening (includes a hot drink)",
            "• Mobile number for cancellation texts: 07722 [[6]]",
            "• Date of first visit: [[7]] March",
            "Getting there",
            "• Address: 22 [[8]] Street, next to the bookshop",
            "• First evening: bring a [[9]]",
            "• In winter the group meets [[10]]"
          ],
          questions: [
            { n: 1, answer: ["pelham"] },
            { n: 2, answer: ["portuguese"] },
            { n: 3, answer: ["wednesday", "wednesdays"] },
            { n: 4, answer: ["7.30", "7:30", "730"] },
            { n: 5, answer: ["4", "four"] },
            { n: 6, answer: ["516384"] },
            { n: 7, answer: ["14", "14th", "fourteenth"] },
            { n: 8, answer: ["mill"] },
            { n: 9, answer: ["photo", "photograph", "picture"] },
            { n: 10, answer: ["upstairs"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a radio presenter talking about the opening weekend of a new community garden.",
      speakers: { P: { name: "Presenter", gender: "female" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "P", t: "Now, if you've walked along Foundry Lane in the last year, you'll have seen the hoardings come down and something green appear behind them. That's the new Foundry Lane Community Garden, and this weekend it opens to the public for the first time. I went down yesterday to have a look, and I want to tell you what to expect, because there's a lot going on over the two days." },
        { s: "P", t: "First, a bit of background. A lot of people assume the site was part of the old railway, because the line used to run just behind it, and others have told me it was a builder's yard. In fact, it was neither. For forty years it was the car park for the shoe factory next door, and when the factory closed in 2009 the car park was simply locked up and left. Nothing grew there except weeds through the tarmac, and clearing that tarmac was the first and hardest job." },
        { s: "P", t: "That clearing was done almost entirely by volunteers, and the project was very nearly abandoned twice for lack of money. The council owns the land and has leased it to the garden for a nominal rent, and several local businesses donated timber and paving. But the bulk of the money, the money that paid for the drainage, the water supply and the professional landscaping, came from a lottery grant that was finally confirmed last spring. Without that, the committee told me, they'd still be looking at tarmac." },
        { s: "P", t: "So, the weekend. Saturday is the official opening, and the ceremony is at eleven. There had been talk of getting Marianne Fell, the television gardener, to open it, since she grew up two streets away, but she's filming abroad and sent her apologies and a very generous cheque. The mayor will be there and will make a short speech. But the ribbon itself will be cut by a ten-year-old called Ollie Pratt from Foundry Lane Primary, whose drawing won the competition to design the garden's sign, and I think that's exactly as it should be." },
        { s: "P", t: "Sunday is the practical day, with workshops on growing vegetables in small spaces and a children's planting session in the afternoon. You don't need to bring tools, the garden has a shed full of them, and there's no need to bring food, because the café will be serving soup and cake all day at very reasonable prices. What they would like you to bring, if you have any, is seeds. There's a seed swap table running all day on Sunday, so if you've got half a packet of something left over from last year, bring it along and take something different home." },
        { cue: "continue", range: [15, 20] },
        { s: "P", t: "Let me describe the layout, because it's bigger than you'd think from the street. You come in through the gate on Foundry Lane, which is at the bottom of the plan, and the main path runs straight ahead of you from the gate right up to the top of the site. Along the whole of the left-hand side is the old factory wall, which they've kept, and there's a pond in the middle of the garden, roughly halfway up the main path. In the top right-hand corner is the café, which is in the only part of the factory still standing." },
        { s: "P", t: "As you come in through the gate, immediately on your left, you'll smell it before you see it, is the herb garden. It's a set of raised beds with rosemary, thyme, mint and so on, and visitors are welcome to pick a sprig or two." },
        { s: "P", t: "The compost area is against the factory wall, about halfway along it. If you stand at the pond and look directly left towards the wall, that's it, a row of wooden bins. It's deliberately in the shade so that it stays damp." },
        { s: "P", t: "Now, the beehives. These caused a lot of discussion, and in the end they were put as far from the gate as possible, right up in the top left-hand corner where the factory wall ends. There's a low fence around them, and I'm told the bees have been no trouble at all." },
        { s: "P", t: "The orchard, which at the moment is twelve very small apple and pear trees, is on the right-hand side of the main path, in the space between the pond and the café. Give it ten years and it'll be the best part of the garden." },
        { s: "P", t: "People keep asking me about the large green building over on the right-hand edge, by the fence, level with the pond. That is not the toilets, it's the rainwater tank, which collects water off the café roof. The toilets are in the small brick building on your right as you come in through the gate, just inside the entrance, opposite the herb garden." },
        { s: "P", t: "And finally the tool store, which is where the Sunday workshops will start. That's at the very top of the main path, where the path ends, just to the left of the café. The volunteers will be there from ten on Sunday handing out gloves and trowels. So, Foundry Lane Community Garden, this Saturday and Sunday, free entry, and do go." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "Before it became a garden, the site was used as", options: ["part of a railway.", "a factory car park.", "a builder's yard."], answer: "B" },
            { n: 12, text: "Most of the money for the garden came from", options: ["the local council.", "nearby businesses.", "a lottery grant."], answer: "C" },
            { n: 13, text: "Who will cut the ribbon at the opening ceremony?", options: ["a television gardener", "the mayor", "a local schoolchild"], answer: "C" },
            { n: 14, text: "What are visitors asked to bring on Sunday?", options: ["gardening tools", "seeds", "food to share"], answer: "B" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Foundry Lane Community Garden",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f4f3ec' stroke='#555'/>" +
            "<line x1='28' y1='28' x2='28' y2='392' stroke='#8a6d3b' stroke-width='8'/><text x='36' y='300' font-size='11' fill='#6b5330' transform='rotate(-90 36,300)'>OLD FACTORY WALL</text>" +
            "<text x='560' y='46' font-size='12' fill='#555'>N</text><line x1='566' y1='70' x2='566' y2='52' stroke='#555' stroke-width='2'/><polygon points='561,54 571,54 566,44' fill='#555'/>" +
            "<ellipse cx='310' cy='215' rx='58' ry='36' fill='#cfe3ee' stroke='#555'/><text x='292' y='220'>POND</text>" +
            "<rect x='270' y='362' width='80' height='28' fill='#fff' stroke='#555'/><text x='290' y='381' font-size='12'>GATE</text>" +
            "<text x='255' y='408' font-size='11' fill='#555'>FOUNDRY LANE</text>" +
            "<path d='M310 362 L310 262' stroke='#999' stroke-dasharray='4 3' fill='none'/><path d='M310 168 L310 70' stroke='#999' stroke-dasharray='4 3' fill='none'/>" +
            "<rect x='470' y='40' width='110' height='70' fill='#e8dfcf' stroke='#555'/><text x='505' y='80'>CAFÉ</text>" +
            "<rect x='380' y='320' width='80' height='45' fill='#fff' stroke='#555'/><text x='414' y='348' font-weight='bold'>A</text>" +
            "<rect x='160' y='320' width='80' height='45' fill='#fff' stroke='#555'/><text x='194' y='348' font-weight='bold'>B</text>" +
            "<rect x='50' y='185' width='100' height='60' fill='#fff' stroke='#555'/><text x='94' y='220' font-weight='bold'>C</text>" +
            "<rect x='490' y='185' width='90' height='60' fill='#fff' stroke='#555'/><text x='529' y='220' font-weight='bold'>D</text>" +
            "<rect x='50' y='45' width='110' height='70' fill='#fff' stroke='#555'/><text x='99' y='85' font-weight='bold'>E</text>" +
            "<rect x='260' y='30' width='100' height='40' fill='#fff' stroke='#555'/><text x='304' y='56' font-weight='bold'>F</text>" +
            "<rect x='400' y='120' width='70' height='45' fill='#fff' stroke='#555'/><text x='429' y='148' font-weight='bold'>G</text>" +
            "<rect x='160' y='110' width='80' height='45' fill='#fff' stroke='#555'/><text x='194' y='138' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Herb garden", answer: "B" },
            { n: 16, text: "Compost area", answer: "C" },
            { n: 17, text: "Beehives", answer: "E" },
            { n: 18, text: "Orchard", answer: "G" },
            { n: 19, text: "Toilets", answer: "A" },
            { n: 20, text: "Tool store", answer: "F" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two sociology students, Nadia and Ewan, discussing their survey on students' part-time work with their tutor.",
      speakers: { T: { name: "Tutor", gender: "female" }, N: { name: "Nadia", gender: "female" }, E: { name: "Ewan", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "So, Nadia, Ewan, the survey on part-time work. Let's start at the beginning. I assumed you'd picked it up from my lecture on student finance, but Nadia said that wasn't quite right." },
        { s: "N", t: "No, although the lecture was useful later. There was a news report about student debt that Ewan sent me, and we talked about that, but it wasn't really the trigger." },
        { s: "E", t: "The trigger was Nadia. She's been doing twenty hours a week in a supermarket all through second year, and she kept saying nobody at the university seemed to have any idea how many students were doing the same. So we decided to find out." },
        { s: "T", t: "A good reason. Now, your method. The proposal said an online questionnaire." },
        { s: "E", t: "It did, and we built one and sent the link out through the student union. After two weeks we had thirty-one responses, which was hopeless." },
        { s: "N", t: "So we changed tack. We printed the questionnaire and handed it out at the start of lectures, with permission from the lecturers, and collected the forms at the end. That got us over four hundred in a week. We did think about doing short interviews instead, but there wasn't time." },
        { s: "T", t: "Four hundred is a healthy number. And the headline findings?" },
        { s: "E", t: "About sixty per cent of respondents had a paid job during term. Most of them worked between eight and fifteen hours a week, and retail was the commonest type of job, which is what we expected." },
        { s: "N", t: "What we didn't expect was the grades. We asked people for their average mark from last year. The students working fewer than ten hours a week actually had slightly higher marks than the students who weren't working at all. Above fifteen hours, marks dropped, as you'd predict, but that middle group surprised us." },
        { s: "T", t: "Interesting, though be careful how you interpret it. The students who manage ten hours and keep their grades up may simply be the more organised ones to begin with. Now, I do have one worry about the analysis. How many of your four hundred came from the business school?" },
        { s: "E", t: "Quite a lot. Maybe two thirds." },
        { s: "T", t: "That's my concern. It isn't the size of the sample, four hundred is more than enough for a project like this, and I thought the questions were clear. It's that business students may have a very different pattern of work from, say, nursing or engineering students with long placement hours, and your sample can't tell you about them." },
        { s: "N", t: "That's fair. We went where the big lectures were." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "If you were to do it again, what would you change?" },
        { s: "E", t: "I'd like to include postgraduates. They were left out completely." },
        { s: "N", t: "I'm not sure about that. Their situation's so different, lots of them are funded or working full time, it would muddy the picture. What I'd really want is to run the same survey again in the exam period. We did ours in October, when nobody's under pressure, and I suspect the hours people work change a lot in May." },
        { s: "E", t: "Yes, I agree with that, the timing matters. And the other thing we've both said is that the numbers don't tell you why. We should sit down with maybe fifteen or twenty of the respondents and talk to them properly." },
        { s: "N", t: "Definitely. The questionnaire can't capture why someone chooses a night shift over a daytime one." },
        { s: "T", t: "Would you ask in more detail about the type of job?" },
        { s: "N", t: "We actually had quite a lot on that already, the sector, the hours, how they found it. So I don't think that's where the gap is." },
        { s: "T", t: "Fine. Let's look at what you found about the different types of work, then, because I think that's the strongest part. Start with retail." },
        { s: "E", t: "Retail is where the problems are. Shops set the rota, not the student, and the shifts are often fixed weeks ahead, so the biggest complaint by a long way was shifts that clashed with lectures. Several people said they'd missed the same lecture every week for a term." },
        { s: "T", t: "And hospitality, bars and restaurants?" },
        { s: "N", t: "That was the striking one for age. Among first-years it was easily the most common kind of job, far more than retail. We think it's because it's easy to get without experience. By third year most people had moved out of it, often because of the late nights." },
        { s: "T", t: "Private tutoring?" },
        { s: "E", t: "Small numbers, mostly final-years, but the hourly rate was far above anything else, two or three times what the supermarket pays. Interestingly, hardly anyone found tutoring through an agency. It was nearly all through family friends or neighbours." },
        { s: "T", t: "And the jobs on campus, the library, the student union bar?" },
        { s: "N", t: "Those were the ones people were happiest with, and the reason they gave was the hours. Campus employers build the rota around the timetable, so you can change shifts in exam weeks. They don't pay especially well, but nobody reported a clash." },
        { s: "T", t: "Good. That's a clear section. Get me a draft by the end of the month and we'll look at the statistics together." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "What gave the students the idea for their survey?", options: ["a lecture given by their tutor", "a news report about student debt", "Nadia's own experience of working"], answer: "C" },
            { n: 22, text: "How did the students collect most of their data?", options: ["through an online questionnaire", "by handing out forms in lectures", "by interviewing students"], answer: "B" },
            { n: 23, text: "What surprised the students most about their results?", options: ["how many hours most students worked", "the grades of students working under ten hours a week", "the type of work students most often did"], answer: "B" },
            { n: 24, text: "What is the tutor's main concern about the survey?", options: ["The sample was too small.", "Some questions were unclear.", "Too many respondents came from one department."], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO improvements do Nadia and Ewan agree they would make to their survey?",
          options: [
            "include postgraduate students",
            "ask more detailed questions about the type of job",
            "survey students at a different university",
            "repeat the survey during the exam period",
            "interview some of the respondents"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["D", "E"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What did the students find out about each type of part-time work?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Findings",
          options: [
            { letter: "A", text: "It pays the highest hourly rate." },
            { letter: "B", text: "It offers the most flexible hours." },
            { letter: "C", text: "It is the most common job among first-year students." },
            { letter: "D", text: "It most often clashes with lectures." },
            { letter: "E", text: "It is usually found through an agency." },
            { letter: "F", text: "It is the most physically tiring." }
          ],
          questions: [
            { n: 27, text: "Retail", answer: "D" },
            { n: 28, text: "Hospitality", answer: "C" },
            { n: 29, text: "Private tutoring", answer: "A" },
            { n: 30, text: "Campus jobs", answer: "B" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about what Antarctic ice cores reveal about the climate of the past.",
      speakers: { L: { name: "Lecturer", gender: "male" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. The instrumental record of climate goes back about a hundred and seventy years, which is nothing. If we want to know what the climate was doing before anyone was measuring it, we need an archive that nature kept for us, and the best one we've found so far is the ice of Antarctica. In this lecture I want to explain how an ice core is obtained, how we read it, what it has told us, and, because every archive has gaps, what it cannot tell us." },
        { s: "L", t: "Let's begin with the drilling. Snow falls on the Antarctic plateau and never melts. Each year's fall is pressed down by the next, and over thousands of years the snow becomes ice, so that at the centre of the continent the ice sheet is more than three kilometres thick, and the deeper you go, the older the ice. To get at it, a team sets up camp on the plateau, often at a site where the ice is thickest and flows least, and lowers a drill. The drill is a hollow tube with cutting teeth at the end, and as it turns it removes a cylinder of ice about ten centimetres across. The core comes up in sections, each roughly three metres long, which are packed in insulated boxes at minus twenty degrees for the journey to the laboratory. One practical problem is that a deep hole in ice does not stay open. The pressure of the ice around it slowly squeezes it shut, so the hole is kept filled with a fluid of about the same density as ice, which holds the walls apart." },
        { s: "L", t: "Once the core is in the laboratory, the first question is how old each part of it is. Near the surface this is surprisingly easy. Summer snow and winter snow look different, because summer snow is coarser and contains more of the fine particles blown in from the surrounding oceans, so when you hold a section of core up to the light you see alternating bands, and you can simply count them downwards, year by year, much as you would count the rings of a tree. Deeper down the layers become thinner and thinner, until they can no longer be distinguished, and then we rely on other markers. The most useful are the layers of ash left by large volcanic eruptions, some of which we can date from historical records or from other sites, and which appear as sharp lines in the core. Below the oldest of those, dating depends on models of how the ice flows and thins, and the uncertainty grows." },
        { s: "L", t: "Now, how do we get a temperature out of a piece of ice? The answer is in the water itself. Oxygen comes in two common forms, a lighter one and a heavier one, and water containing the heavier form evaporates slightly less readily and condenses slightly more readily. The colder the air when the snow formed, the smaller the proportion of heavy oxygen that reaches the plateau. So by measuring that proportion along the core we can reconstruct how cold it was when each layer fell, year after year, for as far back as the core goes." },
        { s: "L", t: "The second thing the ice holds is air. As snow turns to ice, the spaces between the grains close up and trap tiny bubbles of the atmosphere, which are then sealed for as long as the ice survives. Crush a sample in a vacuum, and you can measure directly how much carbon dioxide and methane the air contained at the time. There is a complication. The spaces do not seal at the surface. They close only when the snow has been buried deep enough to turn to solid ice, which at the coldest sites takes decades or even centuries, and during that time the air in the open pores is still mixing with the atmosphere above. So the air in a bubble is always younger than the ice around it, and correcting for that gap is one of the main sources of error in the record." },
        { s: "L", t: "So, what have the cores told us? The longest continuous core yet drilled covers about 800,000 years, which is eight complete cycles of ice ages and warm periods. Through all of that time, the temperature record and the carbon dioxide record rise and fall together. When one goes up, so does the other, and when the climate cools, both come down, which is the clearest evidence we have that the two are linked. Methane follows a similar pattern, and because methane is produced mainly by rotting vegetation in wetlands, its level in the cores tells us how far the world's wetlands expanded or shrank as the climate changed. And the comparison with today is stark. At no point in those 800,000 years did carbon dioxide reach even two thirds of the level in the atmosphere now." },
        { s: "L", t: "Finally, the limits. The first is the bottom of the core. The lowest ice is warmed by heat rising from the bedrock beneath the sheet, and in many places it has melted away, so the very oldest layers have simply gone. The second is geography. Ice cores can only tell us about the places where ice exists, and most of the world's weather happens elsewhere. They say almost nothing directly about the tropics, where most of the sun's energy arrives, and for that we need other archives." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Antarctic ice cores",
          lines: [
            "Drilling",
            "• ice sheet over 3 km thick; drill removes a cylinder of ice in 3-metre sections",
            "• hole is filled with a [[31]] to stop it closing",
            "Dating the layers",
            "• near the surface, annual bands can be counted like the rings of a [[32]]",
            "• deeper down, layers of volcanic [[33]] give fixed dates",
            "Temperature",
            "• worked out from the proportion of heavy [[34]] in the water",
            "Air bubbles",
            "• show past levels of carbon dioxide and methane",
            "• air in a bubble is [[35]] than the surrounding ice",
            "Findings",
            "• longest core covers [[36]] years",
            "• temperature and carbon dioxide have always changed [[37]]",
            "• methane shows the changing size of the world's [[38]]",
            "Limits",
            "• oldest ice at the bottom melted by heat from the [[39]]",
            "• cores give little direct information about the [[40]]"
          ],
          questions: [
            { n: 31, answer: ["fluid"] },
            { n: 32, answer: ["tree"] },
            { n: 33, answer: ["ash"] },
            { n: 34, answer: ["oxygen"] },
            { n: 35, answer: ["younger"] },
            { n: 36, answer: ["800,000", "800000"] },
            { n: 37, answer: ["together"] },
            { n: 38, answer: ["wetlands"] },
            { n: 39, answer: ["bedrock"] },
            { n: 40, answer: ["tropics"] }
          ]
        }
      ]
    }
  ]
});
