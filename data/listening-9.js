// Listening Test 9 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L9", difficulty: "standard",
  title: "Listening Test 9",
  parts: [
    {
      number: 1,
      intro: "You will hear a woman phoning a dog-training school to book a course for her puppy.",
      speakers: { M: { name: "Trainer", gender: "male" }, W: { name: "Tessa", gender: "female" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "M", t: "Good morning, Greenacre Dog Training, Gareth speaking. How can I help?" },
        { s: "W", t: "Oh, hello. We've just got a puppy and I'd like to book her onto one of your courses, if there's any space left." },
        { s: "M", t: "Congratulations. Yes, we've still got a few places on the next course. Is it the puppy course you're after, rather than the adult obedience class? We run both." },
        { s: "W", t: "The puppy one, definitely. She's only little." },
        { s: "M", t: "Right. Let me take some details first and then I'll run through what the course involves. Can I start with your name?" },
        { s: "W", t: "It's Tessa Mallory. That's M-A-L-L-O-R-Y." },
        { s: "M", t: "M-A-L-L-O-R-Y. Thank you. And a phone number I can reach you on? We occasionally have to change things at short notice if the weather's really bad." },
        { s: "W", t: "My mobile is best. It's 0-7-8-3-3, 5-1-9, 2-6-4. Oh, sorry, I always do that. It's 2-4-6 at the end, not 2-6-4." },
        { s: "M", t: "So that's 0-7-8-3-3, 5-1-9, 2-4-6." },
        { s: "W", t: "That's it." },
        { s: "M", t: "And your address? We post out a certificate at the end of the course, and the children usually like to put it on the fridge." },
        { s: "W", t: "It's 14 Orchard Road, in Hillbury. Orchard, as in apple trees." },
        { s: "M", t: "14 Orchard Road, Hillbury. Got it. Now tell me about the puppy. What's her name?" },
        { s: "W", t: "She's called Poppy. She's a cocker spaniel, a golden one." },
        { s: "M", t: "Lovely. And how old is she?" },
        { s: "W", t: "She was 12 weeks when we collected her, and that was a fortnight ago, so she's 14 weeks now." },
        { s: "M", t: "14 weeks. That's ideal for the puppy course. We take them from about 10 weeks up to 20, and after that they move up to the adult class, because by then they've got different things to learn." },
        { s: "W", t: "So when does the next course start?" },
        { s: "M", t: "The next one begins on Saturday the 2nd of March... no, hang on, I'm looking at the wrong column. The 2nd is the adult class. The puppy course starts on Saturday the 9th of March, and it runs for six Saturdays in a row." },
        { s: "W", t: "The 9th. I'll put that in the diary." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "And what time is the class?" },
        { s: "M", t: "The puppy class is at half past ten in the morning. We used to run it at 10, but people with young children found that a bit of a rush, so we moved it back half an hour. Each session lasts about 50 minutes." },
        { s: "W", t: "10.30 is fine for us. And where exactly are you? I know Greenacre Farm, but it's quite a big site." },
        { s: "M", t: "We're not in the main yard. When you drive in, follow the track past the farmhouse and you'll see a large barn on your left. The classes are held in the barn, which means we're under cover whatever the weather does. There's parking right outside it." },
        { s: "W", t: "In the barn. Good. And how much is the course?" },
        { s: "M", t: "The six-week puppy course is 95 pounds, and that includes a booklet to take home with all the exercises in it. Oh, actually, one thing. Are you registered with Hillbury Vets, by any chance?" },
        { s: "W", t: "Yes, we are. Poppy had her check-up there last week." },
        { s: "M", t: "Then you qualify for their clients' discount, which takes 10 pounds off. So it's 85 pounds. You can pay on the first morning, or by bank transfer beforehand if you prefer." },
        { s: "W", t: "85. That's fine. Is there anything I need to bring with us?" },
        { s: "M", t: "A few things. Have her on an ordinary lead, not one of the extending ones, because they get tangled round everyone's legs. Bring plenty of small treats, and I do mean small, because she'll be getting a lot of them. And please bring a blanket for her to lie on. The floor of the barn is concrete, so it gets cold, and having her own blanket gives her somewhere to settle between the exercises." },
        { s: "W", t: "Lead, treats and a blanket. Anything else?" },
        { s: "M", t: "Just one more thing, and it's important. She must have had her second vaccination before the first class. The puppies mix very closely, and we can't take any risks. If she's only had the first one, let me know and I'll hold your place for the course after." },
        { s: "W", t: "She had the second one last week, so that's all fine. I'll bring the card from the vet just in case." },
        { s: "M", t: "Perfect. I'll put you down, then, and I'll text you a confirmation this afternoon. See you and Poppy on the 9th." },
        { s: "W", t: "Thanks very much. Goodbye." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Greenacre Dog Training – Course booking",
          lines: [
            "Example   Course:   puppy",
            "Owner",
            "• Name: Tessa [[1]]",
            "• Mobile: 07833 [[2]]",
            "• Address: 14 [[3]] Road, Hillbury",
            "Puppy",
            "• Name: Poppy (cocker spaniel)",
            "• Age: [[4]] weeks",
            "Course details",
            "• Starts: Saturday [[5]] March",
            "• Time: [[6]] a.m.",
            "• Held in the [[7]]",
            "• Cost (with vet's discount): £[[8]]",
            "• Bring: lead, small treats and a [[9]]",
            "• Puppy must have had its second [[10]]"
          ],
          questions: [
            { n: 1, answer: ["mallory"] },
            { n: 2, answer: ["519246"] },
            { n: 3, answer: ["orchard"] },
            { n: 4, answer: ["14", "fourteen"] },
            { n: 5, answer: ["9", "9th", "ninth"] },
            { n: 6, answer: ["10.30", "10:30", "1030"] },
            { n: 7, answer: ["barn"] },
            { n: 8, answer: ["85"] },
            { n: 9, answer: ["blanket"] },
            { n: 10, answer: ["vaccination", "vaccinations", "injection"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear an organiser welcoming visitors to a weekend food festival in a park.",
      speakers: { O: { name: "Organiser", gender: "female" } },
      script: [
        { cue: "look", range: [11, 15] },
        { s: "O", t: "Good morning, everyone, and welcome to the Hollins Park Food Festival. My name's Rowena and I'm one of the organisers. I'll keep this short, because I can see some of you eyeing up the bakery stall already, but there are a few things you'll want to know before you set off round the site." },
        { s: "O", t: "First, a word about where we are. Regular visitors will know that for the last eight years the festival has been held in the market square in the town centre. Some people assumed we'd outgrown it, and it's true that it was getting crowded, but that's not why we've moved. The square is being completely resurfaced this summer and the works won't finish until the autumn, so the council offered us the park instead. We've actually found it suits us rather well, so don't be surprised if we stay." },
        { s: "O", t: "Most of what you'll find here is the same as in previous years. There are about sixty stalls selling cheese, bread, chutneys, honey and so on, there's the cookery demonstration stage, and there's the children's baking tent. What's new this year is the Saturday evening concert. We've got a local band playing from seven until half past nine, and the street food stalls will stay open through the evening. We did consider a cheese-making competition, which a lot of you asked for last year, but we couldn't find enough judges, so perhaps next time." },
        { s: "O", t: "Now, the cookery demonstrations. These are free, and they're included in your festival ticket, so you don't need to pay anything more. But the seating area only holds about eighty people, and last year we had to turn people away, so this year each demonstration has to be booked. Come to the information tent, say which session you want, and they'll give you a wristband. Arriving early won't get you in without one, I'm afraid." },
        { s: "O", t: "A few practical things. Parking. There's no car park in Hollins Park itself, and please don't park on the streets around it, because the residents have been very patient with us and we'd like to keep it that way. The best option is the park-and-ride from the leisure centre on the ring road. Buses run every fifteen minutes and the fare is included in your ticket." },
        { s: "O", t: "And finally, the raffle. There's a raffle tent near the entrance, tickets are two pounds, and the prizes have been donated by the stallholders, so there are some lovely hampers. In previous years the money went to the children's hospital, but this year we've decided that it should go to the town food bank, which has had a very difficult twelve months. So please dig deep." },
        { cue: "continue", range: [16, 20] },
        { s: "O", t: "Right, let me show you where everything is, using the map on the back of your programme. You're standing at the main entrance, at the bottom of the map. The main path runs straight up from the entrance, through the middle of the park, to the lake at the top. The bandstand is in the centre of the park, on the path, and the café, which is open all weekend, is on the right-hand side of the park, about halfway up. Along the left-hand edge of the park there's a line of tall trees." },
        { s: "O", t: "The information tent, where you book your demonstrations and where lost children are taken, is immediately on your right as you come through the entrance. You can't miss it, it's got a large flag on top." },
        { s: "O", t: "The cookery demonstration stage is up by the lake. Walk straight up the main path, past the bandstand, and when you reach the water, the stage is on the left-hand shore of the lake, with the seating facing the water. It's a lovely spot, as long as the ducks behave." },
        { s: "O", t: "The children's area, with the baking tent and the face painting, is in the top left corner of the park, under the trees. We originally planned to put it beside the lake, but with small children and water we thought better of it, so it's tucked right into the corner, where the trees give some shade." },
        { s: "O", t: "The first aid point is right next to the café, in the small white tent between the café and the bandstand. It's staffed all weekend, so if anyone feels unwell, that's where to go." },
        { s: "O", t: "And the street food court, which is where most of you will end up, is in the bottom left of the park. As you come in, turn left instead of going up the path, and it's the large open area between the path and the trees. There are tables and benches there, and that's where the band will be on Saturday evening. Enjoy the festival, everyone." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 15],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "Why is the festival being held in the park this year?", options: ["The usual site had become too small.", "The usual site is being repaired.", "The council asked for it to be moved."], answer: "B" },
            { n: 12, text: "What is new at this year's festival?", options: ["an evening concert", "a cheese-making competition", "a children's baking tent"], answer: "A" },
            { n: 13, text: "Visitors who want to watch a cookery demonstration must", options: ["pay an extra charge.", "reserve a place in advance.", "arrive early at the stage."], answer: "B" },
            { n: 14, text: "The organiser recommends that visitors arriving by car should", options: ["use the park-and-ride service.", "park in the streets near the park.", "use the leisure centre car park and walk."], answer: "A" },
            { n: 15, text: "Money raised by the raffle will be given to", options: ["a children's hospital.", "the stallholders.", "a food bank."], answer: "C" }
          ]
        },
        {
          type: "diagram",
          range: [16, 20],
          instructions: [
            "Label the map below.",
            "Write the correct letter, A-H, next to Questions 16-20."
          ],
          caption: "Hollins Park Food Festival",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f4f6ee' stroke='#555'/>" +
            "<ellipse cx='310' cy='62' rx='110' ry='34' fill='#cfe3ee' stroke='#555'/><text x='292' y='67' font-size='12' fill='#3b6a8f'>LAKE</text>" +
            "<path d='M310 360 L310 96' stroke='#999' stroke-width='3' stroke-dasharray='5 4' fill='none'/>" +
            "<circle cx='310' cy='210' r='26' fill='#fff' stroke='#555'/><text x='268' y='252' font-size='12'>BANDSTAND</text>" +
            "<rect x='270' y='360' width='80' height='30' fill='#fff' stroke='#555'/><text x='275' y='380' font-size='12'>ENTRANCE</text>" +
            "<rect x='480' y='190' width='70' height='40' fill='#fbe9c9' stroke='#555'/><text x='498' y='215' font-size='12'>CAFÉ</text>" +
            "<g fill='#7fa36a' stroke='#3f5e34'><circle cx='40' cy='60' r='10'/><circle cx='40' cy='100' r='10'/><circle cx='40' cy='140' r='10'/><circle cx='40' cy='180' r='10'/><circle cx='40' cy='220' r='10'/><circle cx='40' cy='260' r='10'/><circle cx='40' cy='300' r='10'/><circle cx='40' cy='340' r='10'/></g>" +
            "<text x='28' y='392' font-size='10' fill='#3f5e34'>TREES</text>" +
            "<g font-size='11' fill='#333'><text x='560' y='40'>N</text><line x1='565' y1='46' x2='565' y2='70' stroke='#333'/><polygon points='560,52 565,42 570,52' fill='#333'/></g>" +
            "<rect x='370' y='325' width='60' height='40' fill='#fff' stroke='#555'/><text x='395' y='350' font-weight='bold'>A</text>" +
            "<rect x='480' y='290' width='70' height='45' fill='#fff' stroke='#555'/><text x='510' y='318' font-weight='bold'>B</text>" +
            "<rect x='470' y='70' width='70' height='45' fill='#fff' stroke='#555'/><text x='500' y='98' font-weight='bold'>C</text>" +
            "<rect x='150' y='88' width='60' height='40' fill='#fff' stroke='#555'/><text x='175' y='113' font-weight='bold'>D</text>" +
            "<rect x='58' y='32' width='60' height='40' fill='#fff' stroke='#555'/><text x='83' y='57' font-weight='bold'>E</text>" +
            "<rect x='60' y='220' width='60' height='40' fill='#fff' stroke='#555'/><text x='85' y='245' font-weight='bold'>F</text>" +
            "<rect x='130' y='290' width='120' height='70' fill='#fff' stroke='#555'/><text x='185' y='330' font-weight='bold'>G</text>" +
            "<rect x='380' y='180' width='60' height='40' fill='#fff' stroke='#555'/><text x='405' y='205' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 16, text: "Information tent", answer: "A" },
            { n: 17, text: "Cookery demonstration stage", answer: "D" },
            { n: 18, text: "Children's area", answer: "E" },
            { n: 19, text: "First aid point", answer: "H" },
            { n: 20, text: "Street food court", answer: "G" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two geography students, Sophie and Omar, discussing their survey on commuting habits with their tutor.",
      speakers: { T: { name: "Tutor", gender: "male" }, S: { name: "Sophie", gender: "female" }, O: { name: "Omar", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "So, Sophie, Omar, you've finished collecting the data for your commuting survey. Before we look at the numbers, remind me how you went about it. You decided against an online questionnaire in the end, didn't you?" },
        { s: "S", t: "We did. We'd drafted one, and it would obviously have been much quicker to send out a link and wait. But Omar made the point that online surveys mostly get filled in by people who enjoy filling in surveys, and we'd end up with a lot of students and office workers and almost nobody else." },
        { s: "O", t: "So we stood outside the railway station and the bus station for three mornings and stopped people face to face. It was slower, but we got shift workers, retired people, parents on the school run, the lot. A much broader mix." },
        { s: "T", t: "Good. That's exactly the sort of decision I want to see justified in the write-up. Did you run into any problems collecting the answers?" },
        { s: "O", t: "Fewer than we expected, actually. We'd worried about the weather, but it stayed dry, and very few people refused to stop, which surprised me." },
        { s: "S", t: "The real problem was the questionnaire itself. We'd written twenty questions, and people were happy to start, but by the second page they were looking at their watches and some of them just walked off halfway through. After the first morning we cut it down to twelve questions, and after that almost everyone finished it." },
        { s: "T", t: "Sensible. You'll need to explain that the two sets aren't quite comparable. So what did the results show? Anything you weren't expecting?" },
        { s: "S", t: "A few things. Quite a lot of people drive distances they could easily walk, but we'd guessed that already. The number of cyclists was low, which was no surprise either, given the hills." },
        { s: "O", t: "What really struck us was how many people use two forms of transport for one journey. Driving to the station and then taking the train, or cycling to the bus stop. Nearly a third of our sample did that, and none of the studies we'd read had mentioned it. It made the question 'how do you travel to work' quite hard to answer with a single tick." },
        { s: "T", t: "That's a genuinely interesting finding, and it should probably be the centre of your presentation. Which brings me to the format. How were you planning to present the results?" },
        { s: "S", t: "I wanted to put everything on a map of the town, showing where people travel from and how. Omar thought a written report with tables would be clearer." },
        { s: "T", t: "The map's an attractive idea, but with the time you've got left it would be a huge job, and tables tend to send an audience to sleep. I'd go for a series of simple charts. One chart per question, and let the pictures do the talking." },
        { s: "O", t: "Charts it is, then." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "Now, you asked people what would persuade them to use public transport more. What came out on top?" },
        { s: "O", t: "Two things, by a long way. The first was lower fares. Nearly everyone mentioned the cost, even the people who already use the bus." },
        { s: "S", t: "And the second was reliability. People kept saying they didn't mind waiting fifteen minutes if they knew the bus would come, but they couldn't plan their day around a service that might not turn up at all." },
        { s: "T", t: "What about more frequent services? I'd have expected that to score highly." },
        { s: "S", t: "So did we, but hardly anyone raised it. Safer stations came up with a few of the women we spoke to, but not enough to count. And nobody at all mentioned free parking at stations, which we'd put in as an option." },
        { s: "T", t: "Interesting. Now, I liked the section where you asked each group why they travelled the way they do. Take me through it. Car drivers first." },
        { s: "O", t: "We assumed drivers would say convenience, or that they had no alternative. In fact the overwhelming answer was that it's quicker. Even people who admitted the bus went straight past their house said the car saved them twenty minutes a day." },
        { s: "T", t: "And bus users?" },
        { s: "S", t: "This was a bit depressing. Very few of them chose the bus because they liked it. Most said it was simply the only option they had. They don't drive, or they can't afford a car. Hardly anyone said it was cheap, because fares have gone up so much." },
        { s: "T", t: "Cyclists?" },
        { s: "O", t: "We expected them to talk about fitness, but the thing they mentioned most was that cycling is predictable. One man said he'd been late for work twice in ten years, and both times it was a puncture. They always know exactly how long the journey will take, which isn't true of anything else." },
        { s: "T", t: "And the people who walk?" },
        { s: "S", t: "Health, mostly. Several said they'd been told by a doctor to do more exercise and walking to work was the easiest way to fit it in. A couple mentioned saving money, but it was a long way behind." },
        { s: "T", t: "Good. That's a clear set of contrasts, and it'll make a nice chart in itself. Right, let's talk about how you're going to structure the presentation." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "Why did the students collect their data face to face rather than online?", options: ["They wanted a wider range of respondents.", "It was a faster way of collecting answers.", "Their tutor advised them to do so."], answer: "A" },
            { n: 22, text: "What problem did the students have when collecting the data?", options: ["Many people refused to take part.", "The weather was poor.", "The questionnaire was too long."], answer: "C" },
            { n: 23, text: "What surprised the students most about their results?", options: ["how many people drove short distances", "how many people combined two forms of transport", "how few people cycled to work"], answer: "B" },
            { n: 24, text: "The tutor suggests that the students should present their findings", options: ["on a map of the town.", "in a written report with tables.", "as a set of charts."], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO changes did most respondents say would make them use public transport more?",
          options: [
            "lower fares",
            "more frequent services",
            "more reliable services",
            "safer stations",
            "free parking at stations"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["A", "C"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What was the main reason each group of commuters gave for their choice of transport?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Reasons",
          options: [
            { letter: "A", text: "It is the cheapest option." },
            { letter: "B", text: "It is the only option available to them." },
            { letter: "C", text: "It is the quickest way to travel." },
            { letter: "D", text: "It is good for their health." },
            { letter: "E", text: "It lets them work during the journey." },
            { letter: "F", text: "It always takes the same amount of time." }
          ],
          questions: [
            { n: 27, text: "Car drivers", answer: "C" },
            { n: 28, text: "Bus users", answer: "B" },
            { n: 29, text: "Cyclists", answer: "F" },
            { n: 30, text: "Walkers", answer: "D" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about the history of tea.",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. After water, tea is the most widely consumed drink on the planet, and today I want to trace how a leaf from a bush growing in the hills of south-west China came to be drunk in almost every country in the world. I'll look at its origins, at the trade that spread it, at how the leaf is processed, and finally at how it is consumed today." },
        { s: "L", t: "Let's start in China. Chinese tradition dates the discovery of tea to a legendary emperor nearly five thousand years ago, who was boiling water under a tree when some leaves blew into the pot. The archaeological evidence is more modest, but it does show tea being used at least two thousand years ago. What's interesting is that for a long time people did not drink it for pleasure. The earliest written references describe it as a medicine, taken for tiredness, poor digestion and sore eyes, and it was often boiled up with onion, ginger or salt. It was only gradually that it became a drink to be enjoyed in its own right. By the eighth century tea had become so important that a scholar wrote the first book devoted entirely to it, describing how it should be grown, prepared and served. In this period the leaves were not loose, as we know them. They were steamed, pounded and pressed into solid bricks, which could be stored and transported over long distances, and in some border regions the bricks were so valuable that they were used as money." },
        { s: "L", t: "That brings me to trade. Tea travelled first overland, to Tibet, Mongolia and central Asia, usually exchanged for horses. It reached Europe by sea much later. Portuguese traders encountered it in the sixteenth century but did little with it; the first commercial cargo to arrive in Europe was carried by the Dutch, in the early sixteen hundreds, and for several decades Amsterdam was the centre of the European tea trade. In Britain tea arrived in the middle of the seventeenth century as an expensive novelty, and it stayed expensive, because the government taxed it heavily. By the seventeen hundreds the duty was more than a hundred per cent, and the result was entirely predictable: smuggling on an enormous scale. Historians estimate that for much of the eighteenth century more tea entered Britain illegally than legally, and it was only when the tax was slashed in 1784 that the illegal trade collapsed. Even so, every leaf still came from China, and the British found this dependence increasingly uncomfortable. In the eighteen thirties they began to grow tea in India, and to get the stock they needed, a botanist was sent into the interior of China in disguise, dressed as a Chinese merchant, to obtain plants and seeds and to learn the methods of cultivation. Within fifty years India had overtaken China as the main supplier to Britain." },
        { s: "L", t: "Now, processing. Many people assume that green tea, black tea and oolong come from different plants. They don't. All of them come from the same species, and the difference between them lies entirely in what happens to the leaf after it is picked. The key process is oxidation. When a tea leaf is bruised or broken, enzymes in the leaf react with oxygen in the air, and the leaf darkens, just as a cut apple goes brown. Green tea is made by stopping that reaction almost as soon as it starts. The fresh leaves are heated within hours of picking, either by steaming them, which is the Japanese method, or by tossing them in a hot pan, which is the Chinese method. The heat destroys the enzymes, and the leaf stays green. Black tea is the opposite. The leaves are first left to wither, spread out for several hours so that they lose moisture and become soft. Then they are rolled, which breaks the cell walls and releases the juices, and then they are left in a warm, humid room to oxidise fully until they turn a coppery brown. Only then are they dried. Oolong sits between the two, oxidised partly and then heated to stop the process." },
        { s: "L", t: "Finally, how tea is drunk today. The biggest change of the last century was not in the leaf but in the packaging. The tea bag was invented by accident. In 1908 a tea merchant in New York sent samples to his customers in small silk bags, intending them to be opened. Instead, the customers dropped the whole bag into the pot, found it convenient, and asked for more of the same. Within a few decades bags had replaced loose leaf in most of the English-speaking world. Consumption patterns are not what most people expect, either. Britain is famous for tea, and China grows and drinks more of it than anywhere else in total, but the country that drinks the most per person is neither. It is Turkey, where the average adult gets through several glasses of strong black tea every day. And the fastest-growing forms of tea are not hot at all: iced tea in North America and the sweet milk teas of East Asia now account for a large and rising share of the market." },
        { s: "L", t: "So, in the second half of the lecture I want to look more closely at the plantations themselves, and at the conditions of the people who pick the leaves." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "The history of tea",
          lines: [
            "Origins",
            "• first used in China as a [[31]], not as a pleasant drink",
            "• 8th century: first book about tea; leaves compressed into solid [[32]], which could serve as currency",
            "Trade",
            "• first brought to Europe by sea by the [[33]] in the early 17th century",
            "• Britain: high taxes led to large-scale [[34]] until 1784",
            "• 1830s: a botanist went to China in disguise to get plants and [[35]] for Indian plantations",
            "Processing",
            "• all types of tea come from one plant; the difference is the degree of [[36]]",
            "• green tea: leaves heated soon after picking, by steaming or in a [[37]]",
            "• black tea: leaves withered, then [[38]], then oxidised fully",
            "Modern consumption",
            "• tea bag invented by accident in 1908 – samples sent in bags made of [[39]]",
            "• highest consumption per person: [[40]]"
          ],
          questions: [
            { n: 31, answer: ["medicine"] },
            { n: 32, answer: ["bricks"] },
            { n: 33, answer: ["dutch"] },
            { n: 34, answer: ["smuggling"] },
            { n: 35, answer: ["seeds"] },
            { n: 36, answer: ["oxidation"] },
            { n: 37, answer: ["pan"] },
            { n: 38, answer: ["rolled"] },
            { n: 39, answer: ["silk"] },
            { n: 40, answer: ["turkey"] }
          ]
        }
      ]
    }
  ]
});
