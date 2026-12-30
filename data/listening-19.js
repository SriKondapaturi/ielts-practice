// Listening Test 19 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L19", difficulty: "standard",
  title: "Listening Test 19",
  parts: [
    {
      number: 1,
      intro: "You will hear a woman phoning a cycle shop to arrange a repair and to ask about hiring a bicycle.",
      speakers: { M: { name: "Shop assistant", gender: "male" }, W: { name: "Daniela", gender: "female" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "M", t: "Good morning, Riverbank Cycles, Stuart speaking." },
        { s: "W", t: "Oh, hello. I've got a bike that needs some work doing, and I also wanted to ask about hiring one for a visitor. Is this a good moment, or are you busy?" },
        { s: "M", t: "No, it's fine, the shop's quiet. Let me just bring up a repair form and we'll do that first. What sort of bike is it?" },
        { s: "W", t: "It's a hybrid. Nothing fancy, I mostly use it for getting to work and back." },
        { s: "M", t: "A hybrid, fine. And can I take your name?" },
        { s: "W", t: "Yes, it's Daniela Pembury." },
        { s: "M", t: "Daniela. And is that Pembury with an E in the middle, P-E-M-B-E-R-Y?" },
        { s: "W", t: "No, it's a U. P-E-M-B-U-R-Y." },
        { s: "M", t: "P-E-M-B-U-R-Y. Thank you. And a phone number, so we can ring you when it's ready?" },
        { s: "W", t: "It's 0-7-4-5-5, 2-8-1, 9-3-6. Oh, no, hang on. I've just changed phones and I keep getting the last bit wrong. It's 9-6-3, not 9-3-6. So 0-7-4-5-5, 2-8-1, 9-6-3." },
        { s: "M", t: "2-8-1, 9-6-3. Got it. So, what's the trouble with the bike?" },
        { s: "W", t: "Well, I thought it was the brakes to begin with, because it was making a horrible noise going downhill, but a friend had a look and he says the brakes are fine. It's the gears. They keep slipping when I'm going uphill, and twice last week the chain came off completely." },
        { s: "M", t: "Right, so the gears need adjusting, and we'll check the chain while it's in, because if that's worn it would explain the slipping too. When can you bring it in?" },
        { s: "W", t: "I was hoping this Friday. That's the 12th, isn't it?" },
        { s: "M", t: "Let me look at the calendar. No, Friday's the 13th this month. The 12th is the Thursday." },
        { s: "W", t: "Oh. Friday the 13th. Well, let's hope that isn't a bad sign. Friday the 13th, then." },
        { s: "M", t: "Friday the 13th it is. Fridays are usually quiet, so we should get to it the same day. Just drop it off any time after nine." },
        { s: "W", t: "And how much is it likely to cost? Roughly." },
        { s: "M", t: "A gear adjustment is 25 pounds. If the chain needs replacing, that's another 10 on top, so I'd say budget for 35 pounds, and if it comes in under that, all the better." },
        { s: "W", t: "35. That's less than I feared, to be honest." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "And when would it be ready?" },
        { s: "M", t: "If you drop it off in the morning, I'd say it'll be ready by 4.30. We close at six, so there's plenty of time to collect it. I could probably have it done by three, but I'd rather say 4.30 and be safe than promise three and let you down." },
        { s: "W", t: "4.30 is perfect. I finish work at four anyway." },
        { s: "M", t: "Good. Now, you said something about hiring a bike as well?" },
        { s: "W", t: "Yes. My brother's visiting the week after next, and he'd like to come out cycling with me along the river. Do you hire bikes out?" },
        { s: "M", t: "We do. We've got hybrids, mountain bikes and electric bikes." },
        { s: "W", t: "He's not very fit, between you and me, and there are some steep bits on the route, so I was thinking an electric one would be best." },
        { s: "M", t: "That's what most people go for round here, with the hills. The electric bikes are 28 pounds a day during the week. At weekends it goes up to 40, because of the demand." },
        { s: "W", t: "We'd be going out on a Tuesday, so 28 pounds. That's fine. Does that include a helmet?" },
        { s: "M", t: "Yes. Every hire comes with a helmet and a lock, and we adjust the bike to fit the rider before you set off. He'll need to bring some photo identification, a driving licence or a passport, and we take a deposit on a card, which we refund when the bike comes back." },
        { s: "W", t: "A helmet and a lock. That's useful, because he won't be bringing anything with him. And where exactly are you? I've only ever ordered things from your website." },
        { s: "M", t: "We're at number 14 Tannery Road. That's T-A-N-N-E-R-Y. It's the road that runs down beside the river from the old bridge, so you can't really miss it. Don't go to the High Street, by the way. We used to have a shop there, but it closed last year and some people still turn up." },
        { s: "W", t: "14 Tannery Road. Got it. And is there anywhere to park?" },
        { s: "M", t: "There's a public car park directly opposite, and it's free for the first hour, which is plenty of time to drop a bike off." },
        { s: "W", t: "Perfect. Thanks ever so much, Stuart. I'll see you on Friday." },
        { s: "M", t: "See you Friday. Bye now." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Riverbank Cycles – Repair booking",
          lines: [
            "Example   Type of bike:   hybrid",
            "Customer details",
            "• Name: Daniela [[1]]",
            "• Phone: 07455 [[2]]",
            "The repair",
            "• Problem: the [[3]] need adjusting (chain to be checked)",
            "• Drop-off: Friday the [[4]]",
            "• Estimated cost: £[[5]]",
            "• Ready by: [[6]] p.m.",
            "Bike hire for brother",
            "• Type of bike: [[7]]",
            "• Weekday price: £[[8]] per day",
            "• Included: a helmet and a [[9]]",
            "• Shop address: 14 [[10]] Road (car park opposite)"
          ],
          questions: [
            { n: 1, answer: ["pembury"] },
            { n: 2, answer: ["281963"] },
            { n: 3, answer: ["gears"] },
            { n: 4, answer: ["13th", "13", "thirteenth"] },
            { n: 5, answer: ["35", "thirty-five"] },
            { n: 6, answer: ["4.30", "4:30", "430"] },
            { n: 7, answer: ["electric"] },
            { n: 8, answer: ["28", "twenty-eight"] },
            { n: 9, answer: ["lock"] },
            { n: 10, answer: ["tannery"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a guide talking to a group of visitors at the start of a heritage walk along a river.",
      speakers: { G: { name: "Guide", gender: "male" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "G", t: "Good afternoon, everyone, and welcome to the Weir Lane heritage walk. My name's Rowan, I'm one of the volunteer guides, and I'll be taking you along the river to the old mill this afternoon. Before we set off, a few words about the walk and what you're going to see." },
        { s: "G", t: "People often ask how the walk started. Some assume it was set up by the town museum, because the museum sells the leaflet and collects donations at the end, and the money does go to them. But the museum came on board later, and the council, which also gets the credit sometimes, only put up the signposts. The walk actually began six years ago as one of the events in the town's summer festival. It proved so popular that we carried on running it after the festival finished, and we now do it every Saturday from April to October." },
        { s: "G", t: "Normally the walk takes about two hours. Today it'll be nearer two and a half, I'm afraid, and I should explain why. The route is exactly the same as usual, and we'll finish at the mill as we always do, but the footbridge halfway along is being repainted this week and is closed, so instead of crossing there we'll walk up to the road bridge, cross, and come back down the other bank. It adds about twenty minutes, but it's a pleasant stretch and you'll get a view of the weir that you don't usually get." },
        { s: "G", t: "One of the buildings you'll see is the old grain warehouse, the big brick building opposite the mill. It's had a chequered history. It stood empty for nearly thirty years, and there was a plan about ten years ago to turn it into apartments, which fell through when the developer went out of business. There was also talk of the museum moving in there, but the building was too damp for the collection. Then a group of local artists took it over, and that's what it is today, a set of studios. Most of them are open on Saturdays, so do look in." },
        { s: "G", t: "And a tip for when we reach the mill. There's a café, which is good, and you can climb to the top floor for the view, but the thing I'd really recommend is the demonstration. At three o'clock the volunteers open the sluice and run the water wheel, which is the only time in the week it turns, and the noise of it is something you won't forget. We should arrive at about ten to three, so the timing works out well." },
        { cue: "continue", range: [15, 20] },
        { s: "G", t: "Now, let me show you the route on the map in your leaflet, so you know where things are. The river runs along the bottom of the map, from left to right, and that's the direction we'll be walking, so the river will be on your right the whole way. We're standing in the car park now, which is at the bottom left-hand corner. The path runs from here along the bank to the mill, which is at the far right-hand end, down by the water. The footbridge is roughly halfway along, and the church is at the top of the map, in the middle." },
        { s: "G", t: "First, the information board, which has a very good history of the river. It's right beside the car park, where the path begins, on the river side of the path. Have a quick look now if you like, because we won't stop there again." },
        { s: "G", t: "As we walk along, the first building we come to is the boathouse. It's on the bank, on your right, a little way before the footbridge. It was built for the rowing club in the 1890s and they still use it." },
        { s: "G", t: "Just past the footbridge, on your left, so on the far side of the path from the river, there's a picnic area under the trees. If anyone wants to stop for a snack, that's the place, and there are benches." },
        { s: "G", t: "Across the river, if you look over at the far end of the footbridge, you'll see a small white cottage. That's the lock-keeper's cottage. There hasn't been a lock keeper since the 1950s, but the cottage has been restored and we'll pass it when we come back along the other bank." },
        { s: "G", t: "Then, about halfway between the footbridge and the mill, there's a bird hide. It's on the river side, down a few steps from the path, and it's a good spot for kingfishers if we're quiet." },
        { s: "G", t: "And finally the warehouse I mentioned, the artists' studios. It's directly opposite the mill, on the far side of the path from the river, the tall brick building with the arched windows." },
        { s: "G", t: "Right, if everyone's ready, let's go. Keep to the path, please, because the bank is steep in places." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "The heritage walk was first organised", options: ["by the town museum.", "as part of a festival.", "by the town council."], answer: "B" },
            { n: 12, text: "What is different about today's walk?", options: ["It will take longer than usual.", "It will follow a shorter route.", "It will finish at a different place."], answer: "A" },
            { n: 13, text: "The old warehouse is now used as", options: ["apartments.", "a museum.", "artists' studios."], answer: "C" },
            { n: 14, text: "What does the guide particularly recommend at the mill?", options: ["having something to eat", "seeing the wheel turning", "going up to the top floor"], answer: "B" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the map below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Weir Lane riverside walk",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 640 440' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='10' y='10' width='620' height='420' fill='#f6f4ec' stroke='#555'/>" +
            "<text x='590' y='40' font-size='12' fill='#555'>N</text><line x1='596' y1='66' x2='596' y2='48' stroke='#555' stroke-width='2'/><polygon points='591,50 601,50 596,40' fill='#555'/>" +
            "<rect x='10' y='335' width='620' height='50' fill='#cfe3ee' stroke='none'/><text x='150' y='365' fill='#2a6f97' font-size='13'>RIVER</text>" +
            "<rect x='30' y='200' width='90' height='55' fill='#e4e0d4' stroke='#555'/><text x='40' y='232' font-size='12'>CAR PARK</text>" +
            "<rect x='525' y='283' width='85' height='46' fill='#e8dfcf' stroke='#555'/><text x='539' y='311' font-size='12'>OLD MILL</text>" +
            "<rect x='270' y='30' width='80' height='50' fill='#e8dfcf' stroke='#555'/><text x='282' y='60' font-size='12'>CHURCH</text>" +
            "<rect x='40' y='330' width='14' height='60' fill='#bbb' stroke='#555'/><text x='22' y='412' font-size='10' fill='#555'>ROAD BRIDGE</text>" +
            "<rect x='312' y='330' width='12' height='60' fill='#fff' stroke='#555'/><text x='330' y='352' font-size='10' fill='#555'>FOOTBRIDGE</text>" +
            "<path d='M75 258 L75 272 L560 272' stroke='#8a6d3b' stroke-width='2' stroke-dasharray='6 4' fill='none'/><text x='140' y='266' font-size='10' fill='#8a6d3b'>riverside path</text>" +
            "<rect x='130' y='285' width='60' height='38' fill='#fff' stroke='#555'/><text x='155' y='310' font-weight='bold'>A</text>" +
            "<rect x='235' y='285' width='60' height='38' fill='#fff' stroke='#555'/><text x='260' y='310' font-weight='bold'>B</text>" +
            "<rect x='335' y='210' width='60' height='38' fill='#fff' stroke='#555'/><text x='360' y='235' font-weight='bold'>C</text>" +
            "<rect x='290' y='392' width='60' height='36' fill='#fff' stroke='#555'/><text x='315' y='416' font-weight='bold'>D</text>" +
            "<rect x='415' y='285' width='60' height='38' fill='#fff' stroke='#555'/><text x='440' y='310' font-weight='bold'>E</text>" +
            "<rect x='535' y='210' width='60' height='38' fill='#fff' stroke='#555'/><text x='560' y='235' font-weight='bold'>F</text>" +
            "<rect x='140' y='140' width='60' height='38' fill='#fff' stroke='#555'/><text x='165' y='165' font-weight='bold'>G</text>" +
            "<rect x='440' y='210' width='60' height='38' fill='#fff' stroke='#555'/><text x='465' y='235' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Information board", answer: "A" },
            { n: 16, text: "Boathouse", answer: "B" },
            { n: 17, text: "Picnic area", answer: "C" },
            { n: 18, text: "Lock-keeper's cottage", answer: "D" },
            { n: 19, text: "Bird hide", answer: "E" },
            { n: 20, text: "Artists' studios", answer: "F" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two environmental science students, Imani and Oskar, talking to their tutor about a presentation they are preparing on managing roadside verges for wildflowers.",
      speakers: { T: { name: "Tutor", gender: "male" }, I: { name: "Imani", gender: "female" }, O: { name: "Oskar", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "So, Imani, Oskar, roadside verges. Not the most glamorous subject. How did you land on it?" },
        { s: "O", t: "It came out of an argument, really. Imani's mother is on the parish council, and all through the spring she was getting letters about the grass along the main road. Half of them complained it hadn't been cut, and the other half said it shouldn't be cut at all." },
        { s: "I", t: "I'd seen a council leaflet about leaving verges to flower, so I knew the idea existed, but it was the letters that interested me. Two groups of people looking at the same strip of grass and wanting opposite things. Oskar did his placement last summer in the highways department, which was useful for contacts afterwards, but that wasn't where it started." },
        { s: "T", t: "Fair enough. And how has the research gone?" },
        { s: "I", t: "Mixed. There's plenty published, that wasn't the issue, and it comes from all over, Britain, Germany, the Netherlands, North America. The problem is that the studies measure different things. Some count the species of flower, some count insects, some measure how much money the council saves, and hardly any of them do all three, so you can't set one against another." },
        { s: "O", t: "We spent a whole week trying to line them up before we realised the inconsistency was itself worth talking about." },
        { s: "T", t: "That's often the way. Now, you sent me your outline. I thought it was clear, but the opening worried me a bit. You start with a definition of a verge and then a page of statistics." },
        { s: "O", t: "Too dry?" },
        { s: "T", t: "I think so. I wouldn't open with one village in detail either, which is what Imani suggested in her note, because the range of places is your strength. What I'd do is put up two photographs of the same verge in May, one year mown short and the next year left to flower, and let the audience react before you show them any numbers." },
        { s: "I", t: "I like that. It gets people involved straight away." },
        { s: "T", t: "And your slides. I had a look at the draft." },
        { s: "O", t: "We know. There's far too much text. Imani wanted more maps, and I wanted a chart of the costs, and we ended up with both, plus all the words." },
        { s: "I", t: "We've agreed to cut the words right down. Six or seven on a slide at most, and we'll say the rest. The maps and the chart can stay, it's the text that's the problem." },
        { s: "T", t: "Good. That's the right instinct." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "What about the downside? A presentation that's all enthusiasm won't convince anyone." },
        { s: "I", t: "We've thought about that. The one that comes up most is safety, the idea that long grass hides the road at junctions. But every council we looked at keeps a short strip cut along the edge and at every junction, so drivers can see perfectly well. We decided that's a worry rather than a real problem, and we'll only mention it in passing." },
        { s: "O", t: "The same with litter. People assume long grass traps rubbish, but when researchers actually counted, there was no more litter on long verges than on short ones. It's just easier to see once the grass is cut. So that's not a concern we'll include either, except to knock it down." },
        { s: "I", t: "What we will include is the cuttings. If you let the grass grow and then cut it and leave the cuttings lying there, they rot down and feed the soil, and the coarse grasses crowd the flowers out. So the cuttings have to be collected, and most councils don't have the machinery for that. That's the serious one." },
        { s: "O", t: "And ticks. Long grass beside footpaths means more ticks, and the health people are genuinely worried about that. Two of the councils we spoke to had complaints from dog walkers, so that's definitely going in." },
        { s: "T", t: "Cost?" },
        { s: "O", t: "We looked at it. Cutting less often saves money in the first year, but collecting the cuttings costs more than mowing used to, so overall it's roughly neutral. It isn't really an argument either way. We'll leave it out." },
        { s: "T", t: "Sensible. Now, sources. Walk me through where each section is coming from, so I can see it's properly grounded." },
        { s: "I", t: "The first section is the history, how verges were looked after before mowing machines. There's surprisingly little in the textbooks, so that's coming almost entirely from the newspaper archive at the county library. There are reports from the 1930s of men cutting the verges by hand, and of the first machines arriving." },
        { s: "T", t: "Good. And the benefits?" },
        { s: "O", t: "That's the section on what long verges do for insects. For that we've got a journal article from last year, a proper controlled study, which compared insect numbers on mown and unmown stretches of the same road over three summers." },
        { s: "T", t: "And the regulations? That's where students usually go vague." },
        { s: "I", t: "We've got the actual council policy. It sets out which roads are cut, how often, and how wide the safety strip has to be. It's only twelve pages, so we've read the whole thing." },
        { s: "T", t: "Excellent. And the case study?" },
        { s: "O", t: "That's the main road where all this started. We've arranged an interview with the highways officer who manages it, and he's agreed to let us take photographs as well. We did think about using the documentary that was on television last year, but it was about a nature reserve, not roads, so it didn't fit." },
        { s: "T", t: "Then you're in good shape. Send me the revised slides by Thursday and we'll do a run-through next week." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "What first gave Imani and Oskar the idea for their presentation?", options: ["a leaflet produced by the council", "a disagreement among local residents", "Oskar's work placement"], answer: "B" },
            { n: 22, text: "What difficulty did they have with the published research?", options: ["There was very little of it.", "Most of it came from one country.", "The studies could not be compared."], answer: "C" },
            { n: 23, text: "The tutor advises them to begin the presentation with", options: ["a definition of the topic.", "a detailed account of one village.", "two contrasting photographs."], answer: "C" },
            { n: 24, text: "What do Imani and Oskar agree to change about their slides?", options: ["reduce the amount of text", "add more maps", "remove the chart"], answer: "A" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO concerns about leaving verges uncut will the students include in their presentation?",
          options: [
            "reduced visibility for drivers",
            "litter collecting in long grass",
            "the need to remove the cuttings",
            "an increase in ticks",
            "the cost to councils"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["C", "D"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What is the main source of information for each section of the presentation?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Sources",
          options: [
            { letter: "A", text: "a council document" },
            { letter: "B", text: "an interview" },
            { letter: "C", text: "a textbook" },
            { letter: "D", text: "a journal article" },
            { letter: "E", text: "a television documentary" },
            { letter: "F", text: "a newspaper archive" }
          ],
          questions: [
            { n: 27, text: "History of verge management", answer: "F" },
            { n: 28, text: "Benefits for insects", answer: "D" },
            { n: 29, text: "Rules and regulations", answer: "A" },
            { n: 30, text: "Case study", answer: "B" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about the history of street lighting.",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Today I want to trace the history of a technology so ordinary that most of us never think about it: the street light. For almost all of human history, when the sun went down, towns went dark, and I want to look at how that changed, what each change did to the way people lived, and why the subject has become controversial again in our own time." },
        { s: "L", t: "Let's start before public lighting existed at all. In a medieval European city, going out after dark was both difficult and dangerous, and anyone who had to do it carried their own light, or paid someone else to carry it. In London and Paris there was a whole trade of boys who waited at street corners and, for a small coin, would walk ahead of you carrying torches, bundles of rope dipped in pitch, to light your way home." },
        { s: "L", t: "The first attempts at public lighting put the responsibility on householders. From the fifteenth century onwards, a number of cities passed laws requiring every house on a main street to hang a lantern outside the door on winter evenings, with a candle burning inside it, until a fixed hour. These rules were widely ignored. Candles were expensive, the light was feeble, and the authorities had no reliable way of checking. But the principle was established that lighting the street was a public duty rather than a private convenience, and that was a significant shift." },
        { s: "L", t: "Real street lighting arrived in the seventeenth century, when cities began to erect lamps on posts and to pay men to tend them. These lamps burned oil, and the best oil, the one that burned brightest and with the least smoke, came from whales. The demand for it was one of the forces that drove the whaling industry across the oceans of the world. The lamplighter, with his ladder and his pole, became a familiar figure, going round at dusk to light each lamp and again at dawn to put it out, and the job survived in some cities well into the twentieth century." },
        { s: "L", t: "The next step was gas. Towards the end of the eighteenth century, engineers found that heating coal in a sealed vessel produced a gas that would burn with a steady flame, and that it could be piped through the streets to lamps. The first public gas lights were lit in London in 1807, and within thirty years most large cities in Europe and North America had gas works and miles of pipe beneath their pavements. The effect on city life was profound. For the first time, streets were bright enough to walk safely after dark, and shops, which had always closed at dusk, began to stay open into the evening. Theatres, restaurants and the whole culture of going out at night date from the gas era." },
        { s: "L", t: "Electricity arrived in the 1870s, and the first electric street lamps were arc lamps, in which a current jumps across a gap between two carbon rods. They were astonishingly bright, far too bright to put at street level, and several American cities solved the problem by building towers, some of them fifty metres high, with a cluster of arc lamps at the top, so that a whole district was lit by a kind of artificial moonlight. People complained that the light was harsh and the shadows confusing, and once ordinary bulbs became reliable in the 1880s, the towers were taken down and lamps returned to posts at a human height." },
        { s: "L", t: "For the first half of the twentieth century, street lights were simply electric bulbs, and the cost of running them was the main constraint. Then, in the 1930s, a new kind of lamp appeared, in which the light came from sodium vapour. Sodium lamps used a fraction of the electricity and lasted far longer, but they had a peculiarity: they produced an orange light in which almost all colours look the same, so that a red car and a green car are hard to tell apart. For sixty years the orange glow was what most of the world's cities looked like from the air." },
        { s: "L", t: "Which brings us to today, and the shift to LEDs. Light-emitting diodes have replaced sodium lamps in most cities over the last fifteen years, and the reason is straightforward. They use around half the energy of the lamps they replaced, and they can be dimmed and switched remotely. But they have reopened an old argument about how much light a city needs. Their white light scatters more in the atmosphere, and the glow above cities has grown, so that most people in Europe can no longer see the Milky Way. Biologists have shown that artificial light disrupts the behaviour of insects, which are drawn to the lamps in enormous numbers and die there, and of the birds and bats that feed on them. And the oldest justification for street lighting, that it makes streets safer, has turned out to be less solid than everyone assumed. Studies which compared streets before and after new lighting was installed, or which looked at areas where lights were switched off at midnight to save money, have found that the effect on crime is small and inconsistent. People feel safer in a lit street, which matters, but whether they are safer is a question that two centuries of street lighting have not settled." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "The history of street lighting",
          lines: [
            "Before public lighting",
            "• in medieval cities, people paid boys to walk in front of them carrying [[31]]",
            "• from the 15th century, householders on main streets had to hang a [[32]] outside the door",
            "Oil lamps (17th century)",
            "• the best oil was obtained from [[33]]",
            "• lamplighters lit the lamps at dusk and put them out at dawn",
            "Gas lighting",
            "• gas was made by heating [[34]]",
            "• first public gas lights: London, 1807",
            "• [[35]] no longer closed when it got dark",
            "Electricity",
            "• arc lamps were too bright for street level, so some American cities built tall [[36]]",
            "• sodium lamps (1930s) were cheap to run but gave an [[37]] light",
            "Today",
            "• LEDs use about half as much [[38]]",
            "• concerns: brighter night sky; harm to [[39]] and to the animals that eat them",
            "• evidence that lighting reduces [[40]] is weak"
          ],
          questions: [
            { n: 31, answer: ["torches"] },
            { n: 32, answer: ["lantern"] },
            { n: 33, answer: ["whales"] },
            { n: 34, answer: ["coal"] },
            { n: 35, answer: ["shops"] },
            { n: 36, answer: ["towers"] },
            { n: 37, answer: ["orange"] },
            { n: 38, answer: ["energy"] },
            { n: 39, answer: ["insects"] },
            { n: 40, answer: ["crime"] }
          ]
        }
      ]
    }
  ]
});
