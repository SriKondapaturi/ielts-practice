// Listening Test 10 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L10", difficulty: "standard",
  title: "Listening Test 10",
  parts: [
    {
      number: 1,
      intro: "You will hear a man phoning a community cycling centre to ask about a bicycle repair and maintenance workshop.",
      speakers: { W: { name: "Organiser", gender: "female" }, M: { name: "Duncan", gender: "male" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "W", t: "Good morning, Wheelwright Community Cycling Centre, Joanne speaking. How can I help?" },
        { s: "M", t: "Oh, hello. I saw something about a bike maintenance workshop that you run, and I wanted to find out a bit more about it." },
        { s: "W", t: "Of course. We actually run two courses, a beginners' course and an advanced one. The advanced course is for people who already do most of their own repairs and want to learn things like wheel building. Which were you thinking of?" },
        { s: "M", t: "Definitely beginners. I can just about pump up a tyre, and that's as far as it goes." },
        { s: "W", t: "Then beginners it is. Let me tell you about the next one. It was due to start on the 14th of March, but I'm afraid that course is already full. The one after it starts on the 21st of March, and there are still four places on that." },
        { s: "M", t: "The 21st. That would actually suit me better, because I'm away the weekend before. How long does the course run?" },
        { s: "W", t: "It used to be eight weeks, but people were dropping out towards the end, so we've condensed it. It's now six weeks, with one session a week." },
        { s: "M", t: "Six weeks. And which day are the sessions?" },
        { s: "W", t: "Saturday mornings. We start at ten... no, sorry, I'm looking at the advanced course there. The beginners' session starts at half past nine and finishes at half past twelve, with a break in the middle for tea." },
        { s: "M", t: "Half past nine until half past twelve. That's fine. And what does it cost?" },
        { s: "W", t: "The standard fee is 110 pounds. But if you live in the borough it's 95 pounds, because the council subsidises the course for residents. Do you live locally?" },
        { s: "M", t: "I do, yes. So that's 95 pounds for me. Does that include everything?" },
        { s: "W", t: "It includes all six sessions and a printed manual, which you keep. It covers everything we do on the course, so you can refer back to it afterwards. The only thing it doesn't include is parts. If your own bike needs a new chain, say, you pay for the chain, but at cost price." },
        { s: "M", t: "That seems reasonable. Do I need to bring my own tools?" },
        { s: "W", t: "No, please don't. There's a full set at every workbench, and it's better if everyone learns on the same tools. We provide aprons as well, because it does get oily. What you do need to bring is a pair of gloves. Ordinary work gloves are fine, the kind you'd use in the garden. People forget, and then they spend the whole week with black fingernails." },
        { s: "M", t: "Gloves. I'll remember." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "Right, shall I take your details and reserve one of those places for you? Can I have your name?" },
        { s: "M", t: "Yes, it's Duncan Pembridge." },
        { s: "W", t: "Could you spell the surname for me?" },
        { s: "M", t: "It's P-E-M-B-R-I-D-G-E." },
        { s: "W", t: "P-E-M-B-R-I-D-G-E. Thank you. And your address?" },
        { s: "M", t: "It's 48 Hawthorn Road." },
        { s: "W", t: "Hawthorn? Could you spell that for me?" },
        { s: "M", t: "Yes, H-A-W-T-H-O-R-N. Number 48." },
        { s: "W", t: "Lovely, that's in the borough, so the lower fee applies. And a phone number, in case we need to contact you about the course?" },
        { s: "M", t: "My mobile is best. It's 0-7-7-3-4, 5-5-2, 8-1-9." },
        { s: "W", t: "0-7-7-3-4, 5-5-2, 8-1-9. Great. Now, two more questions, which help us plan the sessions. What sort of bike will you be bringing?" },
        { s: "M", t: "It's a road bike. Well, actually, strictly speaking it's a hybrid. It's got the flat handlebars, it just has quite thin tyres." },
        { s: "W", t: "A hybrid, then. That's useful to know, because the gears are different on a mountain bike and we set the benches up in advance. And lastly, how did you hear about us? We have to ask for our funding report." },
        { s: "M", t: "Let me think. It wasn't the website, I only looked at that afterwards. I saw a poster, in the library, on the noticeboard by the entrance." },
        { s: "W", t: "A poster at the library. Excellent, we put those up last month and I wasn't sure anyone had noticed them. So, I've reserved you a place on the course starting on the 21st of March. You'll get an email with directions and a reminder to bring your gloves." },
        { s: "M", t: "Wonderful. Thanks very much for your help." },
        { s: "W", t: "You're welcome. See you in March." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Wheelwright Community Cycling Centre – Maintenance workshop",
          lines: [
            "Example   Level of course:   beginners",
            "Course details",
            "• Next available course starts on [[1]] March",
            "• Length of course: [[2]] weeks",
            "• Time: Saturdays, from [[3]] until 12.30",
            "• Cost for local residents: £[[4]] (includes a printed manual)",
            "• Tools and aprons provided; participants must bring [[5]]",
            "Personal details",
            "• Name: Duncan [[6]]",
            "• Address: 48 [[7]] Road",
            "• Mobile number: 07734 [[8]]",
            "• Type of bike: [[9]]",
            "• Heard about the course from a [[10]] in the library"
          ],
          questions: [
            { n: 1, answer: ["21", "21st"] },
            { n: 2, answer: ["6", "six"] },
            { n: 3, answer: ["9.30", "9:30", "930", "9.30am"] },
            { n: 4, answer: ["95"] },
            { n: 5, answer: ["gloves"] },
            { n: 6, answer: ["pembridge"] },
            { n: 7, answer: ["hawthorn"] },
            { n: 8, answer: ["552819"] },
            { n: 9, answer: ["hybrid"] },
            { n: 10, answer: ["poster"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a guide welcoming a group of visitors to a botanical garden.",
      speakers: { G: { name: "Guide", gender: "female" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "G", t: "Good morning, everybody, and welcome to Marlow Hill Botanical Garden. My name's Christine and I'm one of the volunteer guides here. Before we set off on the walk, I'm going to tell you a little about the garden, then a few practical points, and then I'll go through the plan you were given at the gate so that you can find your way around after the tour." },
        { s: "G", t: "First, a bit of history. People often assume that a garden like this was laid out as a public park for the townspeople, and others think it must always have belonged to the university, because the university runs it today. In fact it was planted in 1790 by a local doctor, who needed a reliable supply of the plants he used to treat his patients and was tired of buying them from travelling sellers who couldn't be trusted. His herb beds are still here, and we'll see them later. The university only took the garden over in the 1920s, and it was opened to the public after that." },
        { s: "G", t: "Now, you've picked a very good week to come. A lot of visitors ask about our orchid display, which is quite famous, but I'm afraid that finished last Sunday, and the sculpture exhibition that some of you may have read about doesn't open until next month. What you can see this month, and only this month, is the flowering of a tree in the glasshouse that comes from the mountains of central Asia and flowers only once in about ten years. The last time it flowered was in 2015, so if you miss it now, you'll have a long wait. It's the main reason the garden is so busy today." },
        { s: "G", t: "A few practical things. You're very welcome to walk on the lawns, and you can take photographs anywhere you like, including inside the glasshouse, which surprises people who've been to other gardens. The one thing I do have to ask is that you don't feed the ducks on the lake. I know it's tempting, especially with children, but bread is bad for them, and the leftovers rot in the water and affect everything else that lives there. There are signs by the lake explaining this, but they're small, so please pass the message on." },
        { s: "G", t: "Finally, people often ask how they can support the garden, because we get no money from the council. Lots of visitors offer to volunteer, which is wonderful, but I have to be honest and say that we have more volunteers than we can train at the moment, and there's a waiting list. The shop sells plants that we grow here, and the profits do come to the garden, but they're quite small. What really keeps us going is membership. It costs ten pounds a month, you can visit as often as you like, and it's the membership money that pays for our seed collecting trips abroad. So if you want to help, that's the most useful thing you can do." },
        { cue: "continue", range: [15, 20] },
        { s: "G", t: "Right, the plan. You're standing at the entrance, which is at the bottom of the plan. The main path runs straight up from the entrance to the glasshouse, which is the large building right at the top. The lake is on your left, about halfway up, and the café is the building just to your right as you come through the entrance." },
        { s: "G", t: "Before you set off, you may want to know where the shop is. It's the small building on your left as you come through the entrance, tucked into the bottom left corner of the garden, right against the wall. It's open until five." },
        { s: "G", t: "Now, walk up the main path. When you draw level with the lake, look to your right. Directly opposite the lake, on the other side of the path, you'll see the herb garden. That's where the doctor's original beds are, and the plants are labelled with what they were once used for." },
        { s: "G", t: "Carry on up the main path past the lake. Between the top end of the lake and the glasshouse, on the left of the path, is the Japanese garden. It's quite small and enclosed by a hedge, so it's easy to walk past, but look out for the wooden gate." },
        { s: "G", t: "From the Japanese garden, if you walk west along the north shore of the lake, away from the main path, you come to the rock garden. It's in the far top left corner of the garden, built up against the western wall, and it's at its best in spring." },
        { s: "G", t: "You'll probably need the toilets at some point. They're not at the café, as most people expect. They're in the low building immediately to the right of the glasshouse, at the top of the main path." },
        { s: "G", t: "And lastly, the picnic lawn, for those of you who've brought lunch. That's in the top right corner of the garden. Take the path that runs past the herb garden and keep going until you reach the corner. Please don't picnic on the open ground on the right side of the garden between the café and the herb garden. Those are the nursery beds, where we raise young plants, and they're closed to the public. The lawn directly below the lake is also closed at the moment, because it's being re-seeded." },
        { s: "G", t: "Okay, if everyone's ready, let's begin with the herb garden." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "The garden was originally created in order to", options: ["grow plants for medical use.", "provide teaching material for a university.", "give the townspeople a public park."], answer: "A" },
            { n: 12, text: "What is special about the garden this month?", options: ["a display of orchids", "an exhibition of sculpture", "the flowering of a rare tree"], answer: "C" },
            { n: 13, text: "Visitors are asked not to", options: ["walk on the grass.", "feed the ducks.", "take photographs in the glasshouse."], answer: "B" },
            { n: 14, text: "According to the guide, the best way to support the garden is to", options: ["become a member.", "work as a volunteer.", "buy plants from the shop."], answer: "A" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Marlow Hill Botanical Garden",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f6f3ea' stroke='#555'/>" +
            "<rect x='255' y='32' width='110' height='60' fill='#e3eef5' stroke='#555'/><text x='268' y='67' font-size='12'>GLASSHOUSE</text>" +
            "<ellipse cx='170' cy='215' rx='70' ry='48' fill='#cfe3ee' stroke='#555'/><text x='152' y='220'>LAKE</text>" +
            "<rect x='270' y='360' width='80' height='30' fill='#fff' stroke='#555'/><text x='275' y='380' font-size='12'>ENTRANCE</text>" +
            "<rect x='380' y='335' width='80' height='40' fill='#fff' stroke='#555'/><text x='402' y='360' font-size='12'>CAFÉ</text>" +
            "<path d='M310 360 L310 92' stroke='#999' stroke-dasharray='4 3' fill='none'/>" +
            "<path d='M310 165 L525 165 L525 120' stroke='#999' stroke-dasharray='4 3' fill='none'/>" +
            "<text x='560' y='50' font-size='12' fill='#555'>N</text><line x1='565' y1='78' x2='565' y2='56' stroke='#555'/><polygon points='560,60 565,52 570,60' fill='#555'/>" +
            "<rect x='40' y='340' width='90' height='50' fill='#fff' stroke='#555'/><text x='80' y='370' font-weight='bold'>A</text>" +
            "<rect x='40' y='50' width='110' height='70' fill='#fff' stroke='#555'/><text x='90' y='90' font-weight='bold'>B</text>" +
            "<rect x='130' y='290' width='90' height='45' fill='#fff' stroke='#555'/><text x='170' y='318' font-weight='bold'>C</text>" +
            "<rect x='350' y='180' width='90' height='65' fill='#fff' stroke='#555'/><text x='390' y='217' font-weight='bold'>D</text>" +
            "<rect x='470' y='40' width='110' height='80' fill='#fff' stroke='#555'/><text x='520' y='85' font-weight='bold'>E</text>" +
            "<rect x='470' y='265' width='100' height='55' fill='#fff' stroke='#555'/><text x='515' y='298' font-weight='bold'>F</text>" +
            "<rect x='385' y='40' width='65' height='45' fill='#fff' stroke='#555'/><text x='412' y='68' font-weight='bold'>G</text>" +
            "<rect x='180' y='100' width='90' height='55' fill='#fff' stroke='#555'/><text x='220' y='132' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Shop", answer: "A" },
            { n: 16, text: "Herb garden", answer: "D" },
            { n: 17, text: "Japanese garden", answer: "H" },
            { n: 18, text: "Rock garden", answer: "B" },
            { n: 19, text: "Toilets", answer: "G" },
            { n: 20, text: "Picnic lawn", answer: "E" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two media students, Nadia and Elliot, planning a podcast project with their tutor.",
      speakers: { T: { name: "Tutor", gender: "male" }, N: { name: "Nadia", gender: "female" }, E: { name: "Elliot", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "So, Nadia, Elliot, you've decided on a podcast for your group project. Last time we spoke you were still choosing a topic. Where have you got to?" },
        { s: "N", t: "We've settled on student life, basically a series for students at this university about living here. Finding somewhere to live, eating, exams, that kind of thing." },
        { s: "T", t: "I did suggest local history, if you remember." },
        { s: "E", t: "You did, and we thought about it seriously. We also considered doing something on climate. But the problem with both of those was that we'd have to go out and find experts and persuade them to talk to us, and we've only got eight weeks." },
        { s: "N", t: "Whereas with student life, everyone we need is on campus already. We can record interviews between lectures. That was really what decided it. We did worry that there are already dozens of podcasts about student life, but none is about this university." },
        { s: "T", t: "That's a practical reason, and it's a good one. Now, roles. Who's doing what?" },
        { s: "E", t: "The original plan was that I'd present all the episodes and Nadia would produce them, do the editing and so on, because she's done that before." },
        { s: "N", t: "But we recorded a trial episode last week, with just Elliot talking, and honestly it was a bit flat. Twenty minutes of one voice." },
        { s: "E", t: "She's right. So we've changed that. We're both going to present, and we'll take turns leading each episode, one of us asking the questions and the other adding comments. We'll still share the editing." },
        { s: "T", t: "Good, two voices nearly always work better. And who exactly is it for? Be precise, because that affects everything else." },
        { s: "N", t: "We went back and forth on this. At first we thought of people deciding whether to apply here, but the university already produces a lot of material for them. And it's not really for staff either, though they might find it interesting." },
        { s: "E", t: "It's for first years, in their first term. The people who've just arrived and don't know where anything is or how anything works." },
        { s: "T", t: "That's a clear audience. Keep it in mind every time you record. Now, I've read your plan, and I do have one worry." },
        { s: "N", t: "Is it the length? We know twenty minutes might be too long." },
        { s: "T", t: "No, length you can fix in the edit, and the sound quality in your trial was fine. What concerns me is consent. You're recording students talking about things like money problems and exam stress. You need a signed form from every single person you record, before you record them, and you need to be clear about how the recording will be used. If someone changes their mind later, you must be able to take their part out." },
        { s: "E", t: "We hadn't really thought about that. We'll sort out a form this week." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "Now, equipment. What are you borrowing from the media department, and what are you providing yourselves?" },
        { s: "N", t: "The microphones we'll definitely get from the department. The ones they have are far better than anything we could buy, and they said we can book them for the whole term." },
        { s: "E", t: "Headphones I've got my own. They're decent ones, and it's only one of us who needs to monitor the sound at a time." },
        { s: "T", t: "And what are you recording onto? Laptops?" },
        { s: "N", t: "We'll edit on our own laptops, but for recording we thought a portable recorder would be better, because we want to record in different places around campus. The department has two of those, so we'll borrow one of them." },
        { s: "E", t: "We did ask about microphone stands, but they've only got the big studio ones. We'll just buy a couple of cheap desk stands online. They're about ten pounds each." },
        { s: "T", t: "That all sounds sensible. Let's look at the episodes themselves. You've listed four. Tell me about each one and what you're thinking." },
        { s: "N", t: "The first on the list is about finding somewhere to live. Our thought is that this one should come out before the others. Students start looking for next year's housing in November, which is absurdly early, so the advice needs to be out there by the end of October." },
        { s: "T", t: "Agreed. Release that one first. Next?" },
        { s: "E", t: "Food on campus. Where to eat, what's good value, that sort of thing. For this one we don't want to sit in a studio. We want to record it in the main dining hall at lunchtime, walking round with the recorder, talking to people as they queue, with all the background noise. It'll sound much more alive." },
        { s: "T", t: "That's a nice idea, as long as the noise doesn't drown the voices. Test it first. And the one on exams?" },
        { s: "N", t: "Coping with exam stress. We were going to do it as students swapping tips, but we've decided that isn't enough. We want to invite someone from the counselling service, so that there's an expert voice giving advice that's actually reliable, not just what worked for one person." },
        { s: "T", t: "Yes, on a topic like that you need someone qualified. And the last one?" },
        { s: "E", t: "Part-time work. How to find a job, how many hours are realistic, and so on. The problem is we've got far too much material. We've already lined up twelve people to interview for that episode alone, and it could easily run to an hour." },
        { s: "T", t: "Then either cut it back hard or split it into two. An hour is far too long for your audience. Right, send me the consent form when you've drafted it, and let's meet again in two weeks." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "Why did the students choose student life as their topic?", options: ["Their tutor recommended it.", "No similar podcast existed.", "It would be easy to find people to interview."], answer: "C" },
            { n: 22, text: "Who will present the podcast?", options: ["Nadia only", "Elliot only", "Nadia and Elliot together"], answer: "C" },
            { n: 23, text: "The podcast is intended mainly for", options: ["people thinking of applying to the university.", "students in their first term.", "members of staff."], answer: "B" },
            { n: 24, text: "The tutor's main concern about the project is", options: ["the length of the episodes.", "the quality of the sound.", "getting permission from the people recorded."], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO items will the students borrow from the media department?",
          options: [
            "microphones",
            "headphones",
            "a portable recorder",
            "a laptop",
            "microphone stands"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["A", "C"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What do the speakers decide about each of the following episodes?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Decisions",
          options: [
            { letter: "A", text: "It needs a guest with specialist knowledge." },
            { letter: "B", text: "It should be recorded outside the studio." },
            { letter: "C", text: "It should be released before the others." },
            { letter: "D", text: "It may be too long." },
            { letter: "E", text: "It requires permission from the university." },
            { letter: "F", text: "It should be dropped from the series." }
          ],
          questions: [
            { n: 27, text: "Finding somewhere to live", answer: "C" },
            { n: 28, text: "Food on campus", answer: "B" },
            { n: 29, text: "Coping with exam stress", answer: "A" },
            { n: 30, text: "Part-time work", answer: "D" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about how plants survive in deserts.",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. Last week we looked at what makes a desert: not heat, but a shortage of water. Today I want to look at the plants that live in hot deserts, and at the ways they have solved a problem that would kill an ordinary plant within days. I'll organise the lecture around four strategies: storing water, limiting the water that is lost, finding water in the first place, and finally choosing the right moment to grow at all." },
        { s: "L", t: "Let's begin with storage, because it's the strategy everyone knows. The cactus is the obvious example. A cactus has no proper leaves at all. Instead, the part of the plant that swells with water is the stem, which in the largest species can be several metres tall and hold hundreds of litres. The surface of the stem is pleated, like an accordion, and the pleats are there for a reason. After rain the plant can take up water very quickly, and the pleats open out so that the stem can expand without splitting. During a long dry period the pleats close up again as the water is used." },
        { s: "L", t: "Storing water is pointless, of course, if it simply evaporates again, and so the second strategy is to limit loss. The whole outer surface of a cactus, and of most desert plants, is covered in a thick layer of wax. It's the same substance that gives an apple its shine, only much thicker. It seals the surface almost completely, so that water can escape only through the small pores that the plant uses to take in air." },
        { s: "L", t: "This brings us to leaves, which are the main place where ordinary plants lose water. Desert plants deal with their leaves in several ways. The cactus solution is the most drastic. Over millions of years its leaves have been reduced to spines, which have almost no surface from which water can evaporate. The spines also do two other jobs: they discourage animals from eating the plant, and, in species where they are dense enough, they cast a fine shade over the stem that keeps it cooler. A second approach, found in many desert shrubs, is to have small leaves that are simply shed as soon as the dry season begins, so that the plant spends most of the year as bare twigs. And a third approach is colour. Many desert plants look silver or grey rather than green. That is because the leaves are covered in tiny hairs, which reflect a large part of the sunlight before it can heat the leaf. Finally, there is the question of timing within the day. An ordinary plant opens its pores in daylight, when it needs air for photosynthesis. Many desert plants do the opposite. They keep their pores sealed through the heat of the day and open them only at night, when the air is cooler and far less water is lost, storing what they take in until the sun returns." },
        { s: "L", t: "The third strategy is finding water, and this is a story about roots. Desert plants tend to follow one of two very different designs. The cactus, once again, takes the first approach. Its roots do not go deep. Instead, they are shallow, spreading out just below the surface over an area far wider than the plant itself. The reason is that desert rain rarely penetrates more than a few centimetres before it evaporates, so a root a metre down would never see it. A wide net just under the surface catches even a light shower before the water disappears. Other plants take the opposite approach. Some desert shrubs send a single root straight down, far deeper than the plant is tall, until it reaches groundwater that may lie thirty metres or more below the surface. Once it gets there, the plant is largely independent of rain altogether." },
        { s: "L", t: "The fourth strategy is the subtlest. It's to avoid the drought entirely by living only when water is available. The desert annuals do this. For most of the year these plants do not exist as plants at all. They survive as seeds, sometimes for a decade or more. Now, the danger for a seed is that it might sprout after a light shower and then die when the ground dries out a week later. The annuals have a remarkable safeguard against this. The outer layer of the seed, the coat, contains a chemical that stops the seed from germinating, and this chemical dissolves only slowly in water. A brief shower is not enough to wash it away. Only prolonged, heavy rain, the kind that will soak the ground deeply enough for the plant to complete its life, removes it. When that happens, the whole desert germinates together, flowers within weeks, sets seed and dies, and the ground is bare again until the next big rain, which may be years away." },
        { s: "L", t: "Timing matters for flowering as well. Many desert plants open their flowers after dark, when the air is cool, and that means they cannot rely on bees. Instead their flowers are large, pale and strongly scented so that they can be found in the darkness, and they are pollinated mainly by bats, which travel considerable distances between plants in a single night. Next week we'll look at what happens to these relationships when the climate of a desert begins to change." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "How desert plants survive",
          lines: [
            "Storing water",
            "• cactus: water is held in the [[31]], which has pleats that allow it to expand",
            "Limiting water loss",
            "• surface sealed by a heavy coating of [[32]]",
            "• cactus leaves have become [[33]], which also protect the plant and provide shade",
            "• some shrubs drop their leaves in the dry season",
            "• silver or grey plants: fine [[34]] on the leaves reflect sunlight away",
            "• many species open their pores only at [[35]]",
            "Finding water",
            "• cactus: [[36]] roots spreading over a wide area",
            "• some shrubs: one long root reaching down to [[37]]",
            "Timing of growth",
            "• annuals survive most of the year as [[38]]",
            "• a chemical in the seed [[39]] prevents germination until heavy rain",
            "• night-flowering plants are pollinated mainly by [[40]]"
          ],
          questions: [
            { n: 31, answer: ["stem"] },
            { n: 32, answer: ["wax"] },
            { n: 33, answer: ["spines"] },
            { n: 34, answer: ["hairs"] },
            { n: 35, answer: ["night"] },
            { n: 36, answer: ["shallow"] },
            { n: 37, answer: ["groundwater"] },
            { n: 38, answer: ["seeds"] },
            { n: 39, answer: ["coat"] },
            { n: 40, answer: ["bats"] }
          ]
        }
      ]
    }
  ]
});
