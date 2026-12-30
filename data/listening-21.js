// Listening Test 21 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L21", difficulty: "harder",
  title: "Listening Test 21",
  parts: [
    {
      number: 1,
      intro: "You will hear a man phoning a woman who has advertised for someone to look after her house and her dog while she is away.",
      speakers: { W: { name: "Yvonne", gender: "female" }, M: { name: "Dominic", gender: "male" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "W", t: "Hello, Yvonne Grant speaking." },
        { s: "M", t: "Oh, hello. I'm ringing about your advert on the community noticeboard, for someone to look after your house and your dog while you're away in August. Is it still available?" },
        { s: "W", t: "It is, yes. I've had a couple of calls but nothing's settled. Can I take your name first?" },
        { s: "M", t: "Of course. It's Dominic Ashworth." },
        { s: "W", t: "Dominic. And is that Ashworth with a W in the middle?" },
        { s: "M", t: "Yes. A-S-H-W-O-R-T-H." },
        { s: "W", t: "A-S-H-W-O-R-T-H. Lovely. And a number I can reach you on, in case we get cut off?" },
        { s: "M", t: "It's a mobile. 0-7-9-4-1, 6-6-2, 0-5-8. Sorry, no, I've just changed it and I still muddle the new one up. It's 0-7-9-4-1, 6-6-2, 0-8-5." },
        { s: "W", t: "6-6-2, 0-8-5. Got it. Now, have you done this sort of thing before?" },
        { s: "M", t: "I have, twice. Last summer I looked after a cottage with two cats for a month, and before that a flat for a fortnight, though that was just plants, no animals. I've never had sole charge of a dog, I should say, but I grew up with one. I can give you the owners' details if you'd like a reference." },
        { s: "W", t: "That would be helpful, yes. Let me tell you about the dates. I fly out on the 3rd of August, quite early, so ideally you'd move in on the 2nd, the evening before. And I'm back on the 17th. Oh, wait. No, I've just looked at the booking, and the flight lands on the 18th, it's an overnight one. So the 18th of August." },
        { s: "M", t: "The 2nd to the 18th. That's fine. I'm a research student, so I can work from anywhere there's an internet connection." },
        { s: "W", t: "There's good wifi, don't worry. Now, whereabouts are you? I'm on the north side of town, which isn't on any bus route to speak of." },
        { s: "M", t: "I've got a bike, so that's no problem. What's the address?" },
        { s: "W", t: "It's 14 Juniper Road. That's J-U-N-I-P-E-R. It's the turning just after the garden centre." },
        { s: "M", t: "14 Juniper Road. I know the garden centre, so I'll find it." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "Now, the dog. He's called Biscuit, he's a spaniel, eleven years old, very friendly, no trouble at all except that he's on medication for his heart. It's a tablet every morning, and it needs to go in with his breakfast at 7.30. If it's much later than that he gets a bit wobbly." },
        { s: "M", t: "One tablet at 7.30, with breakfast. And does he have a second meal?" },
        { s: "W", t: "Yes, a small one at about six in the evening, but there's no tablet with that one. He has two walks a day, there's a park at the end of the road, and he can go off the lead there, he always comes back. The one thing I'd ask is that he isn't allowed on the furniture. He'll try it on with a new person, but he knows perfectly well. He sleeps in the hall, on his bed by the front door, and if you leave him there he settles straight away. People sometimes feel sorry for him and let him into the bedroom, and then he won't settle anywhere else for weeks." },
        { s: "M", t: "Understood. He sleeps in the hall, and I'll be firm about it." },
        { s: "W", t: "Thank you. Then there's a greenhouse at the bottom of the garden with my tomatoes in it, and in August they need water every other day, they dry out in a flash otherwise. The rest of the garden can look after itself, it's mostly shrubs, and if it rains you can forget the lot." },
        { s: "M", t: "Water the tomatoes every other day. That's easy enough. Can I ask about the fee?" },
        { s: "W", t: "Of course. The agency I looked at wanted 35 pounds a day, which seemed a lot, so I'm offering 25 pounds a day for a private arrangement, and I leave the fridge full and pay for Biscuit's food, obviously. If that seems fair to you." },
        { s: "M", t: "25 pounds a day. That's fine by me." },
        { s: "W", t: "Good. Now, keys. I'll leave a set with my neighbour, Mrs Pike, because I'll be gone before you arrive on the 2nd. She's at number 16, right next door, the house with the blue door. She knows all about it and she'll let you in." },
        { s: "M", t: "Mrs Pike at number 16. I'll remember the blue door." },
        { s: "W", t: "And before any of that, I'd like you to come and meet Biscuit and see the house, if you can. Would Wednesday evening suit you? Oh, no, hang on, I've got choir on Wednesday. Thursday. Let's say Thursday, about six?" },
        { s: "M", t: "Thursday at six is fine. I'll bring those references with me." },
        { s: "W", t: "Perfect. I'll see you then, Dominic. Thanks for calling." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "House-sitting arrangement",
          lines: [
            "Example   Pet to be looked after:   a dog",
            "Caller",
            "• Name: Dominic [[1]]",
            "• Mobile number: 07941 [[2]]",
            "• Previous experience: looked after a cottage with two [[3]]",
            "Dates",
            "• from 2 August to [[4]] August",
            "Address",
            "• 14 [[5]] Road (turning after the garden centre)",
            "The dog (Biscuit)",
            "• needs a tablet with his breakfast at [[6]] every morning",
            "• sleeps in the [[7]]",
            "Payment",
            "• £[[8]] per day (food provided)",
            "Arrangements",
            "• collect keys from the neighbour at number [[9]]",
            "• visit the house on [[10]] at 6 p.m."
          ],
          questions: [
            { n: 1, answer: ["ashworth"] },
            { n: 2, answer: ["662085"] },
            { n: 3, answer: ["cats"] },
            { n: 4, answer: ["18", "18th", "eighteenth"] },
            { n: 5, answer: ["juniper"] },
            { n: 6, answer: ["7.30", "7:30", "730"] },
            { n: 7, answer: ["hall"] },
            { n: 8, answer: ["25", "twenty-five"] },
            { n: 9, answer: ["16", "sixteen"] },
            { n: 10, answer: ["thursday"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a park ranger briefing a group of volunteers at the start of a tree-planting day.",
      speakers: { R: { name: "Ranger", gender: "female" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "R", t: "Good morning everyone, and thank you for coming out on such a cold morning. My name's Helena, I'm one of the rangers here at Crowfield Country Park, and I'm going to run through what we're doing today, where everything is, and a few safety points, and then we'll get you planting." },
        { s: "R", t: "First, why we're here. People often assume we're planting to replace the ash trees we lost to disease along the drive, and we will be doing that eventually, but not today. Some of you may also have read that the park wants more woodland for nesting birds, which is true, but that's a long-term plan for the far side of the hill. Today's planting is on the slope above the stream, and the reason is the stream itself. Every time we have heavy rain, soil washes off that bare slope into the water, and it's smothering the gravel beds where the fish lay their eggs. Tree roots will hold the bank together. So you're not really planting a wood this morning, you're protecting a river." },
        { s: "R", t: "Now, what you need. We've got a trailer full of spades and planting bars, so please leave your own tools in the car if you've brought any, because ours are the right size for the young trees we're planting and we don't want anyone's good spade going home with the wrong person. Gloves, likewise, are provided, and so is lunch, there's hot soup from twelve. The one thing we can't provide is footwear. The slope is muddy and it's steep in places, so if you're in trainers, I'm afraid I'll have to ask you to stay on the flat and help with the mulching instead. Boots with a proper grip, please, and if you haven't got them today, bring them next time." },
        { s: "R", t: "A word about what's in the ground. This whole area was farmed for centuries, and last year a volunteer turned up a medieval coin on the lower field. If your spade hits anything that isn't a stone or a root, a piece of pottery, some metal, a bit of worked flint, please stop, don't dig it out, and come and find one of the rangers. We've got a form to fill in and the county archaeologist likes to know exactly where things were found, so it's no use bringing it down to the visitor centre afterwards, however carefully you've photographed it. Leave it where it is and fetch us." },
        { s: "R", t: "We're planting about eight hundred trees today, a mix of native species. Most people expect oak, and there are some oaks in the bundles, but the majority, roughly two thirds, are willow, because willow roots quickly and loves wet ground, and the rest is a mix of alder and hawthorn. Please plant them in the order they're bundled. We've mixed them deliberately so you don't end up with a block of one species." },
        { cue: "continue", range: [15, 20] },
        { s: "R", t: "Now let me explain where everything is, because the park's bigger than it looks and I don't want to lose anyone. You came in through the main entrance at the bottom of the plan, by the visitor centre, which is where we're standing now. From here the main track runs straight up the middle of the park to the old oak at the top, that huge tree you can see from the car park. The stream runs down the whole of the right-hand side of the park, and about halfway up, on the left of the track, there's the lake." },
        { s: "R", t: "The tool trailer is right next to us. It's just to the right of the visitor centre, between the centre and the stream, so collect your spade and gloves there before you set off up the track." },
        { s: "R", t: "The first aid point is at the lake. There's a wooden shelter on the near side of the lake, the side facing the entrance, and that's where our first aider, Imran, will be all day with a radio. If anyone slips, that's where to go." },
        { s: "R", t: "The planting area, where you'll spend most of the day, is on the other side of the track from the lake, on the slope between the track and the stream, directly opposite the lake. Walk up the track until the lake is on your left, then turn right. You can't miss it, there are white flags marking the rows." },
        { s: "R", t: "Lunch is at the old oak. We've put up a marquee right beside it, at the very top of the track where the track ends, and the soup will be there from twelve. Please don't take soup up to the planting area, the slope's steep enough without carrying bowls." },
        { s: "R", t: "Toilets. There are toilets in the visitor centre, but there are temporary ones nearer the work. If you stand at the lake and look up the track, they're on the left of the track, between the lake and the oak, in the corner of the picnic field." },
        { s: "R", t: "And finally the tree nursery, where we grow on the trees for next year, and where the spare young trees go at the end of the day. That's in the very top left-hand corner of the park, beyond the toilets, behind a green fence. If you've got trees left over at four o'clock, they go there, not in the ground. Right. Any questions? No? Then grab a spade and let's go." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "The main purpose of today's planting is to", options: ["replace trees that died of disease.", "prevent soil being washed into the stream.", "create a habitat for nesting birds."], answer: "B" },
            { n: 12, text: "What should volunteers bring themselves?", options: ["suitable boots", "a spade", "gloves"], answer: "A" },
            { n: 13, text: "If volunteers dig up an unusual object, they should", options: ["take it to the visitor centre.", "photograph it and continue working.", "leave it in place and tell a ranger."], answer: "C" },
            { n: 14, text: "Most of the trees being planted today are", options: ["oak.", "willow.", "hawthorn."], answer: "B" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Crowfield Country Park",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f3f5ec' stroke='#555'/>" +
            "<text x='560' y='46' font-size='12' fill='#555'>N</text><line x1='566' y1='70' x2='566' y2='52' stroke='#555' stroke-width='2'/><polygon points='561,54 571,54 566,44' fill='#555'/>" +
            "<path d='M585 25 C 570 80, 595 140, 575 200 S 585 320, 570 395' stroke='#6fa8c9' stroke-width='6' fill='none'/><text x='548' y='250' font-size='11' fill='#2a6f97' transform='rotate(-90 548,250)'>STREAM</text>" +
            "<rect x='260' y='340' width='100' height='42' fill='#e8dfcf' stroke='#555'/><text x='268' y='357' font-size='11'>VISITOR</text><text x='268' y='372' font-size='11'>CENTRE</text>" +
            "<rect x='290' y='384' width='40' height='14' fill='#fff' stroke='#555'/><text x='248' y='412' font-size='11' fill='#555'>MAIN ENTRANCE</text>" +
            "<path d='M310 340 L310 100' stroke='#999' stroke-width='3' stroke-dasharray='6 4' fill='none'/><text x='316' y='300' font-size='11' fill='#777'>main track</text>" +
            "<circle cx='310' cy='62' r='26' fill='#9bc48a' stroke='#4a6b3a' stroke-width='2'/><text x='288' y='66' font-size='10' font-weight='bold' fill='#2f4a24'>OLD OAK</text>" +
            "<ellipse cx='200' cy='215' rx='60' ry='34' fill='#cfe3ee' stroke='#555'/><text x='183' y='220'>LAKE</text>" +
            "<rect x='400' y='336' width='80' height='44' fill='#fff' stroke='#555'/><text x='434' y='364' font-weight='bold'>A</text>" +
            "<rect x='140' y='336' width='80' height='44' fill='#fff' stroke='#555'/><text x='174' y='364' font-weight='bold'>B</text>" +
            "<rect x='160' y='262' width='80' height='40' fill='#fff' stroke='#555'/><text x='194' y='288' font-weight='bold'>C</text>" +
            "<rect x='380' y='178' width='110' height='70' fill='#fff' stroke='#555'/><text x='429' y='218' font-weight='bold'>D</text>" +
            "<rect x='360' y='40' width='90' height='44' fill='#fff' stroke='#555'/><text x='399' y='68' font-weight='bold'>E</text>" +
            "<rect x='190' y='110' width='80' height='44' fill='#fff' stroke='#555'/><text x='224' y='138' font-weight='bold'>F</text>" +
            "<rect x='40' y='40' width='90' height='54' fill='#fff' stroke='#555'/><text x='79' y='73' font-weight='bold'>G</text>" +
            "<rect x='460' y='96' width='80' height='44' fill='#fff' stroke='#555'/><text x='494' y='124' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Tool trailer", answer: "A" },
            { n: 16, text: "First aid point", answer: "C" },
            { n: 17, text: "Planting area", answer: "D" },
            { n: 18, text: "Lunch marquee", answer: "E" },
            { n: 19, text: "Toilets", answer: "F" },
            { n: 20, text: "Tree nursery", answer: "G" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two students, Greta and Theo, discussing their survey on students' use of the university library with their tutor.",
      speakers: { T: { name: "Tutor", gender: "female" }, R: { name: "Greta", gender: "female" }, H: { name: "Theo", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "Right, Greta, Theo, the library survey. Before we get into the results, remind me how you ended up with this topic, because I remember you were going to look at campus transport." },
        { s: "H", t: "We were. And I'd been complaining for months about never finding a seat in the library, so Greta thought we should do that instead." },
        { s: "R", t: "That was part of it, but what actually decided it was an email from the library. They're refurbishing the whole ground floor next summer, and they asked the department whether any students would collect some opinions to feed into the plans. It seemed silly to do a project nobody wanted when there was one somebody did." },
        { s: "T", t: "Sensible. Now tell me how you chose the people you asked." },
        { s: "H", t: "Our first plan was to email a random sample of five hundred students from the registry list, which would have been the proper way to do it. But after a fortnight we had forty-two replies, and most of those were from our own course." },
        { s: "R", t: "So we stood at the library entrance instead, with tablets, for a week, from nine until nine, and asked everyone who came in to answer six questions. We got just over seven hundred." },
        { s: "T", t: "Seven hundred is plenty. What came out of it that you didn't expect?" },
        { s: "R", t: "The borrowing figures were low, hardly anyone had taken out a printed book that term, but honestly we'd guessed that. And lots of people said they came in mainly to meet friends, which again we'd predicted. What neither of us saw coming was the time of day. More than a third of everyone we asked said their main library visit was after eight in the evening, and a surprising number said after ten. We'd assumed the building was basically empty by then." },
        { s: "H", t: "Which matters, because the current plan has the café closing at six." },
        { s: "T", t: "That's a useful finding. Now, I do have a reservation, and I think you know what it is." },
        { s: "H", t: "The sample." },
        { s: "T", t: "Not its size, seven hundred is more than most undergraduate projects manage, and I thought six questions was about right, any longer and people walk off. The problem is where you stood. If you only ask people on their way into the library, you learn nothing at all about the students who never come in, and for a refurbishment those might be the most important group. Why don't they come? What would bring them in?" },
        { s: "R", t: "Yes. We've got a very good picture of the users and no picture of the non-users." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "You're presenting this to the library committee in three weeks. What are you going to change before then?" },
        { s: "H", t: "I'd like to find a comparable survey from another university and set our numbers alongside theirs, to show whether our patterns are typical." },
        { s: "R", t: "I looked, and the only one I found used completely different questions, so I don't think we can compare them honestly. Not in three weeks, anyway. What I think we should do is take out the question about printed journals altogether. Nobody understood it." },
        { s: "H", t: "I'd rather keep it in and just explain that it confused people. Even that's a finding. But the thing we both said after the last meeting was that it's all tables of numbers at the moment, and a committee isn't going to read them. We need charts, something you can take in at a glance." },
        { s: "R", t: "Agreed, that's the first job. And the other thing, which we'd both put at the top, is to talk to the library staff themselves. The people on the desks see who comes in and when, every day, and we haven't asked them a single question. Three or four short interviews would tell us whether our numbers match what they see." },
        { s: "H", t: "Yes, that and the charts. The rest can wait until after the presentation." },
        { s: "T", t: "Fine. Let's go through the individual parts of the library, then, because that's what the committee will want. Start with the silent study room on the top floor." },
        { s: "R", t: "Hardly anyone mentioned it for most of the year. Then in the three or four weeks before exams it's completely full by nine in the morning and people are sitting on the floor in the corridor. So it isn't a question of making it bigger, it's a question of what to do with it the rest of the time." },
        { s: "T", t: "And the group study rooms?" },
        { s: "H", t: "The opposite problem. They're booked solid, all year, and the biggest single complaint in the whole survey was not being able to get one. People said they'd tried for days. There are only six, and some get used by one person on a laptop, which makes it worse." },
        { s: "T", t: "E-books?" },
        { s: "R", t: "That was interesting. Among undergraduates, usage is low and a lot of people said they prefer paper. Among the postgraduates it was the other way round, nearly all of them use e-books and very few borrow anything physical. So it's really a postgraduate resource at the moment, which the library didn't know." },
        { s: "T", t: "And the help desk on the ground floor, where the subject librarians sit?" },
        { s: "H", t: "Well, this is the one that shocked the library. Over half the people we asked didn't know what it was for, and a good many didn't know it was there at all. They thought it was for returning books. It isn't that people find it unhelpful, they've simply never used it." },
        { s: "T", t: "That alone justifies the project. Put it on your first slide." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "What finally made the students choose the library as their topic?", options: ["Theo's difficulty in finding somewhere to sit", "a request from the library for students' views", "a suggestion from their tutor"], answer: "B" },
            { n: 22, text: "How did the students collect most of their responses?", options: ["by asking students as they entered the library", "by emailing a random sample of students", "by questioning students on their own course"], answer: "A" },
            { n: 23, text: "Which result surprised the students most?", options: ["how many students came to the library to meet friends", "how few students borrowed printed books", "how many students used the library late in the evening"], answer: "C" },
            { n: 24, text: "What does the tutor see as the main weakness of the survey?", options: ["It excluded students who do not visit the library.", "It asked too many questions.", "It did not include enough people."], answer: "A" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO things do Greta and Theo agree to do before their presentation?",
          options: [
            "compare their results with a survey from another university",
            "remove a question that respondents found confusing",
            "present their findings in the form of charts",
            "interview members of the library staff",
            "shorten their written report"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["C", "D"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What did the students find out about each of the following parts of the library?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Findings",
          options: [
            { letter: "A", text: "Demand for it is far greater than the supply." },
            { letter: "B", text: "It is used mainly by postgraduate students." },
            { letter: "C", text: "Most students do not know what it is for." },
            { letter: "D", text: "It is heavily used only at one time of year." },
            { letter: "E", text: "It is more popular than it was five years ago." },
            { letter: "F", text: "Students find it too noisy." }
          ],
          questions: [
            { n: 27, text: "Silent study room", answer: "D" },
            { n: 28, text: "Group study rooms", answer: "A" },
            { n: 29, text: "E-books", answer: "B" },
            { n: 30, text: "Help desk", answer: "C" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about how glaciers shaped the landscape of a mountain valley.",
      speakers: { L: { name: "Lecturer", gender: "male" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good morning. Last week we looked at the valley on the map. Today I want to explain how it came to look the way it does, because almost every feature you can see from the road, the flat floor, the steep sides, the lake, the boulders in the fields, was made by ice, and quite recently in geological terms." },
        { s: "L", t: "Let me start with where the ice came from. Around twenty thousand years ago the climate here was far colder than today, and snow that fell in winter did not all melt in summer. It survived best in hollows high on the mountainside, and particularly in hollows that faced north, where the slope was in shadow for most of the day and the snow was protected from the warmth of the sun. Year after year the snow deepened, and compressed by the layers above, it turned to ice. Once the ice in a hollow was thick enough, it began to move. Ice is a solid, but under enough pressure it creeps, and a mass of it on a slope will flow slowly downhill, pulled by nothing more than its own weight. That moving mass is a glacier, and once it had spilled out of its hollow it followed the existing river valley." },
        { s: "L", t: "Now, how does ice shape rock? Clean ice on its own is not a very effective tool; what makes a glacier destructive is the material it carries. As it moves, it freezes onto loose rock and tears it from the valley sides and floor, and these fragments, some of them the size of a house, become embedded in the base of the ice. Dragged along under the enormous weight of the glacier, they grind across the bedrock exactly as a sheet of sandpaper does across a plank. Wherever the bare rock of the valley floor is exposed, you can find long parallel scratches cut into it. They all run the same way, and because they were made by stones dragged along in the ice, they record the direction in which the glacier was flowing. In this valley they point almost due east." },
        { s: "L", t: "Over thousands of years this grinding changed the whole shape of the valley. A river cuts a narrow, winding channel with a cross-section like a letter V. A glacier is wider and heavier and does not bend easily, so it cut straight through the spurs of rock the river had wound around, deepened the floor and steepened the walls, until the valley had the broad, flat-bottomed shape you see today. The small side valleys, which held much smaller glaciers, were not deepened nearly as much, so when the ice melted their floors were left high above the main valley. Streams coming down them now have nowhere to go but over the edge, and the line of waterfalls along the northern wall of the valley marks exactly where those side valleys end." },
        { s: "L", t: "So much for erosion. Everything the glacier removed had to be put down somewhere, and the deposits are just as revealing. Along the edges of the ice, and especially at its front, where the glacier melted as fast as it advanced, the rock debris it carried was dumped in long ridges. The geological term for these ridges is moraines, and there is a fine example across the mouth of the valley, a curving bank of rubble about thirty metres high. Then there are the boulders in the fields. Some are the size of a small car, and when you look closely you find that they are made of a kind of rock that does not occur anywhere in this valley. They were plucked from the mountains many kilometres away, carried on or in the ice, and left behind when it melted. Stones of that kind, which have travelled far from their source, are called erratics, and tracing their origin is one way we reconstruct the paths glaciers took. The third type of deposit is easiest to see from the air. On the valley floor near the mouth there is a group of low, smooth hills, each one oval, shaped rather like half an egg lying on its side, all pointing the same way. These are drumlins. They are made of debris that was moulded into shape beneath the moving ice, and their long axis, like the scratches, shows the direction of flow." },
        { s: "L", t: "Finally, what happened after the ice had gone. As the glacier melted, enormous quantities of water poured down the valley, carrying everything small enough to move. The fine material was washed right out to the plain, but the coarser material settled on the valley floor, and if you look at the banks of the river today you will see that the floor is made of a thick layer of gravel, in places more than twenty metres deep. That is why the farmland in the valley is so well drained. And the lake, which is the reason most visitors come, exists because of the moraine I described a moment ago. That ridge of rubble across the valley mouth holds back the river just as effectively as a wall of concrete would, so it acts as a natural dam, and the water that collects behind it is the lake. If the ridge were ever cut through, the lake would drain in a matter of days." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "How glaciers shaped the valley",
          lines: [
            "Origins of the ice",
            "• about 20,000 years ago, snow survived in high hollows, especially those facing [[31]]",
            "• thick ice flows downhill because of its own [[32]]",
            "Erosion",
            "• rock fragments frozen into the base of the ice scrape the bedrock like [[33]]",
            "• scratches in the rock show the [[34]] of the ice flow",
            "• valley became broad and flat-bottomed; side valleys left high up, now marked by [[35]]",
            "Deposition",
            "• ridges of rock debris at the edges and front of the glacier: [[36]]",
            "• boulders of a rock type from far away: [[37]]",
            "• smooth oval hills formed under the ice: [[38]]",
            "After the ice",
            "• meltwater left a thick layer of [[39]] on the valley floor",
            "• the ridge across the valley mouth acts as a natural [[40]], creating the lake"
          ],
          questions: [
            { n: 31, answer: ["north"] },
            { n: 32, answer: ["weight"] },
            { n: 33, answer: ["sandpaper"] },
            { n: 34, answer: ["direction"] },
            { n: 35, answer: ["waterfalls"] },
            { n: 36, answer: ["moraines", "moraine"] },
            { n: 37, answer: ["erratics", "erratic"] },
            { n: 38, answer: ["drumlins", "drumlin"] },
            { n: 39, answer: ["gravel"] },
            { n: 40, answer: ["dam"] }
          ]
        }
      ]
    }
  ]
});
