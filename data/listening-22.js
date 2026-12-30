// Listening Test 22 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L22", difficulty: "harder",
  title: "Listening Test 22",
  parts: [
    {
      number: 1,
      intro: "You will hear a man phoning a community arts centre to enrol his daughter in a weekend art club.",
      speakers: { W: { name: "Club coordinator", gender: "female" }, M: { name: "Parent", gender: "male" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "W", t: "Good morning, Ashdown Arts Centre, Maureen speaking." },
        { s: "M", t: "Oh, hello. I'm ringing about the children's art club at the weekend. My daughter's very keen to join. A friend of hers from school already goes." },
        { s: "W", t: "Lovely. Yes, we've still got a few places in the junior group this term, so let me take some details and I'll get her enrolled. Can I start with her name?" },
        { s: "M", t: "It's Edie Hartwell. Edie is E-D-I-E, and the surname is Hartwell, H-A-R-T-W-E-L-L." },
        { s: "W", t: "H-A-R-T-W-E-L-L. Thank you. And how old is Edie? The groups go by age, so I need to get this right." },
        { s: "M", t: "She's eight. Oh, no, hang on, what am I saying, she had her birthday a fortnight ago. She's nine." },
        { s: "W", t: "Nine. So she'll be in the juniors, which is eight to eleven, and that's the group with the spaces, so that works out well. Now, the juniors used to meet on Sunday mornings, and that's probably what your daughter's friend told you." },
        { s: "M", t: "Yes, Sunday, she said." },
        { s: "W", t: "It changed at Christmas, I'm afraid. We lost our Sunday booking for the hall, so the juniors are on Saturday now. Saturday afternoon." },
        { s: "M", t: "Saturday afternoon. That's actually easier for us. What time does it start?" },
        { s: "W", t: "The session's two hours. It starts at half past two and finishes at half past four. There's a group of teenagers in the room in the morning, and it needs a proper clean between the two, which is why we don't start on the hour." },
        { s: "M", t: "So 2.30 until 4.30. And what does it cost?" },
        { s: "W", t: "It's charged by the term rather than by the week. A term is ten sessions, and the fee for the juniors is 45 pounds. The teenage group is 60, because they get through more expensive materials, but for Edie it's 45." },
        { s: "M", t: "45 pounds for ten weeks. That's very reasonable. Do I pay now?" },
        { s: "W", t: "You can pay on her first day, by card or cash, or I can email you a link if you'd rather pay online." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "Now, can I take a contact number? If a session's ever cancelled, for snow or illness or whatever it might be, we send a text on the morning, so a mobile is best." },
        { s: "M", t: "Of course. It's 0-7-8-1-2, 8-1-6, 2-9-0." },
        { s: "W", t: "0-7-8-1-2, 8-1-6, 2-9-0. Thank you. And when would you like her to start? This term began two weeks ago, but we don't mind people joining late, and I'll reduce the fee to allow for it." },
        { s: "M", t: "As soon as possible, really. Could she come this Saturday?" },
        { s: "W", t: "This Saturday's the 17th. Let me just check the diary. Oh, no, the 17th is the one Saturday we're not running, because the hall's being used for a wedding. So the next session is the 24th. Saturday the 24th of January." },
        { s: "M", t: "The 24th. Fine, I'll put that in the calendar. And where exactly are you? I know you're somewhere near the park." },
        { s: "W", t: "That's right. We're on Priory Street, number 8, directly opposite the park gates. But don't come to the front, because the front door's locked at weekends. The entrance for the art club is round the back, through the car park." },
        { s: "M", t: "Priory Street, and go round the back. Got it. Does she need to bring anything? Paints, brushes, that sort of thing?" },
        { s: "W", t: "No, all the materials are provided, that's included in the fee, and she'll get a folder to keep her work in. The one thing she must bring is an apron, or an old shirt of yours, anything she can get paint on. We did have a box of aprons for children who forgot, but they've all walked off." },
        { s: "M", t: "An apron, no problem. And what will they be doing this term?" },
        { s: "W", t: "Each term has a theme. Last term was printing, which the children loved, and this term it's sculpture, so they'll be working with clay and wire and cardboard. Quite messy, hence the apron." },
        { s: "M", t: "She'll love that. Thank you very much for your help." },
        { s: "W", t: "My pleasure. We'll see Edie on the 24th." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Ashdown Arts Centre – Junior Art Club enrolment",
          lines: [
            "Example   Group:   juniors (aged 8 to 11)",
            "Child",
            "• Name: Edie [[1]]",
            "• Age: [[2]]",
            "Sessions",
            "• Day: [[3]] afternoon",
            "• Time: [[4]] to 4.30",
            "• Fee: £[[5]] per term (10 sessions)",
            "Contact and start",
            "• Mobile number: 07812 [[6]]",
            "• First session: [[7]] January",
            "Venue",
            "• 8 [[8]] Street, opposite the park (use the entrance at the back)",
            "• Must bring: an [[9]]",
            "• Theme this term: [[10]]"
          ],
          questions: [
            { n: 1, answer: ["hartwell"] },
            { n: 2, answer: ["9", "nine"] },
            { n: 3, answer: ["saturday", "saturdays"] },
            { n: 4, answer: ["2.30", "2:30", "230", "2.30 pm", "2:30 pm"] },
            { n: 5, answer: ["45", "forty-five"] },
            { n: 6, answer: ["816290"] },
            { n: 7, answer: ["24", "24th", "twenty-fourth"] },
            { n: 8, answer: ["priory"] },
            { n: 9, answer: ["apron"] },
            { n: 10, answer: ["sculpture"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a council officer talking to local residents about a new sports complex which is about to open.",
      speakers: { P: { name: "Council officer", gender: "female" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "P", t: "Good evening, everyone, and thank you for coming out on such a cold night. My name's Alison Pryce and I work for the council's leisure department. As most of you know, the Westfield Sports Complex opens a week on Monday, and I've been asked to come and tell you what's in it, how it was paid for, and what to expect on the opening weekend. Then I'll take you round the plan, so that when you arrive you know where you're going." },
        { s: "P", t: "A word about the site first, because I keep hearing different stories. Quite a few people have told me the complex is on the site of the old hospital. It isn't. The hospital was further up the hill, and there are houses on that land now. Others assume it was the school playing fields, because they back onto it. In fact, the complex stands on what was the bus depot, which closed in 2015 and stood empty behind a fence for six years before the council bought it." },
        { s: "P", t: "Now, the money, since several of you have asked. The total cost came to just under twelve million pounds. The council itself contributed about a quarter of that from its capital budget. A national sports foundation gave us a grant of two million, which paid for the pool. But the largest single share, a little over half of the total, came from the sale of the old leisure centre site on Marsh Lane to a housing developer." },
        { s: "P", t: "On to the opening weekend. Everything will be open from nine on Saturday morning. I should say that the fitness classes will be running at their normal prices from day one, because the instructors are self-employed and need paying, and the car park will be charged at the usual rate, I'm sorry to say. But the swimming pool is free to everyone, all day Saturday and all day Sunday, no booking needed. Just turn up with a towel." },
        { s: "P", t: "That brings me to my one piece of advice. You can book classes and courts online, but you don't have to, and you certainly don't need to get there at dawn. What I would really urge you to do is leave the car at home. The car park holds only eighty vehicles, which will be full by nine on the first morning, and the roads round the depot are narrow. There's a bus every ten minutes from the town centre that stops right outside, and there are covered racks for over a hundred bicycles." },
        { cue: "continue", range: [15, 20] },
        { s: "P", t: "Let me take you round the plan. You come in through the main entrance at the bottom, from Depot Road. Reception is straight in front of you as you walk in. Beyond reception, a wide corridor runs right up the middle of the building to the far end. The swimming pool is in the centre of the building, on the right-hand side of that corridor, and the sports hall takes up the top half of the left-hand side. At the very top of the plan, beyond the end of the building, are the outdoor pitches." },
        { s: "P", t: "So, starting at the entrance. The café is immediately on your right as you come in through the doors, before you reach reception. It has windows onto Depot Road, so people waiting for children can watch for the bus, and it's open to the public whether you're using the facilities or not." },
        { s: "P", t: "Directly opposite the café, on your left as you come in, also before reception, are the changing rooms. That's deliberate: if you've booked online you can go straight in there without queuing at the desk, and from the changing rooms there's a door through to the pool." },
        { s: "P", t: "The crèche, for children under five, is on the left-hand side further up. Go past reception, and it's the room directly below the sports hall, the one that shares a wall with it. There's one more room between the crèche and the changing rooms, which will eventually be a dance studio, but it won't be open until the summer." },
        { s: "P", t: "Now the fitness suite, with the gym equipment. That's on the right of the corridor, beyond the pool. Walk past the pool and it's the next room, between the pool and the top wall of the building, right beside the corridor. Not the room in the far corner, which is the plant room for the pool pumps." },
        { s: "P", t: "The physiotherapy room is tucked behind the pool. It's on the far right of the building, against the outside wall, level with the pool itself, so you reach it by going through the pool area and round the far side." },
        { s: "P", t: "And finally the climbing wall, which I'm told is the tallest in the county. That's straight ahead of you at the very end of the corridor, against the top wall of the building, between the sports hall and the fitness suite, with the doors out to the outdoor pitches on either side of it. So, the Westfield Sports Complex, a week on Monday, and free swimming all opening weekend. I hope to see you there." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "The sports complex has been built on the site of", options: ["a hospital.", "a bus depot.", "school playing fields."], answer: "B" },
            { n: 12, text: "The largest share of the cost was met by", options: ["the council's own budget.", "a grant from a sports foundation.", "the sale of another site."], answer: "C" },
            { n: 13, text: "During the opening weekend, which of the following will be free?", options: ["fitness classes", "swimming", "parking"], answer: "B" },
            { n: 14, text: "What does the speaker advise people to do on the opening weekend?", options: ["book facilities in advance", "arrive as early as possible", "avoid coming by car"], answer: "C" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Westfield Sports Complex",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 440' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<text x='230' y='22' font-size='12' fill='#555'>OUTDOOR PITCHES</text>" +
            "<rect x='20' y='36' width='580' height='370' fill='#f4f3ec' stroke='#555' stroke-width='2'/>" +
            "<text x='561' y='352' font-size='12' fill='#555'>N</text><line x1='566' y1='392' x2='566' y2='362' stroke='#555' stroke-width='2'/><polygon points='561,364 571,364 566,354' fill='#555'/>" +
            "<rect x='290' y='100' width='40' height='230' fill='#e9e5d6' stroke='none'/><text x='300' y='230' font-size='11' fill='#777' transform='rotate(-90 300,230)'>CORRIDOR</text>" +
            "<rect x='40' y='50' width='190' height='150' fill='#e8dfcf' stroke='#555'/><text x='90' y='130'>SPORTS HALL</text>" +
            "<rect x='350' y='150' width='120' height='120' fill='#cfe3ee' stroke='#555'/><text x='392' y='215'>POOL</text>" +
            "<rect x='260' y='330' width='100' height='34' fill='#fff' stroke='#555'/><text x='272' y='352' font-size='12'>RECEPTION</text>" +
            "<rect x='270' y='392' width='80' height='26' fill='#fff' stroke='#555'/><text x='277' y='410' font-size='11'>ENTRANCE</text>" +
            "<text x='270' y='434' font-size='11' fill='#555'>DEPOT ROAD</text>" +
            "<rect x='400' y='340' width='100' height='48' fill='#fff' stroke='#555'/><text x='445' y='370' font-weight='bold'>A</text>" +
            "<rect x='120' y='340' width='100' height='48' fill='#fff' stroke='#555'/><text x='165' y='370' font-weight='bold'>B</text>" +
            "<rect x='50' y='210' width='100' height='44' fill='#fff' stroke='#555'/><text x='95' y='238' font-weight='bold'>C</text>" +
            "<rect x='490' y='56' width='90' height='54' fill='#fff' stroke='#555'/><text x='530' y='88' font-weight='bold'>D</text>" +
            "<rect x='245' y='48' width='110' height='46' fill='#fff' stroke='#555'/><text x='295' y='77' font-weight='bold'>E</text>" +
            "<rect x='490' y='180' width='90' height='54' fill='#fff' stroke='#555'/><text x='530' y='212' font-weight='bold'>F</text>" +
            "<rect x='50' y='272' width='100' height='44' fill='#fff' stroke='#555'/><text x='95' y='300' font-weight='bold'>G</text>" +
            "<rect x='370' y='56' width='100' height='54' fill='#fff' stroke='#555'/><text x='415' y='88' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Café", answer: "A" },
            { n: 16, text: "Changing rooms", answer: "B" },
            { n: 17, text: "Crèche", answer: "C" },
            { n: 18, text: "Fitness suite", answer: "H" },
            { n: 19, text: "Physiotherapy room", answer: "F" },
            { n: 20, text: "Climbing wall", answer: "E" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two environmental science students, Tamsin and Jonas, discussing their research project on food waste in restaurants with their tutor.",
      speakers: { T: { name: "Tutor", gender: "male" }, R: { name: "Tamsin", gender: "female" }, F: { name: "Jonas", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "Right, Tamsin, Jonas, the food waste project. Before we get into the data, remind me how you arrived at the topic. I had a feeling it came out of the sustainability lectures." },
        { s: "R", t: "That's what everyone assumes, and the lectures were useful once we'd started, but no. There was a documentary about supermarket waste that we both watched, and we talked about doing something on that." },
        { s: "F", t: "But what actually decided it was my job. I've worked in a restaurant kitchen every summer since I was sixteen, and I'd been shocked for years by what goes in the bin at the end of a shift. Nobody measures it. So I said, why don't we measure it?" },
        { s: "T", t: "Good. And then you had to find restaurants willing to let you. How did that go?" },
        { s: "R", t: "Slowly. We wrote to twenty-two restaurants and got four. The surprising thing was that it wasn't about time. Most managers said their staff could cope with us being there. It was that they were nervous about what we'd do with the results. Two of them asked outright whether the restaurant would be named." },
        { s: "F", t: "So we promised anonymity in the final report, and that got us the four. Nobody asked to be paid, which I'd half expected." },
        { s: "T", t: "Four is enough for a project at this level. Now, measuring. Your proposal said staff would keep a waste diary." },
        { s: "F", t: "That was the plan, and we tried it for the first two days at the pizza place. It didn't work. In a busy service nobody stops to write anything down, and the sheets came back half empty." },
        { s: "R", t: "So we went back to something simpler. Each evening, after closing, we weighed every bin ourselves, separating preparation waste from plate waste, for seven days at each restaurant. We thought about just counting how many plates came back with food on them, but that tells you nothing about quantity." },
        { s: "T", t: "Weighing is the right call. Now, the figures you sent me. You've presented the totals per restaurant per week, and the hotel comes out looking terrible because it's twenty times the size of the bistro. I don't think you should drop the hotel, the data's good. But I'd like you to divide everything by the number of meals served, so you're comparing waste per meal. Then the comparison means something." },
        { s: "F", t: "That makes sense. We did look up the national averages, but they're measured differently, so we can't really set ours against them." },
        { s: "T", t: "No, leave the national figures out, just note the difficulty." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "Let's talk about causes. Across all four places, what kept coming up?" },
        { s: "R", t: "Two things were everywhere. The first was ordering. Every single restaurant was buying more fresh vegetables and salad than it used, because nobody wanted to run out on a busy night, and the surplus went off." },
        { s: "F", t: "And the second was what comes back on the plate. In all four, plate waste was at least a third of the total. Bread, chips, side salads, the things people don't finish." },
        { s: "T", t: "What about mistakes in the kitchen, dishes cooked wrongly and thrown away?" },
        { s: "F", t: "That was really only the pizza place, where they're training new staff all the time. The others hardly had any." },
        { s: "R", t: "And food going past its date, which we expected to be a big one, only showed up at the hotel, because of the size of their stores. The bistro and the canteen turn things over too fast for that." },
        { s: "T", t: "And portion sizes?" },
        { s: "R", t: "Not as general as we thought. The bistro had already dealt with it, which we'll come to. In the others it was part of the plate waste problem rather than a separate cause." },
        { s: "T", t: "Good, that's clear. Now, give me the picture restaurant by restaurant, because the differences are the interesting part. The pizza chain first." },
        { s: "F", t: "The pizza chain's waste is overwhelmingly in preparation. Dough trimmings, offcuts of topping, the ends of everything. Nearly two thirds of what we weighed came from the kitchen before it ever reached a customer. They don't weigh anything themselves, and they were quite surprised by our figures." },
        { s: "T", t: "And the hotel restaurant?" },
        { s: "R", t: "The hotel was the only one that already measures its waste. It's company policy across the whole chain. The kitchen puts every bin on a scale at the end of the night and enters the figure into a system. They don't do much with the numbers yet, but at least they have them. They'd talked about a composting machine but decided it was too expensive." },
        { s: "T", t: "The university canteen?" },
        { s: "F", t: "The canteen's distinctive feature is what happens to the surplus. Anything cooked but not served goes in containers and is collected every evening by a charity that runs a shelter in town. So their plate waste is high, but very little cooked food is thrown away." },
        { s: "T", t: "And the family bistro?" },
        { s: "R", t: "The bistro had noticed last year that a lot of chips were coming back, so they made the portions smaller and put a note on the menu saying you can ask for more at no charge. Their plate waste per meal was the lowest of the four. They did consider letting customers take leftovers home, but the owner was worried about the hygiene rules, so they haven't." },
        { s: "T", t: "That's a strong set of findings. Rework the figures per meal, and let's meet again next week." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "What gave Tamsin and Jonas the idea for their project?", options: ["a series of lectures", "a television documentary", "Jonas's experience of kitchen work"], answer: "C" },
            { n: 22, text: "Why were many restaurants unwilling to take part?", options: ["They were concerned about publicity.", "Their staff were too busy.", "They expected to be paid."], answer: "A" },
            { n: 23, text: "How did the students eventually measure the waste?", options: ["by weighing the bins themselves", "by counting plates returned with food", "by asking staff to keep records"], answer: "A" },
            { n: 24, text: "What does the tutor suggest the students should do with their figures?", options: ["compare them with national averages", "leave out the data from the hotel", "calculate the waste for each meal served"], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO causes of food waste did the students find in all four restaurants?",
          options: [
            "buying more fresh produce than was needed",
            "food left uneaten by customers",
            "dishes cooked incorrectly",
            "food passing its use-by date",
            "portions that were too large"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["A", "B"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What did the students find out about each of the following restaurants?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Findings",
          options: [
            { letter: "A", text: "It already records the weight of its waste." },
            { letter: "B", text: "It passes unserved food to a charity." },
            { letter: "C", text: "It has reduced the size of its portions." },
            { letter: "D", text: "Most of its waste occurs during preparation." },
            { letter: "E", text: "It lets customers take leftover food home." },
            { letter: "F", text: "It is planning to compost its waste." }
          ],
          questions: [
            { n: 27, text: "Pizza chain", answer: "D" },
            { n: 28, text: "Hotel restaurant", answer: "A" },
            { n: 29, text: "University canteen", answer: "B" },
            { n: 30, text: "Family bistro", answer: "C" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about the history of the postal service.",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good morning. Today I want to look at an institution so familiar that we hardly notice it: the postal service. For most of history, sending a message to someone far away was slow, expensive and uncertain, and I want to trace how it became something almost anyone could do for the price of a cup of coffee." },
        { s: "L", t: "Let's start with the ancient world. The earliest organised systems were built by rulers for their own use. The Persian empire, two and a half thousand years ago, kept riders stationed a day's journey apart along its main roads, and a message handed from one to the next could cross the whole empire in about a week. The Romans built something similar. But these services carried the business of the state, and nothing else. An ordinary person who wanted to send a letter had no access to them at all, and had to hand it to merchants who happened to be travelling in the right direction, and hope." },
        { s: "L", t: "That remained the situation for more than a thousand years. In medieval Europe, monasteries and the great trading cities ran couriers of their own, but there was nothing a private citizen could simply walk up to and use. The first service open to anyone who could pay appeared in the sixteenth century, and it ran across much of the continent, from Brussels to Vienna and down into Italy. It worked on the Persian principle: stations roughly thirty kilometres apart, a fresh rider at each one, and as a rider approached the next station he would blow a horn, so that the next man was already in the saddle when he arrived. That horn still appears on the signs of several European postal services today." },
        { s: "L", t: "In England, a national service was opened to the public in the seventeenth century, and for the next two hundred years it operated on two principles that now seem very strange. First, the cost of a letter depended on the distance it travelled and on the number of sheets of paper it contained. A second sheet doubled the price, so people learned to write small, and to fill the page in one direction and then turn it sideways and write across their own lines. Second, the charge was not paid by the sender. It was paid on delivery by the person receiving the letter, who was entitled to look at it and refuse it. Families sometimes agreed codes in advance, so that a mark on the outside told them all they needed to know and they could hand the letter back unpaid." },
        { s: "L", t: "The great change came in 1840, in Britain, and it rested on a simple calculation. A reformer worked out that almost the entire cost of a letter lay in handling it at each end, and that the journey itself cost almost nothing. He proposed a single low rate, one penny, for any letter under a certain weight to any address in the country, and that it should be paid in advance, by the sender, who would prove payment by sticking a small printed stamp onto the envelope. The effect was immediate. The number of letters sent in Britain doubled in the first year and had risen tenfold within thirty years. Within a decade almost every country in Europe had copied the system, and in 1874 an international agreement was signed under which a letter could travel through any number of countries for a single payment made at the point of posting." },
        { s: "L", t: "Technology then did the rest. The railways carried mail far faster than any horse, and the postal services very quickly realised that the journey itself could be used. From the 1840s, letters were sorted in special carriages while the train was moving, and bags of mail were picked up and dropped off from nets without the train stopping. In the largest cities, where the streets were too crowded for even the shortest journey to be quick, letters were sent between post offices in canisters that were pushed through pipes beneath the streets by compressed air, at speeds of up to fifty kilometres an hour. Paris had more than four hundred kilometres of these pipes. Aircraft followed in the 1920s." },
        { s: "L", t: "The last great change was in sorting. Until the 1950s every letter was read and sorted by a human being, and the sheer quantity threatened to overwhelm the system. The answer was the postcode, a short string of letters and numbers that identifies a small group of addresses. Crucially, a code can be read by machines, so the sorting that had occupied thousands of clerks could be automated, and today a large sorting centre handles several million items a night." },
        { s: "L", t: "Which brings us to the present, and to what looks at first like a decline. The number of letters sent has been falling in every developed country for twenty years, as messages that were once written on paper are sent electronically instead. But the postal networks themselves have never been busier, because of what they carry now. Letters are down, but parcels have risen so steeply that the sorting centres built for envelopes are being rebuilt around boxes. The network created to carry words now carries goods. Next week we'll turn to the telegraph." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "The history of the postal service",
          lines: [
            "Ancient systems",
            "• Persian and Roman services carried only official messages",
            "• private letters had to be given to [[31]] who were travelling",
            "Early Europe",
            "• 16th century: first public service; riders warned the next station by blowing a [[32]]",
            "England, 17th to 19th centuries",
            "• price depended on distance and on the number of [[33]] in the letter",
            "• payment was made by the person [[34]] the letter, who could refuse it",
            "The 1840 reform",
            "• one penny for any letter, paid in advance using a [[35]]",
            "• 1874: international agreement allowed a letter to cross several countries for one [[36]]",
            "Technology",
            "• letters sorted on trains in special [[37]]",
            "• in large cities, letters sent through pipes under the streets using compressed [[38]]",
            "• postcodes allowed letters to be sorted by [[39]]",
            "Today",
            "• fewer letters, but a steep rise in the number of [[40]]"
          ],
          questions: [
            { n: 31, answer: ["merchants"] },
            { n: 32, answer: ["horn"] },
            { n: 33, answer: ["sheets"] },
            { n: 34, answer: ["receiving"] },
            { n: 35, answer: ["stamp"] },
            { n: 36, answer: ["payment"] },
            { n: 37, answer: ["carriages"] },
            { n: 38, answer: ["air"] },
            { n: 39, answer: ["machines"] },
            { n: 40, answer: ["parcels"] }
          ]
        }
      ]
    }
  ]
});
