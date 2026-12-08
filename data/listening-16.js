// Listening Test 16 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L16", difficulty: "harder",
  title: "Listening Test 16",
  parts: [
    {
      number: 1,
      intro: "You will hear a man phoning a veterinary clinic to book an appointment for his cat.",
      speakers: { W: { name: "Receptionist", gender: "female" }, M: { name: "Daniel", gender: "male" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "W", t: "Good morning, Harbourside Veterinary Clinic, Sandra speaking. How can I help?" },
        { s: "M", t: "Oh, hello. I'd like to make an appointment for my cat, please. It isn't urgent, I don't think, but I'd like someone to have a look at her." },
        { s: "W", t: "Of course. Have you been to us before?" },
        { s: "M", t: "No, we've only just moved to the area. We were registered with a practice in Bristol before." },
        { s: "W", t: "That's fine, I'll set you up as a new client. Can I start with your name?" },
        { s: "M", t: "It's Daniel Lindgren." },
        { s: "W", t: "Could you spell the surname for me?" },
        { s: "M", t: "Yes, it's L-I-N-D-G-R-E-N." },
        { s: "W", t: "L-I-N-D-G-R-E-N. Thank you. And a phone number, in case the vet needs to reach you?" },
        { s: "M", t: "The mobile's the best one. It's 0-7-4-5-2, 8-8-1, 3-0-9." },
        { s: "W", t: "0-7-4-5-2, 8-8-1, 3-0-9. Lovely. Now, tell me about the cat. What's her name?" },
        { s: "M", t: "She's called Pepper." },
        { s: "W", t: "And how old is Pepper?" },
        { s: "M", t: "She's 6. No, hang on, I always get this wrong. She was 7 in March. So she's 7." },
        { s: "W", t: "7, I'll put. And do you know roughly what she weighs? It helps the vet if we need to work out any doses." },
        { s: "M", t: "She was about 4 and a half kilos the last time she was weighed, but that was over a year ago and she's definitely put on a bit since then. I'd say about 5 now." },
        { s: "W", t: "I'll put 5, and the vet can weigh her properly when you come in. So what seems to be the problem?" },
        { s: "M", t: "Well, for the last couple of days she's been coughing. Actually, no, it isn't really a cough, it's more of a sneeze. She's been sneezing a lot, especially in the mornings, and her eyes look a bit watery." },
        { s: "W", t: "Sneezing for two days. Is she still eating and drinking normally?" },
        { s: "M", t: "Yes, she's eating fine, and she's still going outside. She just sounds a bit snuffly." },
        { s: "W", t: "That's good. It's probably nothing serious, but it's sensible to have her checked." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "Let's find you a time. When would suit you?" },
        { s: "M", t: "Later this week, if possible. I'm working from home on Thursday, so Thursday the 14th would be ideal." },
        { s: "W", t: "Let me look. Thursday. I'm afraid Thursday's completely full, we've got a vaccination clinic running all day. I could do Friday the 15th, though, if that's any good." },
        { s: "M", t: "Friday the 15th. Yes, I can make that work." },
        { s: "W", t: "Morning or afternoon?" },
        { s: "M", t: "Morning, please, before I start work." },
        { s: "W", t: "The first free slot I have is at a quarter past ten. Oh, no, sorry, that one's just gone, it's showing as booked on the system now. I can do twenty to eleven." },
        { s: "M", t: "Twenty to eleven. That's fine." },
        { s: "W", t: "So that's Friday the 15th at ten forty. You'll be seeing Ms Farrow, she's one of our senior vets and she's very good with nervous cats." },
        { s: "M", t: "Great. And what will it cost?" },
        { s: "W", t: "A standard consultation is 38 pounds. If she needs any medication or tests, that's extra, but the vet will talk to you about costs before doing anything. Just so you know, if you came at the weekend it would be 45, because of the out-of-hours rate, but on a Friday it's the standard 38." },
        { s: "M", t: "38, right. Do I need to bring anything?" },
        { s: "W", t: "Just Pepper, really. Please bring her in a proper carrier, rather than a basket or wrapped in a blanket. We have a lot of dogs in the waiting room and cats feel much safer in something they can't climb out of. And if you have any records from your old vet, you could ask them to email them to us, but there's no rush." },
        { s: "M", t: "A carrier. Yes, we've got one. And where exactly are you? I know you're down near the water somewhere." },
        { s: "W", t: "We're on Harbour Road. That's H-A-R-B-O-U-R. If you come along the main road from the town centre, go past the station and turn left at the roundabout, and we're on the right, directly next to the petrol station. People sometimes go to Harbour Street by mistake, which is on the other side of the river, so do look out for the petrol station." },
        { s: "M", t: "Harbour Road, next to the petrol station. Is there parking?" },
        { s: "W", t: "There's a small car park behind the building, with room for about six cars, and it's free for clients." },
        { s: "M", t: "Perfect. Thank you very much." },
        { s: "W", t: "You're welcome. We'll see you and Pepper on Friday." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Harbourside Veterinary Clinic – New client appointment",
          lines: [
            "Example   Animal:   cat",
            "Owner",
            "• Name: Daniel [[1]]",
            "• Mobile: 07452 [[2]]",
            "Cat",
            "• Age: [[3]] years",
            "• Weight: approximately [[4]] kg",
            "• Problem: has been [[5]] for two days",
            "Appointment",
            "• Date: Friday [[6]] May",
            "• Time: [[7]]",
            "• Cost of consultation: £[[8]]",
            "• Bring the cat in a [[9]]",
            "Address",
            "• [[10]] Road, next to the petrol station"
          ],
          questions: [
            { n: 1, answer: ["lindgren"] },
            { n: 2, answer: ["881309", "881 309"] },
            { n: 3, answer: ["7", "seven"] },
            { n: 4, answer: ["5", "five"] },
            { n: 5, answer: ["sneezing"] },
            { n: 6, answer: ["15", "15th", "fifteenth"] },
            { n: 7, answer: ["10.40", "10:40", "1040"] },
            { n: 8, answer: ["38"] },
            { n: 9, answer: ["carrier"] },
            { n: 10, answer: ["harbour"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a guide at a wildlife park talking to a group of visitors about the day's programme.",
      speakers: { G: { name: "Guide", gender: "female" } },
      script: [
        { cue: "look", range: [11, 15] },
        { s: "G", t: "Good morning, everyone, and welcome to Thornbury Wildlife Park. My name's Rosa and I'm one of the education officers here. I'll be your guide for the first part of the morning, and after that you're free to explore on your own. Before we set off, I want to run through today's programme, because there have been a few changes, and then I'll show you the layout of the park using the map on the back of your leaflet." },
        { s: "G", t: "So, first, the programme. Normally at eleven o'clock we have the big cat feeding talk, and I know from the booking forms that quite a few of you were hoping to see it. Unfortunately our senior keeper, who gives that talk, is off sick today, and nobody else is trained to feed the lions in front of the public. So I'm afraid the feeding talk is cancelled. In its place, at eleven, we're running a reptile handling session in the education room, where you'll be able to hold a snake and a tortoise and ask the keepers anything you like. The children usually love it, and it's included in your ticket." },
        { s: "G", t: "Second, the woodland. The woodland walk at the top of the park is closed this morning. It's not because of tree work, which is what the sign says. That's an old sign and I keep asking for it to be changed. The real reason is that our deer are giving birth at the moment, and the mothers get very stressed if people walk through. The path reopens at two o'clock, once the keepers have checked on them, so if you want to do the walk, leave it until the afternoon." },
        { s: "G", t: "Third, lunch. The café is open all day, and today they're doing a soup and sandwich deal, which is good value. But I'd honestly suggest bringing your own food if you can, because with the school groups in, the queue at the café between twelve and one can be forty minutes long. There are plenty of picnic tables, and you're welcome to eat anywhere in the park except inside the animal houses." },
        { s: "G", t: "Now, a word about what we actually do here, because people sometimes think a wildlife park is just a day out. The park runs several conservation programmes, and the one we're best known for is our work with the wildcat. There are thought to be fewer than two hundred genuinely wild ones left in this country, and we breed them here for release. We also have red squirrels, and a pair of cranes that visitors always ask about, but those animals aren't part of a breeding programme. They're here for education. The wildcats are the reason this park exists." },
        { s: "G", t: "And if you'd like to help, people often ask about volunteering. We'd love to say yes, but the volunteer programme is full until next spring and there's a waiting list. What really makes a difference is becoming a member. Membership costs less than three ordinary visits, you get in free for a year, and the money goes directly into the breeding programme. You can also adopt an animal, which makes a nice present, but to be honest the adoption packs cost us almost as much to produce as they raise, so membership is the thing." },
        { cue: "continue", range: [16, 20] },
        { s: "G", t: "Right, the map. You're standing at the entrance, which is at the bottom of the map, in the middle. The main path runs straight up from the entrance to the lake, which is the large area of water in the centre, and then continues on past the lake to the top of the park. The woodland I mentioned is in the top left corner. The café is the building on the right-hand side near the bottom, and the building on the left of the entrance is the ticket office, where you came in." },
        { s: "G", t: "Let's start with the otter pool, because it's the most popular thing here. Follow the main path up past the lake, and keep going. The otter pool is right at the top of the main path, where the path ends, directly beyond the lake. Feeding is at half past two." },
        { s: "G", t: "The picnic area is on the way there. As you walk up from the entrance towards the lake, it's on your left, about halfway between the entrance and the lake. There are tables, and it's sheltered from the wind." },
        { s: "G", t: "The bird of prey arena is where the flying display happens at three. It's the big open space in the top right-hand corner of the park. To get to it, you go round the right-hand side of the lake and carry on up and to the right." },
        { s: "G", t: "The gift shop. People expect it to be at the entrance, but it isn't quite. It's on the right as you come in, between the entrance and the café. The café is the further building of the two, and the shop is the nearer one. It sells the adoption packs and the membership forms, as well as the usual things." },
        { s: "G", t: "And finally, the first aid point. It used to be in the café, but we moved it this year because the café was too crowded to get to in a hurry. It's now in the small hut on the left-hand bank of the lake, on the west side, facing the water. There's a green cross on the door and a member of staff is always within radio contact. Right, if everyone's ready, let's go and see the otters." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 15],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "Why has the big cat feeding talk been cancelled?", options: ["A member of staff is unavailable.", "The lions are not well.", "The enclosure is being repaired."], answer: "A" },
            { n: 12, text: "The woodland walk is closed this morning because", options: ["trees are being cut down.", "animals are having their young.", "the path is being resurfaced."], answer: "B" },
            { n: 13, text: "What does the guide recommend doing for lunch?", options: ["buying the café's special offer", "bringing food from home", "eating before twelve o'clock"], answer: "B" },
            { n: 14, text: "Which animal is the focus of the park's breeding programme?", options: ["the wildcat", "the red squirrel", "the crane"], answer: "A" },
            { n: 15, text: "According to the guide, the best way for visitors to support the park is to", options: ["become a volunteer.", "adopt an animal.", "take out membership."], answer: "C" }
          ]
        },
        {
          type: "diagram",
          range: [16, 20],
          instructions: [
            "Label the map below.",
            "Write the correct letter, A-H, next to Questions 16-20."
          ],
          caption: "Thornbury Wildlife Park",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f6f3ea' stroke='#555'/>" +
            "<g transform='translate(575,45)'><line x1='0' y1='18' x2='0' y2='-14' stroke='#333' stroke-width='2'/><polygon points='0,-18 -5,-8 5,-8' fill='#333'/><text x='-5' y='-22' font-size='11'>N</text></g>" +
            "<rect x='30' y='30' width='170' height='110' fill='#d4e3c4' stroke='#555'/><text x='70' y='90' font-size='13'>WOODLAND</text>" +
            "<ellipse cx='310' cy='210' rx='95' ry='55' fill='#cfe3ee' stroke='#555'/><text x='292' y='215'>LAKE</text>" +
            "<rect x='270' y='365' width='80' height='30' fill='#fff' stroke='#555'/><text x='275' y='385' font-size='12'>ENTRANCE</text>" +
            "<rect x='160' y='360' width='95' height='35' fill='#e9e4d8' stroke='#555'/><text x='166' y='381' font-size='10'>TICKET OFFICE</text>" +
            "<rect x='470' y='330' width='80' height='40' fill='#e9e4d8' stroke='#555'/><text x='493' y='355' font-size='12'>CAFÉ</text>" +
            "<path d='M310 365 L310 265' stroke='#999' stroke-dasharray='4 3' fill='none'/>" +
            "<path d='M310 155 L310 100' stroke='#999' stroke-dasharray='4 3' fill='none'/>" +
            "<path d='M405 210 Q440 170 455 120' stroke='#999' stroke-dasharray='4 3' fill='none'/>" +
            "<rect x='40' y='300' width='80' height='40' fill='#fff' stroke='#555'/><text x='75' y='325' font-weight='bold'>A</text>" +
            "<rect x='140' y='190' width='65' height='40' fill='#fff' stroke='#555'/><text x='167' y='215' font-weight='bold'>B</text>" +
            "<rect x='415' y='190' width='65' height='40' fill='#fff' stroke='#555'/><text x='442' y='215' font-weight='bold'>C</text>" +
            "<rect x='255' y='45' width='110' height='50' fill='#fff' stroke='#555'/><text x='305' y='75' font-weight='bold'>D</text>" +
            "<rect x='455' y='40' width='125' height='75' fill='#fff' stroke='#555'/><text x='512' y='82' font-weight='bold'>E</text>" +
            "<rect x='375' y='330' width='80' height='40' fill='#fff' stroke='#555'/><text x='410' y='355' font-weight='bold'>F</text>" +
            "<rect x='170' y='295' width='80' height='40' fill='#fff' stroke='#555'/><text x='205' y='320' font-weight='bold'>G</text>" +
            "<rect x='40' y='180' width='80' height='40' fill='#fff' stroke='#555'/><text x='75' y='205' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 16, text: "Otter pool", answer: "D" },
            { n: 17, text: "Picnic area", answer: "G" },
            { n: 18, text: "Bird of prey arena", answer: "E" },
            { n: 19, text: "Gift shop", answer: "F" },
            { n: 20, text: "First aid point", answer: "B" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two geography students, Freya and Kasim, discussing their fieldwork on noise levels in the city with their tutor.",
      speakers: { T: { name: "Tutor", gender: "male" }, F: { name: "Freya", gender: "female" }, K: { name: "Kasim", gender: "male" } },
      script: [
        { cue: "look", range: [21, 26] },
        { s: "T", t: "So, Freya, Kasim, you've finished the fieldwork for the noise mapping project. Six sites across the city, measured morning and evening over two weeks. Before we look at the numbers, I'd like to go through each site in turn, because the circumstances matter when we interpret the data. Shall we start with the railway station?" },
        { s: "K", t: "Yes. The station was the one that gave us the most trouble, actually. Not the noise, the equipment. On the third morning the battery in the sound meter died halfway through the session, and we didn't notice until we got back and looked at the file. So we had to go back and do the whole station series again the following week." },
        { s: "F", t: "There was building work going on next to the station too, which we thought would dominate, but when we looked at the data the trains and the taxis were actually louder than the construction." },
        { s: "T", t: "Good, make sure you say that in the report. And the hospital?" },
        { s: "F", t: "That was awkward. We'd emailed the hospital to say what we were doing, but the message obviously hadn't reached the security team. On the first evening a guard came over and told us we couldn't record anything on hospital property and we'd have to go. We ended up standing on the pavement outside the main gate, which is public land, so the readings are from there." },
        { s: "T", t: "That's a limitation but not a serious one. The park?" },
        { s: "K", t: "The park was the one that surprised us. We'd expected it to be the quietest site by a long way, and in the evenings it was. But in the mornings it was nearly as loud as the shopping street, because the ring road runs along the north side and the trees don't block anything." },
        { s: "F", t: "Neither of us had predicted that. We'd chosen it as a control, really." },
        { s: "T", t: "Interesting. The shopping street?" },
        { s: "F", t: "The shopping street was fairly predictable in the week, but at the weekend it was a different place. The Saturday readings were about ten decibels above the Tuesday ones, which is a doubling of loudness to the ear. So for that site, which day you measured mattered far more than the time of day." },
        { s: "T", t: "And the school?" },
        { s: "K", t: "The school was straightforward. We measured at the gate at drop-off time, which we assumed would be noisy, and it was busy, but the average stayed below the level the health guidance recommends for residential areas. It was the only site that did." },
        { s: "T", t: "And the last one, the riverside path?" },
        { s: "F", t: "The riverside was quiet, but those are the readings I trust least. It's very exposed along the river, and on two of the mornings the wind was strong enough to produce a roar over the microphone. We had a foam cover on it, but you can see the spikes in the data." },
        { s: "T", t: "You'll need to flag those, or remove them with a justification." },
        { cue: "continue", range: [27, 30] },
        { s: "T", t: "Now, limitations. Every fieldwork report needs an honest section on method. What would you put in it?" },
        { s: "F", t: "One thing that bothered me is that we didn't always hold the meter at the same height. Sometimes it was on the tripod and sometimes Kasim was holding it." },
        { s: "K", t: "I don't think that made any real difference. The tripod was at one and a half metres and I'm not much taller than that. I'd leave it out." },
        { s: "F", t: "Fine. But I do think we should say that we only measured at two times of day. Morning and evening tells you nothing about the middle of the day or the night." },
        { s: "K", t: "Agreed, that's the biggest gap. The council's own data uses four periods." },
        { s: "T", t: "What about the meter itself? Did you calibrate it before each session?" },
        { s: "K", t: "No. We checked it against the calibrator on the first day and then never again." },
        { s: "F", t: "Which we should have done every time. That has to go in." },
        { s: "K", t: "Yes, I accept that. Another thing is that we only had one meter, so we could never measure two sites at exactly the same time." },
        { s: "F", t: "I thought about that, but I don't think it matters for what we're doing, because we're comparing averages over two weeks, not single moments." },
        { s: "T", t: "I'd agree with Freya there. And distance from the road?" },
        { s: "K", t: "We kept to ten metres everywhere, as the guidance says, so that's consistent." },
        { s: "T", t: "Good. Now, the presentation. You've got fifteen minutes. What are you planning to show?" },
        { s: "F", t: "The centrepiece will be a map of the city with the six sites coloured according to their average level. We've already drafted it and it works well on a screen." },
        { s: "K", t: "I also wanted to play short recordings from each site, so people could hear the difference." },
        { s: "T", t: "I'd be careful with that. Fifteen minutes goes very quickly, and recordings tend to eat time without adding much to the argument. Keep them for the appendix if you like." },
        { s: "K", t: "Okay. What we will do, though, is put our figures next to the council's published figures for the same districts. In four of the six they match quite closely, and in the park they don't, which is a story in itself." },
        { s: "T", t: "That's exactly the kind of thing the examiners want to see. Anything else?" },
        { s: "F", t: "We talked about making recommendations to the council, but we decided that's beyond what two weeks of data can support." },
        { s: "K", t: "And we did think about interviewing residents, but there wasn't time, so that would be for a follow-up project." },
        { s: "T", t: "Sensible. All right, send me the draft slides by Monday." }
      ],
      questionGroups: [
        {
          type: "matchfeatures",
          range: [21, 26],
          instructions: [
            "What do the students say about the measurements at each site?",
            "Choose SIX answers from the box and write the correct letter, A-H, next to Questions 21-26."
          ],
          optionsTitle: "Comments",
          options: [
            { letter: "A", text: "The readings were higher at night than during the day." },
            { letter: "B", text: "The level depended on the day of the week." },
            { letter: "C", text: "The main source of noise was construction work." },
            { letter: "D", text: "The readings were affected by the weather." },
            { letter: "E", text: "The results surprised the students." },
            { letter: "F", text: "The measurements had to be repeated." },
            { letter: "G", text: "The students were asked to leave." },
            { letter: "H", text: "The level was within the recommended limit." }
          ],
          questions: [
            { n: 21, text: "Railway station", answer: "F" },
            { n: 22, text: "Hospital", answer: "G" },
            { n: 23, text: "Park", answer: "E" },
            { n: 24, text: "Shopping street", answer: "B" },
            { n: 25, text: "School", answer: "H" },
            { n: 26, text: "Riverside path", answer: "D" }
          ]
        },
        {
          type: "mcq-multi",
          range: [27, 28],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO weaknesses in their method do the students agree to include in their report?",
          options: [
            "the meter was not always held at the same height",
            "measurements were taken at too few times of day",
            "the meter was not checked regularly",
            "only one meter was available",
            "measurements were taken too close to roads"
          ],
          questions: [{ n: 27 }, { n: 28 }],
          answer: ["B", "C"]
        },
        {
          type: "mcq-multi",
          range: [29, 30],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO things will the students include in their presentation?",
          options: [
            "a map showing noise levels",
            "recordings made at the sites",
            "a comparison with official figures",
            "recommendations for the council",
            "interviews with local residents"
          ],
          questions: [{ n: 29 }, { n: 30 }],
          answer: ["A", "C"]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about fermentation in food.",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. Today's lecture is about fermentation, which is probably the oldest food technology we have and, at the moment, one of the most fashionable. I want to look at what it actually is, where it came from, what the health claims amount to, and what the food industry is doing with it now." },
        { s: "L", t: "Let's start with the science, because the word is used loosely. Fermentation is what happens when microbes, that is bacteria, yeasts or moulds, feed on the sugars in a food and turn them into something else. Depending on the microbe, the products are alcohol, gases, or acids. Yeast on grape sugar gives you alcohol and carbon dioxide, which is wine, and the same reaction in dough gives you the bubbles in bread. Bacteria working on the sugars in milk or cabbage produce acids, mainly lactic acid, and that is yoghurt or sauerkraut. The acid matters more than it sounds. It lowers the pH of the food, making it sour, and most of the bacteria that cause food to rot or make us ill cannot grow in acid conditions. So the fermenting microbes effectively protect the food by making the environment hostile to their competitors." },
        { s: "L", t: "That brings us to history, because that protection is why humans started doing this. Long before refrigeration, which is barely a century old for most households, the central problem of food was not producing it but making it last. Fermentation was one of the few ways of preserving food through the winter, alongside drying and salting, and it had the advantage of working on things that could not easily be dried, like milk. How old is it? The earliest direct evidence comes from chemical traces in pottery. Jars found in northern China contain residues of a fermented drink made from rice, honey and fruit, and they are about 9,000 years old. Fermented food is almost certainly older than that, but before pottery there is nothing left for us to find. What is striking is that none of the great fermented foods was invented in the sense that we would use the word. Bread, cheese and beer were all discovered by accident, when milk was left in a warm place or grain got wet, and then refined over thousands of years by people who had no idea that microbes existed. The microbes themselves were only identified in the nineteenth century." },
        { s: "L", t: "Now, the health claims, which is what most people want to know about. The argument runs like this. Fermented foods such as yoghurt, kefir and kimchi contain live bacteria. We know that the community of bacteria living in the human gut affects digestion, immunity and possibly mood. So eating live bacteria should benefit the gut. It is a plausible chain of reasoning, and there is some good evidence behind parts of it. Certain fermented milks do reduce the duration of some kinds of diarrhoea, for example. But I want you to notice how far the general claim runs ahead of the specific findings. Most of the trials are small, often fewer than fifty people. Most test a single strain of bacteria, at a dose far higher than any food would deliver, and the results for one strain tell you nothing about another. And there is a practical problem that the marketing tends to skip over. Many of the fermented products on supermarket shelves are heated after fermentation, to make them stable and give them a longer shelf life, and heating kills the bacteria. A pickled vegetable that can sit in a cupboard for two years contains no living microbes at all. It may still taste good and it may still be nutritious, but the particular benefit being advertised is not there." },
        { s: "L", t: "Finally, the industry. Traditional fermentation is variable. A cheese made in one farmhouse tastes different from the one next door, because the microbes come from the building, the animals and the hands of the people. That is charming for a food lover and a nightmare for a factory. So industrial producers use starter cultures, which are carefully selected strains grown in a laboratory and added in measured amounts, so that every batch comes out the same. Almost all commercial yoghurt, cheese and beer is made this way. The more interesting development is that fermentation is now being used to make foods that never existed before. Several companies grow fungi in large tanks and harvest them as protein, which is then shaped and flavoured as an alternative to meat. The process needs a fraction of the land and water that cattle need, and the products are already on sale in many countries. Whether people will eat them in large quantities is a question for the second half of this lecture, when we turn to consumer attitudes." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "Fermentation in food",
          lines: [
            "What it is",
            "• microbes convert the sugars in food into alcohol, gases or [[31]]",
            "• lactic acid lowers the pH, so harmful bacteria are unable to [[32]]",
            "History",
            "• main original purpose: [[33]] food before refrigeration existed",
            "• earliest evidence: chemical traces in [[34]] about 9,000 years old",
            "• bread, cheese and beer were all discovered by [[35]]",
            "Health claims",
            "• live bacteria in fermented food may benefit the [[36]]",
            "• but most trials are small and test only one [[37]]",
            "• many commercial products are [[38]] after fermentation, which kills the bacteria",
            "Industry",
            "• factories use [[39]] cultures so that every batch is identical",
            "• new use: growing fungi to produce [[40]] as an alternative to meat"
          ],
          questions: [
            { n: 31, answer: ["acids", "acid"] },
            { n: 32, answer: ["grow"] },
            { n: 33, answer: ["preserving", "preserve"] },
            { n: 34, answer: ["pottery", "jars"] },
            { n: 35, answer: ["accident"] },
            { n: 36, answer: ["gut"] },
            { n: 37, answer: ["strain"] },
            { n: 38, answer: ["heated"] },
            { n: 39, answer: ["starter"] },
            { n: 40, answer: ["protein"] }
          ]
        }
      ]
    }
  ]
});
