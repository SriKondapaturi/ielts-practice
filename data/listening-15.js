// Listening Test 15 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L15", difficulty: "harder",
  title: "Listening Test 15",
  parts: [
    {
      number: 1,
      intro: "You will hear a woman talking to a bookseller about joining a book club run by the bookshop.",
      speakers: { M: { name: "Bookseller", gender: "male" }, W: { name: "Nadia", gender: "female" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "M", t: "Good afternoon. Can I help you with anything?" },
        { s: "W", t: "Yes, I hope so. I saw a poster in the window about a book club. Is it something anyone can join?" },
        { s: "M", t: "It is, yes. It's called the Harbourside Readers, and we've been running it from the shop for about six years now. There's a core of regulars, but new people join all the time. Shall I take your details and talk you through how it works?" },
        { s: "W", t: "Please. My name's Nadia Farrant." },
        { s: "M", t: "Nadia. And Farrant, is that with two R's?" },
        { s: "W", t: "Yes, it's F-A-R-R-A-N-T." },
        { s: "M", t: "F-A-R-R-A-N-T. Thank you. And an address, so we can post you the reading list if we need to?" },
        { s: "W", t: "It's 14 Maple Road. M-A-P-L-E." },
        { s: "M", t: "Maple Road, number 14. That's just round the corner from my sister's place. And a phone number?" },
        { s: "W", t: "The best one is my mobile, which is 0-7-7-2-2, 5-1-8, 0-9-3." },
        { s: "M", t: "0-7-7-2-2, 5-1-8, 0-9-3. Lovely. We mostly send reminders by text the day before, so that's the number we'll use." },
        { s: "W", t: "That's fine. So when does the club meet?" },
        { s: "M", t: "It's once a month, in the evening. For years it was always a Tuesday, and the poster in the window still says Tuesday, I'm afraid, because nobody has got round to changing it. But since January we've moved it to a Wednesday, because Tuesday clashed with the choir that two of our members sing in." },
        { s: "W", t: "Wednesday. That actually suits me better. And what time?" },
        { s: "M", t: "We used to start at seven, but people were drifting in late from work and we were never finishing before nine, so now we start at quarter to seven and aim to be done by half past eight. The shop closes at six, so there's time for me to set the chairs out." },
        { s: "W", t: "Quarter to seven. Okay." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "Is there a charge for joining?" },
        { s: "M", t: "There is a membership fee, yes. It was 25 pounds a year for a long time, and if you're a student it's still 20. For everyone else it went up in September to 30 pounds. That covers the room, the tea and biscuits, and the author events we put on twice a year." },
        { s: "W", t: "So 30 for me, then. I'm not a student any more, sadly." },
        { s: "M", t: "30 it is. The fee does bring something back, though. Members get a discount on any book they buy in the shop, not just the club choices. It used to be 15 per cent, but we had to bring it down to 10 last year. Still, if you're buying a book a month it more or less pays for itself." },
        { s: "W", t: "10 per cent on everything. That's good. When is the next meeting?" },
        { s: "M", t: "Let me check the diary. I was going to say the 11th of March, which would be the normal Wednesday, but we're closed that week for stocktaking, so it's actually been pushed back to the 18th. The 18th of March, quarter to seven." },
        { s: "W", t: "The 18th. And what are you reading?" },
        { s: "M", t: "The book for March is a novel called The Glass Orchard. Glass as in the window, Orchard as in apple trees. It came out last autumn and it's set in this part of the coast, which is why we chose it. We've got copies by the till, with the member discount of course." },
        { s: "W", t: "The Glass Orchard. I've heard of it. I'll take one before I go." },
        { s: "M", t: "One other thing, and people always ask. You don't need to bring food, we provide biscuits, and we have the tea and the coffee. What we don't have is enough mugs, since the dishwasher broke, so we ask everyone to bring a mug of their own. Most people leave theirs here on the shelf behind the counter." },
        { s: "W", t: "A mug. I can manage that. Thanks very much, you've been really helpful." },
        { s: "M", t: "Not at all. I'll put you on the list, and we'll see you on the 18th." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Harbourside Readers – new member",
          lines: [
            "Example   Name of club:   Harbourside Readers",
            "Member's details",
            "• Name: Nadia [[1]]",
            "• Address: 14 [[2]] Road",
            "• Mobile: 07722 [[3]]",
            "Meetings",
            "• Day: [[4]]",
            "• Start time: [[5]]",
            "• Membership fee: £[[6]] a year",
            "• Members get a [[7]] % discount on books",
            "• Next meeting: [[8]] March",
            "• Book for March: 'The [[9]] Orchard'",
            "• Everyone should bring a [[10]]"
          ],
          questions: [
            { n: 1, answer: ["farrant"] },
            { n: 2, answer: ["maple"] },
            { n: 3, answer: ["518093"] },
            { n: 4, answer: ["wednesday"] },
            { n: 5, answer: ["6.45", "6:45", "6.45 pm", "6.45 p.m.", "18.45", "18:45"] },
            { n: 6, answer: ["30", "thirty"] },
            { n: 7, answer: ["10", "ten"] },
            { n: 8, answer: ["18", "18th", "eighteenth"] },
            { n: 9, answer: ["glass"] },
            { n: 10, answer: ["mug"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a member of the student services team talking to a group of new students about the facilities on the campus.",
      speakers: { S: { name: "Student services adviser", gender: "female" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "S", t: "Good morning, everyone, and welcome to Kingsmead campus. My name's Rosalind and I work in student services, so you'll probably see quite a lot of me over the next few weeks. I've got about twenty minutes, and I want to cover a few practical things first, and then take you round the map that's on the back of your welcome pack, so that you can actually find the places I'm talking about." },
        { s: "S", t: "First, your student card. You can't borrow books, print anything or get into the halls after ten at night without it, so it matters. If you've spoken to students from previous years, they may have told you to go to the library for it. That was true until last year, and some of the signs still point you there, but the system has changed. Your card is now issued by us, in the student services office, and you can collect it any time this week between nine and five. You'll need some photo identification with you, a passport or a driving licence. Your department can't issue cards, so please don't queue there." },
        { s: "S", t: "Second, the library. It's open from eight in the morning until midnight during term, seven days a week, which is longer than most of you will want. People sometimes arrive expecting it to be open round the clock, because a lot of universities advertise that. Here it's only open 24 hours a day in the three weeks before the summer exams and the two weeks before the January ones. For the rest of the year, midnight is the limit, and the security staff do clear the building." },
        { s: "S", t: "Third, and this is the one that causes most arguments, parking. The campus car parks are for staff and for students in their second year and above who have bought a permit. If you're a first-year student you can't park on campus at all, I'm afraid, even in the evenings, unless you have a disability and have registered it with us. There's a park and ride service from the edge of town, and the buses are free with your student card, so that's the way to do it." },
        { s: "S", t: "And fourth, the sports centre. A lot of you will have been told it's free for students. It isn't, quite. Everyone gets the first four weeks of term free, so you can try the gym and the pool and the classes without committing to anything. After that, if you want to carry on, it's 12 pounds a month, which is still a lot less than anywhere in town. Some of the halls include it in the accommodation fee, but only two of them, so check your contract rather than assuming." },
        { cue: "continue", range: [15, 20] },
        { s: "S", t: "Right, the map. Hold it so that the main entrance is at the bottom. That's the gate you came in through this morning, in the middle of the bottom edge. From the entrance a wide path runs straight up through the campus to the big open lawn in the centre, and most of what you need is arranged around that lawn. The library is the long building on the left-hand side of the lawn, and the main hall, where you'll have most of your big lectures, is at the top of the lawn, facing back down towards the entrance. In the top left corner of the map there's the lake, which is pretty but not for swimming in." },
        { s: "S", t: "So, student services, where you'll be collecting your cards. As you come through the main entrance, it's the first building on your right, right beside the gate. There's another building further along in the bottom right corner, but that's the estates office, which deals with repairs and keys, so don't go there for your card." },
        { s: "S", t: "The health centre. You should all register with it this week, even if you feel perfectly well. It's on the lawn, directly opposite the library, so it's the building on the right-hand side of the grass, facing the library across it. Opening hours are on the door." },
        { s: "S", t: "The sports centre is easy to find but a bit further than you'd expect. Walk up to the main hall, go round the side of it, and the sports centre is immediately behind the main hall, right at the top of the map in the middle. The playing fields are beyond it." },
        { s: "S", t: "The campus bookshop. It's on the left of the main path as you walk up from the entrance, between the entrance and the library. It's smaller than it used to be, but it stocks the set texts for every first-year course, and it does second-hand copies as well." },
        { s: "S", t: "The computer centre, which has the only printers that work reliably, is in the top left corner, right next to the lake. It's the building between the library and the lake, and it's open until midnight, the same as the library." },
        { s: "S", t: "Finally, the bus stop for the park and ride. It's outside the campus, on the road that runs along the bottom of the map. If you stand at the main entrance facing out towards the road, it's to your left, so on the map it's in the bottom left corner, on the road just outside the campus boundary. Buses go every ten minutes during the day. Any questions before we walk round?" }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "Where should new students collect their student card?", options: ["from the library", "from the student services office", "from their department"], answer: "B" },
            { n: 12, text: "The library is open 24 hours a day", options: ["throughout the year.", "in the weeks before exams.", "on weekdays only."], answer: "B" },
            { n: 13, text: "What does the speaker say about parking for first-year students?", options: ["They can park on campus in the evenings.", "They can buy a permit at a reduced price.", "They are not normally allowed to park on campus."], answer: "C" },
            { n: 14, text: "What is the position regarding membership of the sports centre?", options: ["It is free for the first four weeks only.", "It is free for all students.", "It is included in the fees for all halls of residence."], answer: "A" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the map below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Kingsmead campus",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 440' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='360' fill='#f6f3ea' stroke='#555'/>" +
            "<rect x='20' y='392' width='580' height='28' fill='#e4e1d8' stroke='none'/><text x='270' y='411' font-size='12' fill='#555'>ROAD</text>" +
            "<rect x='270' y='350' width='80' height='30' fill='#fff' stroke='#555'/><text x='272' y='370' font-size='11'>MAIN ENTRANCE</text>" +
            "<path d='M310 350 L310 240' stroke='#999' stroke-width='10' fill='none'/>" +
            "<ellipse cx='310' cy='190' rx='95' ry='55' fill='#dfe8c8' stroke='#555'/><text x='290' y='195'>LAWN</text>" +
            "<rect x='110' y='150' width='90' height='80' fill='#fff' stroke='#555'/><text x='128' y='195' font-size='12'>LIBRARY</text>" +
            "<rect x='250' y='75' width='120' height='40' fill='#fff' stroke='#555'/><text x='277' y='99' font-size='12'>MAIN HALL</text>" +
            "<ellipse cx='75' cy='75' rx='45' ry='32' fill='#cfe3ee' stroke='#555'/><text x='60' y='79' font-size='12'>LAKE</text>" +
            "<rect x='370' y='320' width='80' height='50' fill='#fff' stroke='#555'/><text x='404' y='350' font-weight='bold'>A</text>" +
            "<rect x='40' y='390' width='70' height='32' fill='#fff' stroke='#555'/><text x='70' y='412' font-weight='bold'>B</text>" +
            "<rect x='420' y='150' width='90' height='80' fill='#fff' stroke='#555'/><text x='459' y='195' font-weight='bold'>C</text>" +
            "<rect x='500' y='40' width='80' height='60' fill='#fff' stroke='#555'/><text x='535' y='75' font-weight='bold'>D</text>" +
            "<rect x='130' y='50' width='70' height='55' fill='#fff' stroke='#555'/><text x='160' y='82' font-weight='bold'>E</text>" +
            "<rect x='190' y='270' width='80' height='50' fill='#fff' stroke='#555'/><text x='225' y='300' font-weight='bold'>F</text>" +
            "<rect x='255' y='28' width='110' height='36' fill='#fff' stroke='#555'/><text x='305' y='52' font-weight='bold'>G</text>" +
            "<rect x='500' y='320' width='80' height='50' fill='#fff' stroke='#555'/><text x='535' y='350' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Student services office", answer: "A" },
            { n: 16, text: "Health centre", answer: "C" },
            { n: 17, text: "Sports centre", answer: "G" },
            { n: 18, text: "Bookshop", answer: "F" },
            { n: 19, text: "Computer centre", answer: "E" },
            { n: 20, text: "Bus stop", answer: "B" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear a business studies student called Dario presenting his plan for a bicycle hire company to his tutor and a fellow student, Imogen.",
      speakers: { T: { name: "Tutor", gender: "female" }, D: { name: "Dario", gender: "male" }, I: { name: "Imogen", gender: "female" } },
      script: [
        { cue: "look", range: [21, 26] },
        { s: "T", t: "Okay, Dario, it's your turn. You've sent us the written plan for the bike hire company, so just take us through the main points and Imogen and I will stop you with questions. Start with where the idea came from." },
        { s: "D", t: "Sure. People assume it was the summer I spent working for a car hire firm, and I did learn a lot there, but that's not where it started. What actually happened was that my cousin came to stay last Easter, and we spent the best part of an hour walking round the town trying to find somewhere to rent a couple of bikes, and there was nothing. Later I found a council report saying the same thing, but by then I'd already had the idea." },
        { s: "I", t: "So it came from your own frustration." },
        { s: "D", t: "Exactly. Then the first big decision was where to put it. I looked at two sites, one on the seafront and one next to the railway station. The seafront is the obvious choice, and the rent there is actually lower, because the units are smaller. But the seafront is dead from October to April. The station has people coming through it every day of the year, commuters and visitors, so that's where I've put it." },
        { s: "T", t: "I agree with that reasoning. Let me say straight away what I liked. Your financial projections are careful, you've been realistic about how long it takes to break even, and the pricing is sensible. What worries me is something else. You've written two pages about the rival hire shop in the next town, and one line about the council's own scheme, the bikes you unlock with an app at the docking stations. That's your real competition, and it's barely mentioned." },
        { s: "D", t: "That's fair. I think I dismissed it too quickly because those bikes are heavy and quite unpleasant to ride." },
        { s: "T", t: "Maybe, but your customers won't know that until they've tried them, and they're cheaper than you." },
        { s: "I", t: "Can I ask about the bikes themselves? You've gone for ordinary bikes. Have you thought about electric ones? It's not really about appealing to older people, though that might happen. It's that the town is built on a hill. Anyone who hires a bike at the station and wants to get to the old town is going to be pushing it halfway." },
        { s: "D", t: "I did look at it. The problem is the purchase price, they're about three times the cost of an ordinary bike. Maybe a few electric ones in the second year, once the ordinary ones are earning." },
        { s: "T", t: "What about running costs? What did you assume would be the biggest one?" },
        { s: "D", t: "When I started, I assumed it would be insurance, because everyone warned me about it. It turned out to be quite reasonable. The thing that actually dominates is theft and damage. Every hire company I spoke to said they lose or write off around 15 per cent of their fleet every year, and when I put that in the spreadsheet it was bigger than the wages." },
        { s: "T", t: "Good, that's the kind of thing you only find out by asking. Now, you did a survey of commuters at the station, which is useful, but I don't think it's enough to build a business on. What I'd really like to see, before you go anywhere near a bank, is a trial. Ten bikes, one summer, see what actually happens. Surveys tell you what people say they'll do." },
        { s: "D", t: "A pilot. Yes, I think I could do that with the money I've already got." },
        { cue: "continue", range: [27, 30] },
        { s: "I", t: "Tell us what the survey did show, though, because I thought some of it was interesting." },
        { s: "D", t: "Well, the first thing was the price. I'd been planning to charge 4 pounds a day, and two thirds of the people I asked said they wouldn't pay more than 2, which was a shock. The second thing was that they kept asking where they would leave the bike at the other end. Secure parking came up again and again, far more than I expected. And the third thing was that most of them said they'd rather pay a fixed amount each month than pay every time, which actually suits me, because the money comes in regularly." },
        { s: "I", t: "Did many of them already have a bike?" },
        { s: "D", t: "Only about a quarter, which surprised me too. And nobody mentioned helmets at all, even though I thought they would." },
        { s: "I", t: "I'd still provide them. But they didn't ask, fair enough." },
        { s: "T", t: "So what are the next steps? You two have been working on this together, so I'd like to hear what you both think." },
        { s: "D", t: "I want to get a booking app built. People expect it now." },
        { s: "I", t: "I think that's too early. An app costs thousands and you don't even know yet whether people will hire the bikes. What I think you should do is go and spend a week at a hire business in another city, one that's been going for a few years, and see how they actually run the day. You'd learn more in a week than from any report." },
        { s: "D", t: "I'd like to do that, actually. I know someone who runs one on the coast. Okay, I'll hold off on the app." },
        { s: "I", t: "And the other thing, and I think you'll agree, is the council. If their scheme is the competition, you need to talk to them, not ignore them. They might even let you use their docking stations." },
        { s: "D", t: "Agreed, that's the first phone call I'll make. The cheaper premises I'm less sure about. The station rent is high, but the location is the whole point, so I'm not going to move on that." },
        { s: "T", t: "Fine. And the competition section of the plan needs rewriting, as I said, but that's my request rather than yours. Let's leave it there. Imogen, you're on next week." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 26],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "Dario first had the idea for the business when", options: ["he was working for a hire company.", "he was unable to find bikes for a visiting relative.", "he read a report produced by the council."], answer: "B" },
            { n: 22, text: "Dario chose the site near the station because", options: ["the rent there is lower than on the seafront.", "it attracts customers throughout the year.", "there is no competition nearby."], answer: "B" },
            { n: 23, text: "What does the tutor think is the main weakness of the plan?", options: ["the financial projections", "the pricing", "the analysis of the competition"], answer: "C" },
            { n: 24, text: "Why does Imogen suggest using electric bikes?", options: ["They would appeal to older customers.", "The town is very hilly.", "They cost less to maintain."], answer: "B" },
            { n: 25, text: "Dario was surprised to find that the largest running cost would be", options: ["insurance.", "staff wages.", "loss of and damage to bikes."], answer: "C" },
            { n: 26, text: "Before approaching a bank, the tutor advises Dario to", options: ["carry out a larger survey.", "run a small-scale trial.", "reduce the size of the fleet."], answer: "B" }
          ]
        },
        {
          type: "mcq-multi",
          range: [27, 28],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO things did Dario's survey of commuters show?",
          options: [
            "Most would pay more than 2 pounds a day.",
            "Many were concerned about where to leave the bikes.",
            "Most would prefer to pay a monthly charge.",
            "Most of them already owned a bike.",
            "Many wanted helmets to be provided."
          ],
          questions: [{ n: 27 }, { n: 28 }],
          answer: ["B", "C"]
        },
        {
          type: "mcq-multi",
          range: [29, 30],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO things do Dario and Imogen agree should be done next?",
          options: [
            "develop a booking app",
            "contact the local council",
            "look for cheaper premises",
            "rewrite the section on competition",
            "visit a similar business elsewhere"
          ],
          questions: [{ n: 29 }, { n: 30 }],
          answer: ["B", "E"]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about how bridges are inspected and maintained.",
      speakers: { L: { name: "Lecturer", gender: "male" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good morning. Last week we looked at how bridges are designed. Today I want to look at what happens afterwards, which is the part of the story that engineers tend to neglect and the public never sees. A bridge is usually designed for a life of 50 or 100 years, but a great many of the bridges carrying traffic today are already past that age, and they are carrying far heavier loads than their designers imagined. Whether they go on standing depends on inspection and maintenance, so that is what this lecture is about: how we find out what state a bridge is in, what goes wrong with bridges, and what it costs to put right." },
        { s: "L", t: "The oldest method, and still the most important, is simply looking. In most countries every bridge on a public road receives a general inspection every two years, and a more detailed one every six. The inspectors are trained to look for three things. Cracks, in concrete or steel. Rust, or more generally corrosion. And the third, which is easy to overlook, is movement. A bridge that has shifted even a few millimetres on its supports, or a joint that has opened wider than it should, is telling you something important, and inspectors carry simple gauges to check it. Getting close enough to look is the difficulty. Scaffolding is far too expensive for a routine inspection, and a vehicle with a hydraulic arm can only reach the parts near the road. For the underside of a tall bridge, the usual answer now is specialist teams working on ropes, who abseil down the piers and along the girders in the same way as climbers." },
        { s: "L", t: "You might expect drones to have replaced the rope teams by now, and they are certainly used more every year. A drone can photograph the whole underside of a bridge in an afternoon and the images can be compared with those from the previous inspection. But there are limits. A camera records what is on the surface, and a surprising amount of damage is hidden by paint. A crack that has been painted over, or steel that is corroding beneath an intact coating, looks perfectly healthy in a photograph, and only a person with a hammer and a magnifying glass will find it. So drones are an addition to inspection, not yet a replacement." },
        { s: "L", t: "The second approach is to fit the bridge with sensors and let it report on itself. The simplest are strain gauges, small devices glued to the steel that measure how much it stretches as traffic passes over. If the steel stretches more under the same load than it did last year, something in the structure has weakened. The second kind are accelerometers, which measure vibration. Every bridge vibrates at its own set of frequencies, like a bell, and if a member cracks or a cable loses tension, those frequencies change, often before any damage is visible. The third kind are acoustic sensors, used mainly on bridges supported by cables. A suspension cable is made up of thousands of individual wires, and when one of them snaps it makes a sharp sound that travels along the cable. Microphones fixed to the cable record each break and tell engineers where it happened. A few breaks are normal. A cluster of them in one place is not." },
        { s: "L", t: "So what actually goes wrong? Let me take the main causes of failure in turn. The first, and by a wide margin the most common cause of bridge collapse worldwide, is not anything to do with the structure above the water at all. It is scour, the process by which a river in flood washes away the gravel and sand around the base of a pier until the pier has nothing left to stand on. It is invisible from above, it happens fastest precisely when nobody can get into the river to look, and it accounts for more failures than every other cause combined. The second, in steel bridges, is fatigue. Steel that is loaded and unloaded millions of times, as it is by passing lorries, eventually develops tiny cracks even when no single load comes anywhere near its strength, and those cracks grow with every cycle. The third is corrosion, and here the chief villain in cold countries is salt. The salt spread on roads in winter to melt ice is carried by meltwater into every joint and crack, and it attacks the steel reinforcement inside concrete as well as exposed steelwork. A bridge in a dry inland climate can last twice as long as an identical one on a coastal road that is salted every winter." },
        { s: "L", t: "That brings me to cost, and to a principle that every highway authority knows and very few manage to follow. The cost of repairing a defect rises steeply the longer it is left. A study of several thousand bridges in one European country found that a repair postponed for five years cost on average four times as much as the same repair carried out when the defect was first recorded, and a repair postponed for ten years often meant replacing the bridge. The irony is that the cheapest measures are the most effective. Simply clearing the drains on a bridge deck, so that water and salt run off instead of collecting in the corners, prevents more corrosion than any amount of later repair. Yet drain clearing is exactly the kind of unglamorous job that is cut first when budgets are tight. In the second half of the lecture we will look at a case where that happened, and at what it eventually cost." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "Inspecting and maintaining bridges",
          lines: [
            "Visual inspection",
            "• inspectors look for cracks, corrosion and signs of [[31]]",
            "• underside of tall bridges is usually reached by teams using [[32]]",
            "• drones are useful but cannot detect damage concealed by [[33]]",
            "Sensors",
            "• strain gauges: measure how far the steel [[34]] under load",
            "• accelerometers: measure [[35]]; changes in frequency indicate damage",
            "• acoustic sensors on cable bridges: record the sound of individual [[36]] breaking",
            "Causes of failure",
            "• [[37]]: material around the base of a pier is removed by floodwater – the most common cause",
            "• [[38]]: cracks in steel caused by repeated loading",
            "• corrosion: made much worse in winter by [[39]] from roads",
            "Costs",
            "• delay makes repairs far more expensive",
            "• cheap measures are most effective, e.g. keeping the [[40]] clear"
          ],
          questions: [
            { n: 31, answer: ["movement"] },
            { n: 32, answer: ["ropes"] },
            { n: 33, answer: ["paint"] },
            { n: 34, answer: ["stretches"] },
            { n: 35, answer: ["vibration", "vibrations"] },
            { n: 36, answer: ["wires"] },
            { n: 37, answer: ["scour"] },
            { n: 38, answer: ["fatigue"] },
            { n: 39, answer: ["salt"] },
            { n: 40, answer: ["drains"] }
          ]
        }
      ]
    }
  ]
});
