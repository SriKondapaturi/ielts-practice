// Listening Test 20 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L20", difficulty: "standard",
  title: "Listening Test 20",
  parts: [
    {
      number: 1,
      intro: "You will hear a man phoning the secretary of a community choir to ask about joining.",
      speakers: { W: { name: "Choir secretary", gender: "female" }, M: { name: "Felix", gender: "male" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "W", t: "Hello, Quayside Community Choir, Pauline speaking." },
        { s: "M", t: "Oh, hello. I'm ringing because I saw a notice in the library saying the choir is looking for new members. I haven't sung in a choir since I was at school, but I'd really like to give it a go." },
        { s: "W", t: "You're very welcome, and don't worry about the gap. Most of our members came back to singing after years away. Can I take a few details first? What's your name?" },
        { s: "M", t: "It's Felix Tredwell." },
        { s: "W", t: "Tredwell. Is that T-R-E-D-W-E-L-L?" },
        { s: "M", t: "Yes, that's right, with a double L at the end." },
        { s: "W", t: "Lovely. And do you know what voice you are? We're short of men generally, but especially in one section." },
        { s: "M", t: "At school I was told I was a baritone, but my voice has settled a bit higher since then, so I'd say I'm a tenor now." },
        { s: "W", t: "A tenor is exactly what we need, so that's good news. We've got plenty of basses and more sopranos than we know what to do with, but the tenors are down to four. I'll put you down as a tenor, and our musical director will listen to you when you come along, just to be sure." },
        { s: "M", t: "Great. And when do you rehearse? The notice said Wednesday evenings." },
        { s: "W", t: "Ah, that notice has been up for a while. We did rehearse on Wednesdays for years, but the hall was taken over by a badminton club last September, so we moved to Thursdays. Same time, same place, just a different day." },
        { s: "M", t: "Thursday. That's actually easier for me. And what time?" },
        { s: "W", t: "The hall opens at a quarter past seven, and people arrive and chat and get a cup of tea, but the singing itself starts at a quarter to eight, so 7.45, and we finish at half past nine." },
        { s: "M", t: "So I should aim to be there by 7.45." },
        { s: "W", t: "A few minutes before, if you can, so you can find a seat. Now, I should mention the fee. It's paid per term, and we have three terms a year. It was 55 pounds a term last year, but it's gone up to 60 pounds this year, because the rent for the hall went up. Students and people over 65 pay half." },
        { s: "M", t: "60 pounds a term. That's reasonable. Do I pay on the first night?" },
        { s: "W", t: "No, come to two rehearsals free first, and if you like it, pay after that. Nobody has to decide straight away." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "Can I take a mobile number? I send a text if a rehearsal is ever cancelled, if the hall floods or the director is ill, that sort of thing." },
        { s: "M", t: "Yes, it's 0-7-9-5-5, 3-1-2, 6-8-0. No, sorry, I've just given you my old number, I changed it last month. It's 0-7-9-5-5, 3-1-2, 6-0-8." },
        { s: "W", t: "0-7-9-5-5, 3-1-2, 6-0-8. Got that. Now, where to come. We rehearse in Trinity Hall. Do you know it?" },
        { s: "M", t: "I don't think I do." },
        { s: "W", t: "It's on Chapel Road, right next door to the library, actually, so if you were in the library you've probably walked past it. It's a red-brick building with a blue door. There's a small car park behind it, but it fills up quickly, so most people park on the road." },
        { s: "M", t: "Chapel Road, next to the library. Easy. Do I need to bring anything? Music, or a music stand?" },
        { s: "W", t: "We provide all the music. You borrow the scores for the term and hand them back after the concert. What we do ask everyone to bring is a black folder, the kind with rings, so that the music looks the same from the audience, and a pencil, because the director will want you to mark things. Not a pen, please, since we have to return the music." },
        { s: "M", t: "A black folder and a pencil. And when is the next concert? I'd like to know what I'm working towards." },
        { s: "W", t: "It's in December. Let me check the date. Yes, it's on the 5th. Oh no, wait, I'm looking at the wrong line. The 5th is the evening we rehearse in the venue itself. The concert is a week later, on the 12th, at half past seven." },
        { s: "M", t: "The 12th of December. And where is it held?" },
        { s: "W", t: "In the cathedral. We used to do the winter concert in the town hall, but the sound in there was dreadful, so for the last three years we've been in the cathedral, and it's full every time." },
        { s: "M", t: "The cathedral. That's quite something for a first concert. Right, I'll see you on Thursday, then." },
        { s: "W", t: "Perfect. Ask for me, Pauline, when you arrive, and I'll introduce you to the other tenors. Bye now." },
        { s: "M", t: "Thanks very much. Bye." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Quayside Community Choir",
          lines: [
            "Example   Caller last sang in a choir:   at school",
            "Caller's details",
            "• Name: Felix [[1]]",
            "• Voice: [[2]]",
            "Rehearsals",
            "• Day: [[3]]",
            "• Singing starts at: [[4]] p.m.",
            "• Fee: £[[5]] per term (first two rehearsals are free)",
            "• Mobile number: 07955 [[6]]",
            "• Venue: Trinity Hall, [[7]] Road (next to the library)",
            "• Bring: a black [[8]] and a pencil",
            "Next concert",
            "• Date: [[9]] December",
            "• Place: the [[10]]"
          ],
          questions: [
            { n: 1, answer: ["tredwell"] },
            { n: 2, answer: ["tenor"] },
            { n: 3, answer: ["thursday", "thursdays"] },
            { n: 4, answer: ["7.45", "7:45", "745"] },
            { n: 5, answer: ["60", "sixty"] },
            { n: 6, answer: ["312608"] },
            { n: 7, answer: ["chapel"] },
            { n: 8, answer: ["folder"] },
            { n: 9, answer: ["12", "12th", "twelfth"] },
            { n: 10, answer: ["cathedral"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear the manager of a new recycling and reuse centre talking to a group of visitors on its open day.",
      speakers: { M: { name: "Manager", gender: "male" } },
      script: [
        { cue: "look", range: [11, 15] },
        { s: "M", t: "Good morning, everyone, and thank you for coming along to our open day. My name is Gavin and I'm the manager here at the Ferry Lane Recycling and Reuse Centre. We opened three weeks ago, and this morning I'll tell you a bit about the place and then walk you round." },
        { s: "M", t: "First, why are we here at all? The old site on Wharf Road served the town for nearly thirty years, and I've heard all sorts of theories about why it closed. Some people think it had simply become too small for the number of cars using it. In fact it coped pretty well. Others say the neighbours forced it out with complaints about the queues, but honestly, it was tucked away behind the industrial estate and we hardly ever heard from them. The real reason is much simpler. The council needs land for new houses, and the Wharf Road site is flat and close to the town centre, so that's where four hundred homes will be built. The sale paid for most of what you see here." },
        { s: "M", t: "Now, what's different? Quite a lot of what we do is the same as before. We take the same materials, including paint, which people keep asking me about. We took paint at the old site too, you just had to ask a member of staff. We're open six days a week, closed on Tuesdays, which is exactly the same pattern as before. What's genuinely new is the reuse shop. Anything that comes in still working or still usable, furniture, bikes, books, toys, garden tools, goes to the shop instead of into a skip, and it's sold at low prices, with the money going back into running the centre." },
        { s: "M", t: "A word about vans. There's a lot of confusion here. You don't have to pay to bring a van in, that's a myth, and you don't need a permit or proof of address. What you do have to do is book a time online before you come, and the reason is simply that vans take up more space and more of our staff's time, so we spread them through the day. Cars just turn up." },
        { s: "M", t: "People also ask what happens to the garden waste, because it's by far the largest thing we take by weight. It doesn't get composted here. There isn't the room. And it certainly isn't burned, which is what someone suggested to me last week. It's taken by lorry to a farm about eight miles away, where it's turned into compost, and some of that compost comes back and is sold in the shop." },
        { s: "M", t: "And one request from me before we walk round. The single most helpful thing you can do is to separate your materials before you set off from home. A car that arrives with wood in one bag, metal in another and cardboard flattened in the boot can be unloaded in five minutes. A car with everything mixed together takes twenty, and that's what causes the queues on a Saturday. Come on any day you like, and children are welcome as long as they stay with you." },
        { cue: "continue", range: [16, 20] },
        { s: "M", t: "Right, let me explain the layout, and you can follow it on the plan you were given. The entrance is at the bottom of the plan, off Ferry Lane, at the bottom left-hand corner. You drive in past the kiosk, where a member of staff will check your booking if you're in a van, and then the road goes up the left-hand side of the site, along the top, and down the right-hand side to the exit, which is in the bottom right-hand corner. Along the whole of the top edge of the site is the long row of large containers for wood, metal, rubble and general waste. The site office is the building right in the middle of the site, and there's a small staff car park just inside the entrance, to the right of the kiosk." },
        { s: "M", t: "The reuse shop, which is where most of you will want to go first, is in the bottom right-hand corner, right beside the exit. We put it there deliberately, so you pass it on your way out when your car is empty and you've got room to take something home." },
        { s: "M", t: "Garden waste is the first thing you come to after the kiosk. As you drive up the left-hand side, it's on your left, against the fence, about a third of the way up." },
        { s: "M", t: "Electrical goods, so fridges, televisions, computers, anything with a plug, are at the far end of the row of containers, in the top right-hand corner of the site, where the road turns to come back down." },
        { s: "M", t: "Paint and household chemicals are in the middle of the site, next to the office. If you're looking at the office from the entrance, they're in the small locked unit on the near side, the side facing the entrance. You'll need to ask a member of staff to open it." },
        { s: "M", t: "And finally the education room, which is where we bring school groups and where there'll be coffee for you in a few minutes. That's on the right-hand side of the site, halfway down, directly opposite the office across the road, between the road and the fence. So, if you'd all like to follow me, we'll start at the kiosk." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 15],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "Why did the council close the old recycling site?", options: ["It was too small for the number of users.", "The land was needed for housing.", "Local residents complained about it."], answer: "B" },
            { n: 12, text: "What is new about the Ferry Lane centre compared with the old site?", options: ["It accepts paint.", "It is open on more days.", "It has a shop."], answer: "C" },
            { n: 13, text: "People who bring waste in a van must", options: ["book a time in advance.", "pay a charge.", "show proof of address."], answer: "A" },
            { n: 14, text: "What happens to garden waste brought to the centre?", options: ["It is composted on the site.", "It is taken to a farm.", "It is burned to produce energy."], answer: "B" },
            { n: 15, text: "What does the manager ask visitors to do?", options: ["avoid coming on Saturdays", "sort their materials before leaving home", "leave children in the car"], answer: "B" }
          ]
        },
        {
          type: "diagram",
          range: [16, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-H, next to Questions 16-20."
          ],
          caption: "Ferry Lane Recycling and Reuse Centre",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 440' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f4f3ec' stroke='#555'/>" +
            "<text x='560' y='46' font-size='12' fill='#555'>N</text><line x1='566' y1='70' x2='566' y2='52' stroke='#555' stroke-width='2'/><polygon points='561,54 571,54 566,44' fill='#555'/>" +
            "<rect x='40' y='30' width='500' height='40' fill='#ddd6c8' stroke='#555'/><text x='170' y='55' font-size='12'>CONTAINERS: wood, metal, rubble, general waste</text>" +
            "<path d='M80 400 L80 110 L540 110 L540 400' stroke='#999' stroke-width='14' fill='none' stroke-linejoin='round'/>" +
            "<path d='M80 400 L80 110 L540 110 L540 400' stroke='#fff' stroke-width='2' stroke-dasharray='8 8' fill='none' stroke-linejoin='round'/>" +
            "<polygon points='74,300 86,300 80,286' fill='#555'/><polygon points='300,104 300,116 314,110' fill='#555'/><polygon points='534,300 546,300 540,314' fill='#555'/>" +
            "<rect x='50' y='372' width='60' height='28' fill='#fff' stroke='#555'/><text x='55' y='391' font-size='11'>ENTRANCE</text>" +
            "<rect x='512' y='372' width='56' height='28' fill='#fff' stroke='#555'/><text x='527' y='391' font-size='11'>EXIT</text>" +
            "<text x='250' y='425' font-size='11' fill='#555'>FERRY LANE</text>" +
            "<rect x='100' y='340' width='46' height='26' fill='#e8dfcf' stroke='#555'/><text x='105' y='357' font-size='10'>KIOSK</text>" +
            "<rect x='156' y='336' width='80' height='34' fill='none' stroke='#555' stroke-dasharray='3 3'/><text x='160' y='350' font-size='9' fill='#555'>STAFF</text><text x='160' y='362' font-size='9' fill='#555'>CAR PARK</text>" +
            "<rect x='260' y='210' width='100' height='60' fill='#e8dfcf' stroke='#555'/><text x='288' y='245'>OFFICE</text>" +
            "<rect x='415' y='325' width='85' height='55' fill='#fff' stroke='#555'/><text x='452' y='358' font-weight='bold'>A</text>" +
            "<rect x='28' y='250' width='44' height='70' fill='#fff' stroke='#555'/><text x='44' y='290' font-weight='bold'>B</text>" +
            "<rect x='28' y='130' width='44' height='70' fill='#fff' stroke='#555'/><text x='44' y='170' font-weight='bold'>C</text>" +
            "<rect x='430' y='74' width='100' height='26' fill='#fff' stroke='#555'/><text x='475' y='93' font-weight='bold'>D</text>" +
            "<rect x='275' y='278' width='70' height='32' fill='#fff' stroke='#555'/><text x='305' y='300' font-weight='bold'>E</text>" +
            "<rect x='275' y='170' width='70' height='32' fill='#fff' stroke='#555'/><text x='305' y='192' font-weight='bold'>F</text>" +
            "<rect x='552' y='210' width='40' height='70' fill='#fff' stroke='#555'/><text x='566' y='250' font-weight='bold'>G</text>" +
            "<rect x='110' y='130' width='80' height='40' fill='#fff' stroke='#555'/><text x='145' y='156' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 16, text: "Reuse shop", answer: "A" },
            { n: 17, text: "Garden waste", answer: "B" },
            { n: 18, text: "Electrical goods", answer: "D" },
            { n: 19, text: "Paint and chemicals", answer: "E" },
            { n: 20, text: "Education room", answer: "G" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two geography students, Marta and Finn, discussing their fieldwork on coastal erosion with their tutor.",
      speakers: { T: { name: "Tutor", gender: "male" }, R: { name: "Marta", gender: "female" }, F: { name: "Finn", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "Right, Marta, Finn, let's talk about the coastal erosion project. You went to Hartley Bay in the end. Remind me why you chose it. I remember you looking at somewhere much nearer the university." },
        { s: "R", t: "We did. Ashworth Sands is only twenty minutes away, but there's almost nothing written about it." },
        { s: "F", t: "Whereas at Hartley Bay there's a local history society that has been photographing the cliffs from the same spots every year since 1962. So we had sixty years of pictures to compare our measurements with. That was what decided it. The society were very friendly, but it wasn't their help we went for, it was the archive." },
        { s: "T", t: "Good. And how did the data collection go? Your proposal said you'd use the drone to map the cliff top." },
        { s: "F", t: "That was the plan, and the drone worked perfectly, there was nothing wrong with the equipment. The trouble was the wind. On the coast it was gusting far too hard to fly safely on four of the five days." },
        { s: "R", t: "So we fell back on the old method, measuring from fixed points on the cliff top to the edge with a tape. It's slower, but it's what the history society had always done, so our numbers match theirs." },
        { s: "T", t: "That's a sensible adaptation. Now, the results. Anything you didn't expect?" },
        { s: "R", t: "Yes. We'd assumed the softest rock would be going fastest. At the northern end the cliffs are clay, and they are retreating quickly, but the section that surprised us was in the middle, where the rock is much harder sandstone. It's losing ground faster than the clay." },
        { s: "F", t: "The sandstone has vertical cracks, and the sea gets into them and prises off huge blocks all at once, rather than wearing it away gradually. So the average rate is high even though for years at a time nothing seems to happen." },
        { s: "T", t: "That's a nice finding. What about the overall rate compared with the old photographs?" },
        { s: "R", t: "Roughly the same as the long-term average. We'd half expected it to be faster now, but it isn't, at least not yet." },
        { s: "T", t: "Now, for the report. You've got good data. What I want to see more of is honesty about what the data can't tell you. One week of measurements, a method that changed halfway through. Say all that clearly." },
        { s: "F", t: "So a proper section on limitations, rather than a sentence at the end." },
        { s: "T", t: "Exactly. More photographs won't help, and comparing it with another bay would be a separate project." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "Let's move on to causes. Sixty years of erosion. What's been driving it?" },
        { s: "R", t: "I started off convinced it was sea level rise, but when we looked at the figures, the local rise over sixty years is a few centimetres. That can't explain cliffs retreating by metres." },
        { s: "F", t: "I agree, it's too slow to show up in a record this short. What does show up is storms. The society's notes record every big storm, and nearly all the major cliff falls happened just after one. And the number of severe storms in the last twenty years is almost double the number in the twenty before that." },
        { s: "R", t: "Yes, storms are the big one. And then there's the harbour. In 1985 the harbour at the southern end got a new wall, built straight out to sea. Sand used to move along the coast from south to north, and the wall stops it. So the beach north of the harbour has got thinner and thinner, and a thin beach means the waves reach the cliff foot far more often." },
        { s: "F", t: "That was my view too. It's the thing people locally blame, and I think they're right." },
        { s: "T", t: "What about the footpath along the cliff top? Walkers are often blamed." },
        { s: "F", t: "There's some trampling at the viewpoints, but it's trivial compared with the storm falls. And sand was dug out of the beach for building in the 1950s and 60s, which must have done harm then, but it stopped sixty years ago, so it can't explain what's happening now." },
        { s: "R", t: "So we'd say storms and the harbour wall, with the wall being the reason the storms do so much damage." },
        { s: "T", t: "Fine. Now, I'd like the report to deal with the bay in four sections, the way the society does. Take me through them. North Cliff first." },
        { s: "R", t: "North Cliff is the clay. It's retreating steadily, and the edge is so unstable that the council closed the footpath along the top last spring. People still climb over the barrier, unfortunately." },
        { s: "T", t: "Mill Cove?" },
        { s: "F", t: "Mill Cove has the holiday chalets just behind it, so it's been protected. Three years ago they put in a line of huge granite boulders along the base of the cliff, what the engineers call rock armour. Since then there's been no measurable loss there at all." },
        { s: "T", t: "And the Dunes?" },
        { s: "R", t: "The Dunes section is interesting because it's the one place where sand has been brought in. In 2019 the council had several thousand tonnes of sand dredged from offshore and pumped onto the beach, to rebuild it." },
        { s: "T", t: "And South Point, by the harbour?" },
        { s: "F", t: "South Point is the other side of the harbour wall, the side the sand piles up on. So the beach there is wider than it was in 1962, and the cliff behind hasn't moved at all in sixty years." },
        { s: "T", t: "Good. Four clear stories. Get the limitations section drafted first, and send it to me by Friday." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "Why did the students choose Hartley Bay for their fieldwork?", options: ["It was easy to reach from the university.", "Records of the cliffs went back many years.", "A local group offered to assist them."], answer: "B" },
            { n: 22, text: "What was the main problem in collecting the data?", options: ["The weather was unsuitable.", "The equipment did not work properly.", "Access to the cliff top was restricted."], answer: "A" },
            { n: 23, text: "What surprised the students about their results?", options: ["The clay cliffs were hardly changing.", "The overall rate of erosion was increasing.", "The hardest rock was eroding fastest."], answer: "C" },
            { n: 24, text: "What does the tutor advise the students to do in their report?", options: ["include more photographs", "compare Hartley Bay with another site", "describe the weaknesses of their data"], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO factors do Marta and Finn agree are the main causes of recent erosion at Hartley Bay?",
          options: [
            "rising sea level",
            "the removal of sand for building",
            "an increase in severe storms",
            "damage caused by walkers",
            "the construction of a harbour wall"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["C", "E"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What do the students say about each section of Hartley Bay?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Findings",
          options: [
            { letter: "A", text: "Sand has been added to the beach." },
            { letter: "B", text: "The cliff has not changed in sixty years." },
            { letter: "C", text: "It has the fastest rate of erosion." },
            { letter: "D", text: "Large rocks have been placed at the foot of the cliff." },
            { letter: "E", text: "The footpath has been closed." },
            { letter: "F", text: "Houses have been lost to the sea." }
          ],
          questions: [
            { n: 27, text: "North Cliff", answer: "E" },
            { n: 28, text: "Mill Cove", answer: "D" },
            { n: 29, text: "The Dunes", answer: "A" },
            { n: 30, text: "South Point", answer: "B" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about the domestication of the horse.",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good morning. Last week we looked at the domestication of cattle and sheep. Today I want to turn to the horse, which is a rather different story, partly because it happened later, and partly because the horse was not domesticated primarily as food, although that is how the relationship began. I'll take you through the early evidence, a recent discovery that overturned what we thought we knew, and then the consequences, which were enormous." },
        { s: "L", t: "For most of human prehistory, horses were simply prey. Wild horses were widespread across Europe and Asia at the end of the last ice age, and people hunted them for meat, as they hunted deer and wild cattle. At some sites in France, horse bones make up most of the animal remains, and horses are among the commonest animals in the cave paintings of the same period. There is no sign in any of this of horses being kept, ridden or harnessed. That changes, or seemed to change, on the grasslands of central Asia." },
        { s: "L", t: "The site I want to describe is in northern Kazakhstan, and it dates from about 5,500 years ago. It was a large settlement, and the people living there ate horses in extraordinary quantities. Nearly all the animal bones found there are horse. On its own that would suggest hunting on a large scale, but three further pieces of evidence pointed to something else. First, some of the horses' teeth show a distinctive pattern of wear on the surfaces at the front of the mouth, the kind of damage that is produced by a bit, the metal or bone bar placed in a horse's mouth to control it. That suggested these horses were being ridden or driven. Second, when chemists analysed the residues absorbed into the walls of broken pottery from the site, they found fats that could be identified as coming from mares' milk. You cannot milk a wild horse. Third, the layout of the settlement included what appear to be enclosures, fenced areas for keeping animals. Taken together, these seemed to establish this as the place where horses were first domesticated, and for about twenty years that was the accepted view." },
        { s: "L", t: "Then, within the last decade, the story was overturned by genetics. Researchers extracted DNA from the bones of these Kazakh horses and compared it with the DNA of modern horses, and the result was a surprise. The Kazakh horses were not the ancestors of the horses we ride today. They left almost no trace in the modern horse genome. Instead, their closest living relatives turned out to be the small, stocky wild horses that survive in Mongolia, which had always been thought of as the last truly wild horses and which now appear to be the descendants of this early, abandoned domestication. So the people of Kazakhstan did domesticate horses, but their horses did not go on to conquer the world." },
        { s: "L", t: "Where, then, did the modern horse come from? The same genetic methods, applied to hundreds of ancient skeletons from across Europe and Asia, gave an answer. All modern domestic horses descend from a population that lived around 4,200 years ago in the steppe grasslands immediately north of the Caucasus mountains, between the Black Sea and the Caspian. And the genes that distinguish that population from the wild horses around it are revealing. Two stand out. One is associated with a stronger back, which matters if an animal is going to carry a person for hours at a time. The other is linked to a calmer temperament, a reduced tendency to panic and flee, which is the quality you need most in an animal you intend to sit on." },
        { s: "L", t: "What happened next was astonishingly fast. Within about five hundred years, the horses of this one region had replaced every other horse population from Spain to China. We can trace the spread in the bones, and it coincides almost exactly with the appearance of a new piece of technology: the light, fast chariot with spoked wheels. Horses and chariots moved together, and wherever they arrived, the older local horses disappeared." },
        { s: "L", t: "The consequences are hard to overstate. A person on foot can cover perhaps thirty kilometres in a day. A rider with a change of horses can cover well over a hundred. That transformed communication. Rulers could receive news from the edges of their territory in days rather than months, and the earliest large empires, in Persia and later in Mongolia and elsewhere, were held together by relays of mounted messengers. Trade followed the same routes. And the horse changed warfare more completely than any invention before gunpowder, first through the chariot and later through cavalry, so that for three thousand years the societies with the best horses were, very largely, the societies that won." },
        { s: "L", t: "A final word on the horses that remain outside human control. The Mongolian horses I mentioned are now the only population that has never, as far as we can tell, descended from modern domestic stock. The famous wild horses of North America, the mustangs, and the horse herds of Australia are not wild in that sense at all. They are the descendants of domestic animals that escaped from European settlers within the last few hundred years. So in one sense, the domestication of the horse is complete: almost every horse on earth is, or was, ours. Next week we'll look at the camel." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "The domestication of the horse",
          lines: [
            "Early humans",
            "• horses hunted for [[31]]; often shown in cave paintings",
            "Site in Kazakhstan (about 5,500 years old)",
            "• marks on the horses' [[32]] caused by a bit",
            "• traces of mares' [[33]] found in pottery",
            "• enclosures for animals",
            "• BUT: DNA shows these horses were not the ancestors of modern horses; related to the wild horses of Mongolia",
            "Origin of modern horses",
            "• about 4,200 years ago, on grasslands north of the Caucasus mountains, between the [[34]] Sea and the Caspian",
            "• genes selected for a stronger [[35]] and a calmer [[36]]",
            "• spread across Europe and Asia within 500 years, together with the [[37]]",
            "Consequences",
            "• much faster [[38]]: large empires relied on mounted messengers",
            "• completely changed [[39]]",
            "Horses today",
            "• the 'wild' horses of America and Australia descend from domestic animals which [[40]]"
          ],
          questions: [
            { n: 31, answer: ["meat"] },
            { n: 32, answer: ["teeth"] },
            { n: 33, answer: ["milk"] },
            { n: 34, answer: ["black"] },
            { n: 35, answer: ["back"] },
            { n: 36, answer: ["temperament"] },
            { n: 37, answer: ["chariot", "chariots"] },
            { n: 38, answer: ["communication"] },
            { n: 39, answer: ["warfare", "war"] },
            { n: 40, answer: ["escaped"] }
          ]
        }
      ]
    }
  ]
});
