// Listening Test 14 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L14", difficulty: "harder",
  title: "Listening Test 14",
  parts: [
    {
      number: 1,
      intro: "You will hear a man phoning an insurance company to make a claim for a stolen bicycle.",
      speakers: { W: { name: "Claims adviser", gender: "female" }, M: { name: "Oliver", gender: "male" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "W", t: "Good morning, Westbrook Insurance claims line, you're speaking to Sandra. How can I help you today?" },
        { s: "M", t: "Oh, hello. I need to make a claim on my home insurance. My bicycle was stolen last week." },
        { s: "W", t: "I'm sorry to hear that. I can start a claim for you now, it takes about ten minutes. Can I begin with your full name?" },
        { s: "M", t: "It's Oliver Renwick." },
        { s: "W", t: "Could you spell the surname for me?" },
        { s: "M", t: "Yes, it's R-E-N-W-I-C-K." },
        { s: "W", t: "R-E-N-W-I-C-K. Thank you. And do you have your policy number? It's on the letter we sent when you renewed, and it begins with two letters." },
        { s: "M", t: "Hang on, I've got it here. It's H P, and then 4-0-8-2-7-1." },
        { s: "W", t: "H P 4-0-8-2-7-1. Let me bring that up. Yes, here we are, 23 Elm Grove, and the policy does include cover for bicycles away from the home, which is the important thing. Now I need a contact number in case the assessor has to call you." },
        { s: "M", t: "You could try 0-1-6-3-2, 5-5-8, 4-4-0. Actually, no, that's the office, and I'm hardly ever at my desk. Take my mobile instead. It's 0-7-7-3-4, 5-6-1, 9-0-8." },
        { s: "W", t: "0-7-7-3-4, 5-6-1, 9-0-8. Right. Now tell me what happened. When was the bicycle stolen?" },
        { s: "M", t: "It was a Friday. The 13th of March... no, wait, the 13th was the Thursday. It was the 14th, because that was the day I had the dentist in the afternoon." },
        { s: "W", t: "Friday the 14th of March. And what time did you leave the bicycle?" },
        { s: "M", t: "I got to work at about half past eight in the morning and locked it up straight away. When I came out at six o'clock it had gone." },
        { s: "W", t: "So it was left at half past eight in the morning. Was it locked?" },
        { s: "M", t: "Yes, with a D-lock, through the frame and the front wheel. They must have cut it, because the lock has gone as well." },
        { s: "W", t: "That's fine, a D-lock meets the conditions of the policy. Some policies only pay out if the bike was locked to something fixed, so I had to ask." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "And where exactly was it left?" },
        { s: "M", t: "Well, normally I leave it at the station, there's a bike shelter there, and I take the train for the last part. But that day I cycled all the way in, so it was outside the library, on the rack by the main steps. I work at the library, you see." },
        { s: "W", t: "Outside the library. Now, can you describe the bicycle?" },
        { s: "M", t: "It's a Hollins hybrid, about two years old. Dark green frame. Not the bright green they do now, more of a bottle green. Black mudguards and a rack at the back." },
        { s: "W", t: "A dark green Hollins. And do you know what it's worth?" },
        { s: "M", t: "That model is 750 pounds now, I looked it up last night. But actually I bought it in the January sale, so I only paid 680 for it." },
        { s: "W", t: "Then 680 is the figure we'll use, I'm afraid. We pay what you paid rather than the current price. Did you report the theft to the police?" },
        { s: "M", t: "Yes, the same evening, online. They gave me a reference number." },
        { s: "W", t: "Good. What I'll need from you is a copy of the police report, that's the document they email you with the reference number on it, and the receipt from the shop, if you still have it." },
        { s: "M", t: "I've got the receipt in a drawer somewhere, and I can print the report. Do I post them to you?" },
        { s: "W", t: "You can upload them on the website, which is quicker. Once we have them, the assessor usually makes a decision within five working days. There is an excess on this policy, which is the part of any claim you pay yourself. On bicycle claims it's 50 pounds, so you would receive 630." },
        { s: "M", t: "50. That's fine. Oh, one more thing. Is there anything I should do differently next time? I'm going to need a new bike." },
        { s: "W", t: "The only thing I'd suggest is registering the frame number on the national database when you buy the next one. It doesn't stop thieves, but it means the police can return the bike if it turns up. Right, I'll email you a claim reference in the next few minutes." },
        { s: "M", t: "Thank you very much. Goodbye." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Westbrook Insurance – Theft claim",
          lines: [
            "Example   Item stolen:   bicycle",
            "Policyholder",
            "• Name: Oliver [[1]]",
            "• Policy number: HP [[2]]",
            "• Mobile: 07734 [[3]]",
            "Details of theft",
            "• Date: [[4]] March",
            "• Bicycle was left at [[5]] a.m.",
            "• Locked with a D-lock",
            "• Location: outside the [[6]]",
            "Bicycle",
            "• Make: Hollins",
            "• Colour: dark [[7]]",
            "• Price paid: £[[8]]",
            "Next steps",
            "• Upload a copy of the police [[9]] and the receipt",
            "• Excess on bicycle claims: £[[10]]"
          ],
          questions: [
            { n: 1, answer: ["renwick"] },
            { n: 2, answer: ["408271"] },
            { n: 3, answer: ["561908"] },
            { n: 4, answer: ["14", "14th", "fourteenth"] },
            { n: 5, answer: ["8.30", "8:30", "830"] },
            { n: 6, answer: ["library"] },
            { n: 7, answer: ["green"] },
            { n: 8, answer: ["680"] },
            { n: 9, answer: ["report"] },
            { n: 10, answer: ["50", "fifty"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a guide welcoming visitors to Harrowden Mill, a historic building that is now a centre for traditional crafts.",
      speakers: { G: { name: "Guide", gender: "female" } },
      script: [
        { cue: "look", range: [11, 15] },
        { s: "G", t: "Good morning everyone, and welcome to Harrowden Mill. My name is Judith and I'm one of the volunteer guides here. Before you go off to explore the workshops, I'll tell you a little about the history of the building, go through a few practical things, and then explain where everything is, using the plan on the back of your leaflet." },
        { s: "G", t: "Most people, when they see the water wheel, assume this was a corn mill, grinding flour for the villages round about, and there were several of those further down the valley. But Harrowden was built in 1790 for a quite different purpose, which was making paper. Old rags were collected from the towns nearby, pulped by the machinery here, pressed into sheets and hung up to dry in the long loft you can see beside the river. For about thirty years in the nineteenth century, when paper prices fell, the owners switched to spinning wool, but that was never a success and they went back to paper, which the mill went on producing until the day it closed." },
        { s: "G", t: "People often ask me about the fire. There was one, in 1924, and it destroyed the roof, but the building was repaired within a year and production carried on. Nor was the river the problem, although it does flood from time to time. What finally finished the mill, in 1962, was simply that paper could by then be made far more cheaply in big factories overseas, and a small mill like this one could not compete." },
        { s: "G", t: "After that the building stood empty for nearly twenty years, and by 1980 the owners, who were still the same family that had built it, had applied for permission to pull it down and put up houses. The council was prepared to agree. It was a group of people from the village who stopped it, by forming a trust, raising money and eventually buying the mill themselves. The trust still owns it today, and it was their idea to turn it into a centre for traditional crafts." },
        { s: "G", t: "Now, what's happening today. The potter, the glassblower and the weaver all work here every day, and you can watch them from the doorways of their studios whenever you like. The glassblowing is always popular, and he's giving his usual demonstrations at eleven and at three, so do catch one of those. What is special today, though, is that the weaver, Carol, has set up a second loom in her workshop and is inviting visitors to sit down and weave a few rows themselves, which she normally doesn't have the space to do. If you'd like a go, put your name on the list by her door, because there are only so many places." },
        { s: "G", t: "A couple of requests before you go. The river path is open and it's a lovely walk, so please do use it. In the workshops, you're free to wander in and out as you like, you don't need to stay together as a group. The one thing I would ask concerns the exhibition room, where some of the paper-making tools are two hundred years old and are set out on open tables. Please look at them as closely as you like, but don't pick them up, however tempting it is. Children are very welcome everywhere, by the way." },
        { cue: "continue", range: [16, 20] },
        { s: "G", t: "So, the plan. You're standing at the entrance, which is at the bottom of the plan, and the courtyard, with the big chestnut tree in it, is in the middle. The river runs along the top edge, and the water wheel is in the top left corner, where the river comes into the site. The car park, where most of you have come from, is in the bottom left corner." },
        { s: "G", t: "Coming in through the entrance, the first building on your right, before you get to the courtyard, is the shop. It sells work by all the craftspeople here, as well as cards and books, and it's where you pay for workshop places." },
        { s: "G", t: "On your left as you walk up the path towards the courtyard there's a small stone building. That's the old stable, which we use as a store, so it isn't open to visitors. Keep going until you reach the courtyard." },
        { s: "G", t: "Straight across the courtyard from the entrance, on the riverside, is the café. It's the building in the middle of the row along the river, the one with the terrace, and from the terrace tables you look directly along the bank to the water wheel. They serve lunches from twelve." },
        { s: "G", t: "Between the café and the wheel, right next to the wheel in fact, is the long building that used to be the drying loft, where the paper was hung to dry. That is now the weaving workshop, so that's where you'll find Carol and the looms." },
        { s: "G", t: "On the other side of the café, at the far right-hand end of the riverside row, where the river leaves the site, is the exhibition room. That's where the history display is, and the old tools I was talking about a moment ago." },
        { s: "G", t: "The pottery studio is on the left-hand side of the site. If you walk from the car park up towards the wheel, it's the single-storey building on your right, about halfway along, facing onto the courtyard. The potter is Martin, and he's usually at his wheel in the mornings." },
        { s: "G", t: "And finally, directly opposite the pottery, on the right-hand side of the courtyard, is the office, which is also where you'll find the toilets. Right, that's everything from me. Enjoy your visit." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 15],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "Harrowden Mill was originally built to produce", options: ["flour.", "paper.", "cloth."], answer: "B" },
            { n: 12, text: "The mill closed in 1962 because of", options: ["damage caused by a fire.", "repeated flooding from the river.", "competition from foreign factories."], answer: "C" },
            { n: 13, text: "Who prevented the mill from being demolished?", options: ["the local council", "people living in the village", "the family that owned it"], answer: "B" },
            { n: 14, text: "What can visitors do today that is not usually possible?", options: ["watch glass being blown", "try weaving on a loom", "buy work made by the potter"], answer: "B" },
            { n: 15, text: "The guide asks visitors not to", options: ["walk along the river path.", "leave the group during the tour.", "handle objects in the exhibition."], answer: "C" }
          ]
        },
        {
          type: "diagram",
          range: [16, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-H, next to Questions 16-20."
          ],
          caption: "Harrowden Mill Crafts Centre",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f6f3ea' stroke='#555'/>" +
            "<path d='M20 30 Q90 18 160 30 T300 30 T440 30 T600 30' stroke='#7fa7c9' stroke-width='6' fill='none'/><text x='290' y='24' font-size='12' fill='#3b6a8f'>RIVER</text>" +
            "<circle cx='60' cy='70' r='24' fill='none' stroke='#555' stroke-width='3'/><circle cx='60' cy='70' r='6' fill='#555'/><line x1='36' y1='70' x2='84' y2='70' stroke='#555'/><line x1='60' y1='46' x2='60' y2='94' stroke='#555'/><text x='34' y='112' font-size='11' fill='#333'>WHEEL</text>" +
            "<rect x='240' y='170' width='140' height='90' fill='#e9e3d3' stroke='#555'/><text x='262' y='210'>COURTYARD</text><circle cx='310' cy='235' r='10' fill='#b7cc9a' stroke='#555'/>" +
            "<rect x='270' y='360' width='80' height='30' fill='#fff' stroke='#555'/><text x='275' y='380' font-size='12'>ENTRANCE</text>" +
            "<path d='M310 360 L310 260' stroke='#999' stroke-dasharray='4 3' fill='none'/>" +
            "<text x='36' y='380' font-size='11' fill='#555'>CAR PARK</text>" +
            "<rect x='390' y='300' width='90' height='50' fill='#fff' stroke='#555'/><text x='428' y='330' font-weight='bold'>A</text>" +
            "<rect x='470' y='190' width='90' height='60' fill='#fff' stroke='#555'/><text x='508' y='225' font-weight='bold'>B</text>" +
            "<rect x='460' y='50' width='120' height='60' fill='#fff' stroke='#555'/><text x='512' y='85' font-weight='bold'>C</text>" +
            "<rect x='270' y='50' width='110' height='60' fill='#fff' stroke='#555'/><text x='318' y='85' font-weight='bold'>D</text>" +
            "<rect x='100' y='50' width='120' height='50' fill='#fff' stroke='#555'/><text x='153' y='80' font-weight='bold'>E</text>" +
            "<rect x='70' y='190' width='110' height='60' fill='#fff' stroke='#555'/><text x='118' y='225' font-weight='bold'>F</text>" +
            "<rect x='60' y='300' width='90' height='50' fill='#fff' stroke='#555'/><text x='98' y='330' font-weight='bold'>G</text>" +
            "<rect x='200' y='300' width='60' height='40' fill='#fff' stroke='#555'/><text x='224' y='325' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 16, text: "Shop", answer: "A" },
            { n: 17, text: "Café", answer: "D" },
            { n: 18, text: "Weaving workshop", answer: "E" },
            { n: 19, text: "Exhibition room", answer: "C" },
            { n: 20, text: "Pottery studio", answer: "F" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two biology students, Imogen and Kwame, discussing their experiment on plant growth under different colours of light with their tutor.",
      speakers: { T: { name: "Tutor", gender: "female" }, I: { name: "Imogen", gender: "female" }, K: { name: "Kwame", gender: "male" } },
      script: [
        { cue: "look", range: [21, 26] },
        { s: "T", t: "Come in, both of you. So, the light colour experiment. I've read the draft, and I'd like to go through it before you write the final version. Imogen, remind me how you decided which colours of light to use." },
        { s: "I", t: "Well, our first plan was to copy a study we'd found in a journal. They used six different colours, and we thought we'd just repeat it with a different plant." },
        { s: "K", t: "But you told us six was far too many for a six-week project, and you were right. So we went back to the biology. Chlorophyll absorbs mainly red and blue light, so those were the obvious ones to test, and we added green because leaves reflect green, which means in theory it should do very little. Then white light as the control." },
        { s: "T", t: "Good, that's a much better justification than 'the paper did it'. Did the lamps cause any trouble?" },
        { s: "I", t: "No, we had to order the LED lamps, but they arrived in a week. The trouble was the seedlings. We'd been warned about mould, so we were very careful about that, and we didn't have a single case. And we didn't overwater them either, we measured every drop." },
        { s: "K", t: "The problem was that the first batch of seedlings had been sown on different days by the technician. Some were already twice the height of others before we'd even switched the lamps on, so any difference we found would have been meaningless." },
        { s: "T", t: "So what did you do?" },
        { s: "K", t: "Started again, with seeds we sowed ourselves, all on the same morning. It cost us ten days." },
        { s: "T", t: "That was the right decision, and you should say so in the report. Now, the results. What did you expect, and what did you actually find?" },
        { s: "I", t: "Some of it was exactly what the textbooks say. The plants under red light grew tallest but had very thin stems, and the ones under blue light were the shortest, with thick stems and dark leaves. We'd read about both of those, so no surprise there." },
        { s: "K", t: "Green was the shock. We'd assumed almost nothing would grow, and instead the green light plants were taller than the ones under blue. Spindly and pale, admittedly, but tall. We measured them three times because we didn't believe it." },
        { s: "T", t: "The pale leaves you must have expected, though." },
        { s: "K", t: "Oh yes, that we expected. It was the height that surprised us." },
        { s: "I", t: "And the other thing we hadn't predicted was the control. We'd assumed white light would give the best growth overall, because it contains every wavelength. But the plants under the combined red and blue lamps actually grew more than the white light ones, by about fifteen per cent on dry weight." },
        { s: "T", t: "That's a well-known result in greenhouse research, actually, but it's a good one to have found yourselves. Now, for the final report, I had a few suggestions. What do you think about adding photographs?" },
        { s: "I", t: "I'd like to. We've got pictures of all the trays." },
        { s: "K", t: "But not from the same distance or in the same light, so you can't compare them. I don't think they'd add anything." },
        { s: "T", t: "I'd agree with Kwame, they're nice but not essential. What about measuring more than height? You've got the dried plants still, haven't you?" },
        { s: "K", t: "We have. We could measure leaf area from the pressed leaves, that's easy enough." },
        { s: "I", t: "Yes, let's do that, it would show the blue light effect much better than height does." },
        { s: "T", t: "Good. And at the moment you simply say that one group grew more than another. You need a statistical test to show whether the difference is real." },
        { s: "I", t: "We were worried about that. Would an analysis of variance be right?" },
        { s: "T", t: "It would. Come and see me on Thursday and we'll run it together." },
        { s: "K", t: "I also wondered about comparing our numbers with the journal paper we started from." },
        { s: "I", t: "Honestly, Kwame, we haven't got time. They used a different species and different lamps, and we'd spend a week explaining why the numbers don't match." },
        { s: "K", t: "Fair enough, I'll drop that." },
        { s: "T", t: "And before you ask, repeating the whole thing with another species is a project for next year, not for this report." },
        { cue: "continue", range: [27, 30] },
        { s: "T", t: "Let's go through the draft section by section. The introduction first." },
        { s: "I", t: "I wrote most of that. Is it too long?" },
        { s: "T", t: "No, the length is fine, and it reads well. What it lacks is support. You make five or six claims about how plants respond to light and you don't cite a single source for any of them. You've read the papers, so point to them." },
        { s: "K", t: "The method section was mine. I was worried that was too long as well." },
        { s: "T", t: "It isn't, but it's hard to picture. You describe where the lamps were, how far above the trays, how the trays were separated, all in words. One simple drawing of the set-up would replace a whole page of description, and it's what a reader will look at first." },
        { s: "K", t: "I can do that." },
        { s: "T", t: "Now, the results. Imogen, did you type the table yourself?" },
        { s: "I", t: "Yes, from Kwame's notebook." },
        { s: "T", t: "Then check the blue light column again. The mean height you give is larger than the tallest individual plant in that group, which isn't possible. I think a decimal point has moved." },
        { s: "I", t: "Oh no. I'll go back to the notebook tonight." },
        { s: "T", t: "And finally the discussion. The writing is clear, but about half of it simply tells me again what the results were. I've just read the results. What I want in the discussion is what they mean, and why green light did what it did. Cut the repetition and use the space for that." },
        { s: "K", t: "Understood. We'll have a new draft to you by the end of next week." },
        { s: "T", t: "Excellent. Off you go." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 22],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "Why did the students choose red, blue and green light for their experiment?", options: ["They were the colours used in a study they had read.", "They are the colours that leaves absorb or reflect.", "They were the only lamps available in the laboratory."], answer: "B" },
            { n: 22, text: "What problem did the students have with their first batch of seedlings?", options: ["Some of them were affected by mould.", "They were given too much water.", "They were not all the same age."], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [23, 24],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO results surprised the students?",
          options: [
            "Plants under green light grew taller than those under blue light.",
            "Plants under blue light had the shortest stems.",
            "Plants under red light had very thin stems.",
            "Plants under white light grew less than those under red and blue light.",
            "Plants under green light had pale leaves."
          ],
          questions: [{ n: 23 }, { n: 24 }],
          answer: ["A", "D"]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO additions do the students agree to make to their final report?",
          options: [
            "photographs of the plants",
            "measurements of leaf area",
            "a statistical test",
            "a comparison with a published study",
            "results for a second plant species"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["B", "C"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What does the tutor say about each section of the students' draft report?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Comments",
          options: [
            { letter: "A", text: "It is too long." },
            { letter: "B", text: "It needs references to other work." },
            { letter: "C", text: "It should include a drawing." },
            { letter: "D", text: "It uses too much technical language." },
            { letter: "E", text: "It repeats material from another section." },
            { letter: "F", text: "It contains a numerical error." }
          ],
          questions: [
            { n: 27, text: "Introduction", answer: "B" },
            { n: 28, text: "Method", answer: "C" },
            { n: 29, text: "Results", answer: "F" },
            { n: 30, text: "Discussion", answer: "E" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about sea otters and the kelp forests of the North Pacific.",
      speakers: { L: { name: "Lecturer", gender: "male" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. Today I want to use one animal, the sea otter, to introduce an idea that runs through the whole of this course, which is that some species matter far more to their ecosystems than their numbers would suggest. To do that, we first need to talk about kelp." },
        { s: "L", t: "Kelp is a large brown seaweed that grows along cold, rocky coasts, and under the right conditions it grows astonishingly fast, as much as half a metre in a single day. Where it is dense, it forms what are rightly called forests, with a canopy at the surface and a shaded understorey below, and like forests on land they are full of life. Hundreds of species of fish, crabs, snails and seabirds depend on kelp for food, and just as importantly for shelter, because the swaying fronds hide young fish from predators. The forests also do work that people value directly. By absorbing the energy of waves before they reach the shore, a healthy kelp bed protects beaches and harbours from erosion, and more recently we have come to appreciate how much carbon it locks away." },
        { s: "L", t: "Kelp has one serious enemy, and that is the sea urchin. Urchins are slow, spiny grazers, and on their own they are harmless enough, but in large numbers they are devastating, because of the way they feed. Rather than nibbling at the fronds, an urchin eats the kelp at its base, where it is anchored to the rock, so that an entire plant many metres long comes loose and drifts away. A dense front of urchins can strip a forest to bare rock, producing what ecologists call an urchin barren, and once a barren has formed it can persist for decades." },
        { s: "L", t: "This is where the sea otter comes in. The sea otter is the smallest marine mammal and, unusually, it lives in cold water without any blubber at all. Seals and whales keep warm with a thick layer of fat; the otter has none, and relies instead on the densest fur of any animal, around a million hairs on every square centimetre of its body, and on a furious metabolism. To fuel that metabolism, an otter must eat about a quarter of its own body weight every day, and much of what it eats is armoured. It is one of very few animals to use tools: it brings a stone up from the seabed, lays it on its chest as it floats on its back, and hammers shellfish against it until they break. Its favourite prey includes crabs, clams and, above all, sea urchins. One otter can eat dozens in a day." },
        { s: "L", t: "For most of history the otters kept the urchins in check across the whole North Pacific, from Japan round through Alaska to Mexico. Then, in 1741, a Russian expedition returned from the Bering Sea with otter skins, and the fur trade that followed was one of the most intense hunts of any animal ever recorded. Russian, British and American ships competed for pelts that fetched extraordinary prices in China. By 1911, when an international treaty finally banned the hunting, fewer than 2,000 otters survived, in a dozen scattered groups, out of a population that had probably numbered 300,000." },
        { s: "L", t: "Nobody at the time connected the disappearance of the otters with anything else. The connection was made in the 1970s, when researchers surveyed a chain of islands in Alaska, some of which otters had recolonised and some of which they had not. The contrast was stark. Around islands with otters, kelp forests flourished and were full of fish. Around islands without them, the seabed was carpeted with urchins and almost nothing else. The otter, in other words, was holding the entire system together, despite being a single species of modest numbers, and it became the textbook example of what we now call a keystone species." },
        { s: "L", t: "Protection worked, up to a point. Otters spread back along much of the Alaskan coast and into Canada, and a small population in central California grew slowly from about fifty animals to around three thousand. But the recovery has been fragile. In 1989 an oil spill in Alaska killed several thousand otters in a matter of weeks, because oil destroys the insulating property of their fur. In California, the population has stalled for twenty years, for several reasons. Great white sharks bite otters, apparently by mistake, and then leave them to die. Otters are also dying from a parasite that reaches the sea in run-off from the land, where its source is the waste of cats, a reminder that what happens on land does not stay on land." },
        { s: "L", t: "The newest threat is the one that most concerns me. In 2014 a prolonged marine heatwave struck the Pacific coast of North America, and at the same time a disease wiped out the sea stars that, alongside otters, had eaten urchins. Urchin numbers exploded, and in northern California, where there are no otters, more than ninety per cent of the kelp forest vanished within five years. Where otters are present, the forests have held on far better, which is the keystone effect in action once again. In the worst-affected areas, teams of divers are now removing urchins by hand to give the kelp a chance to return, and there are serious proposals to reintroduce otters to parts of the coast they have not occupied for two centuries. Next week we will look at how such a reintroduction would be assessed." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "Sea otters and kelp forests",
          lines: [
            "Kelp forests",
            "• kelp grows very quickly along cold, rocky coasts",
            "• provide food and [[31]] for hundreds of species",
            "• reduce erosion by absorbing the energy of [[32]]",
            "Sea urchins",
            "• feed on kelp at its [[33]], so whole plants are lost",
            "• can turn a forest into an 'urchin barren'",
            "Sea otters",
            "• have no [[34]], so depend on very dense fur",
            "• eat a quarter of their body weight daily",
            "• use [[35]] to break open shellfish",
            "History",
            "• hunted for fur from 1741",
            "• 1911: hunting banned by an international [[36]]",
            "Keystone species",
            "• 1970s study of Alaskan islands: without otters, seabed was covered in [[37]]",
            "Remaining threats",
            "• 1989: oil [[38]] killed thousands",
            "• California: sharks; a parasite which comes from the waste of [[39]]",
            "• 2014: heatwave and loss of sea stars led to huge increase in urchins",
            "• recovery efforts: [[40]] removing urchins; possible reintroduction of otters"
          ],
          questions: [
            { n: 31, answer: ["shelter"] },
            { n: 32, answer: ["waves"] },
            { n: 33, answer: ["base"] },
            { n: 34, answer: ["blubber", "fat"] },
            { n: 35, answer: ["stones", "stone"] },
            { n: 36, answer: ["treaty"] },
            { n: 37, answer: ["urchins"] },
            { n: 38, answer: ["spill"] },
            { n: 39, answer: ["cats"] },
            { n: 40, answer: ["divers"] }
          ]
        }
      ]
    }
  ]
});
