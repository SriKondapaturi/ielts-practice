// Listening Test 13 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L13", difficulty: "harder",
  title: "Listening Test 13",
  parts: [
    {
      number: 1,
      intro: "You will hear a woman phoning a photography centre to book a place on a weekend course.",
      speakers: { M: { name: "Administrator", gender: "male" }, W: { name: "Fiona", gender: "female" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "M", t: "Good morning, Lakeside Photography Centre, Daniel speaking." },
        { s: "W", t: "Oh, hello. I'm ringing about your courses. I've been looking at the website and I'd like to book a place on one of the weekend ones, if there's still space. Not the evening classes, I can't get to those, it has to be a weekend." },
        { s: "M", t: "The weekend courses are very popular, but let's see what we can do. I'll need to take a few details first. Can I start with your name?" },
        { s: "W", t: "Yes, it's Fiona Garside." },
        { s: "M", t: "Garside. Is that G-A-R-S-I-D-E?" },
        { s: "W", t: "That's it, exactly." },
        { s: "M", t: "And an email address, so I can send you the confirmation and the joining instructions?" },
        { s: "W", t: "It's fiona, that's just my first name, at kestrel dot net. Kestrel is K-E-S-T-R-E-L." },
        { s: "M", t: "Fiona at kestrel dot net. Lovely. Now, which level are you? We run the weekend courses at three levels, beginners, intermediate and advanced." },
        { s: "W", t: "I was going to say beginners. I've only had my camera about a year." },
        { s: "M", t: "Have you done any kind of course before?" },
        { s: "W", t: "Well, I did your six-week basics course last autumn, the one on Tuesday evenings." },
        { s: "M", t: "Ah, then you shouldn't do beginners, you'd be repeating things you already know. Anyone who's done the basics course goes straight into intermediate, that's what it's designed for. I'll put you down for that." },
        { s: "W", t: "Intermediate. Fine, if you think so. When's the next one?" },
        { s: "M", t: "Let me look. The next intermediate weekend is the 7th of March. Oh, no, hang on, I'm reading the wrong column, that one's full already. The one after it is the 14th of March, and there are still four places on that." },
        { s: "W", t: "The 14th of March. Yes, I think I'm free that weekend. How much is it?" },
        { s: "M", t: "The standard price for a two-day course is 210 pounds. Are you by any chance a member of the camera club? They get a reduced rate." },
        { s: "W", t: "I am, actually. I joined in January." },
        { s: "M", t: "Then it's 185 pounds for you. I'll need your membership number at some point, but you can give me that when you pay." },
        { s: "W", t: "185. That's a nice surprise." },
        { cue: "continue", range: [6, 10] },
        { s: "W", t: "Does that include anything, or is it just the tuition?" },
        { s: "M", t: "It doesn't include accommodation, I'm afraid, people sometimes assume it does. But lunch is provided on both days, in the café here, and there's tea and coffee all day." },
        { s: "W", t: "Lunch, that's good to know. And what do I need to bring? I've got a reasonable camera, but not much else." },
        { s: "M", t: "The camera is the main thing, obviously, with a charged battery and a memory card. You won't need a flash, we don't use them at intermediate level. The one piece of equipment we do ask everyone to bring is a tripod, because the Sunday morning is all about long exposures by the lake, and you can't do that hand-held." },
        { s: "W", t: "A tripod. I haven't got one, but I can borrow my brother's." },
        { s: "M", t: "That'll be fine. Now, where to meet. Don't come to the main building, because on Saturday morning we start outdoors. The group meets in the car park on Mill Road, that's M-I-L-L, which is at the north end of the lake. There's a sign for it from the main road." },
        { s: "W", t: "The car park on Mill Road. And what time?" },
        { s: "M", t: "We start at half past nine. Sorry, no, that's the summer timetable, I'm looking at the wrong sheet again. In March we start a bit earlier because of the light. It's quarter past nine, so 9.15." },
        { s: "W", t: "9.15 on the Saturday. Okay. And if something goes wrong on the day, is there a number I can call? The office won't be open that early, will it?" },
        { s: "M", t: "No, it won't. The best thing is to ring the tutor directly. His name is Ross and his mobile is 0-1-6-3-2, 4-4-9, 7-7-0." },
        { s: "W", t: "0-1-6-3-2, 4-4-9, 7-7-0. Got it. Thank you, Daniel, you've been very helpful." },
        { s: "M", t: "You're welcome. I'll email the confirmation this afternoon, and we'll see you on the 14th." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Lakeside Photography Centre – Course booking",
          lines: [
            "Example   Type of course:   weekend",
            "Customer",
            "• Name: Fiona [[1]]",
            "• Email: fiona@[[2]].net",
            "Course",
            "• Level: [[3]]",
            "• Date: [[4]]",
            "• Cost: £[[5]]",
            "• Included: [[6]] on both days",
            "• Must bring: camera and a [[7]]",
            "Saturday",
            "• Meeting point: car park on [[8]] Road",
            "• Start time: [[9]]",
            "• Tutor's mobile: 01632 [[10]]"
          ],
          questions: [
            { n: 1, answer: ["garside"] },
            { n: 2, answer: ["kestrel"] },
            { n: 3, answer: ["intermediate"] },
            { n: 4, answer: ["14 March", "14th March", "14th of March", "March 14", "March 14th"] },
            { n: 5, answer: ["185"] },
            { n: 6, answer: ["lunch"] },
            { n: 7, answer: ["tripod"] },
            { n: 8, answer: ["mill"] },
            { n: 9, answer: ["9.15", "9:15", "9.15 am", "9.15am"] },
            { n: 10, answer: ["449770"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a museum events officer talking to a group of volunteers about a late-night opening event.",
      speakers: { R: { name: "Events officer", gender: "female" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "R", t: "Thanks for coming in this evening, everyone. I'm Rosalind, I'm the events officer here at the Harcourt Museum, and I'm going to run through the arrangements for the late-night opening on Friday the 21st, so that when visitors ask you questions, you'll know the answers. There's a plan of the ground floor on the sheet I've handed out, and I'll come to that in a minute." },
        { s: "R", t: "First, why we're doing it. Quite a few people have assumed the event is to celebrate the museum's anniversary, and I can see why, because there's been a lot about it in the local paper. But the anniversary isn't until next year, and we'll be doing something much bigger for that. The reason for Friday is that it's the evening the new gallery of ancient Egypt opens to the public for the first time, after two years of work, and the director wanted it to open with a party rather than a ribbon. The travelling exhibition of photographs upstairs will still be on, by the way, it doesn't close until the end of the month, but that isn't what the evening is about." },
        { s: "R", t: "Next, tickets, because this is the question you'll be asked most. In previous years people simply turned up on the night and walked in. This year, because the fire officer has set a limit on numbers, everyone has to book a place in advance, through the website or at the front desk. It is still completely free, there's no charge at all, but without a booking we can't let people in, and I'd ask you to be firm but friendly about that at the door." },
        { s: "R", t: "What else is different from last year? Last year we closed at ten o'clock, and the feedback was that people were just getting into it when we turned the lights on. So this time the building stays open until midnight. We did think about putting activities out in the courtyard again, but you'll remember the rain last year, when the whole outdoor programme had to be cancelled, so everything this year is indoors. And children are welcome, as they always have been, as long as they're with an adult." },
        { s: "R", t: "One practical thing to mention to anyone who asks about getting here. Our own car park will be closed on the night, because that's where the food vans are going to be, and the streets around the museum fill up very quickly on a Friday. The council has agreed to run the number 12 bus until half past midnight, so the message is please leave the car at home and come on the bus. People who arrive early will have the same problem as everyone else, so there's no advantage in that." },
        { cue: "continue", range: [15, 20] },
        { s: "R", t: "Now, have a look at the plan. You're looking at the ground floor. The main entrance is at the bottom of the plan, in the middle, and the big space in the centre is the central hall, under the glass roof. The shop is the room just to the right of the entrance as you come in, the café is in the top left corner, and the main staircase up to the first floor is in the top right corner. Those are all marked. The letters are the rooms we're using for the evening." },
        { s: "R", t: "The jazz band, which is the thing most people come for, won't be tucked away in a side room this year. They'll be playing in the central hall itself, right in the middle under the glass roof, so that you can hear them wherever you are on the ground floor." },
        { s: "R", t: "The craft workshop, where people can try making Egyptian-style jewellery, is in the room straight ahead of you as you come through the entrance, on the far side of the central hall. It sits between the café and the staircase, along the top of the plan." },
        { s: "R", t: "The curator's talk about the new gallery is at eight o'clock and again at ten. That's in the lecture room, which is the room immediately on your left as you come in through the main entrance, in the bottom left corner." },
        { s: "R", t: "The torchlight tours of the Egyptian gallery leave every half hour. People should gather in the small room beside the café, on the left-hand side of the building, just below the café on the plan. Not in the café itself, please, because the staff there will be busy." },
        { s: "R", t: "The cloakroom is somewhere people always struggle to find. It's on the right as you come in. Go past the shop, and it's the room beyond it, in the bottom right corner of the plan." },
        { s: "R", t: "And finally the children's trail. The trail starts in one of the galleries on the right-hand side of the central hall. There are two rooms along that side. It's not the larger one directly beside the hall, which will have the drinks table in it, but the one beyond it, next to the staircase, at the top right. Right, any questions before we go and look at the rooms themselves?" }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "The late-night opening is being held to mark", options: ["the anniversary of the museum.", "the opening of a new gallery.", "the last days of a touring exhibition."], answer: "B" },
            { n: 12, text: "What does the events officer say about tickets?", options: ["They are free but must be booked.", "They can be bought on the night.", "They are limited to local residents."], answer: "A" },
            { n: 13, text: "What is different about this year's event?", options: ["Children are allowed to attend.", "Some activities take place outside.", "The museum stays open later."], answer: "C" },
            { n: 14, text: "Visitors are advised to", options: ["arrive before the event begins.", "travel to the museum by bus.", "park in the museum car park."], answer: "B" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Harcourt Museum – ground floor",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f6f3ea' stroke='#555' stroke-width='2'/>" +
            "<rect x='30' y='30' width='130' height='80' fill='#fbe9d0' stroke='#555'/><text x='70' y='75'>CAFÉ</text>" +
            "<rect x='460' y='30' width='130' height='80' fill='#e3e3e3' stroke='#555'/><text x='490' y='70'>STAIRS</text>" +
            "<path d='M470 45 h20 M470 55 h20 M470 65 h20 M470 75 h20 M470 85 h20 M470 95 h20' stroke='#777'/>" +
            "<rect x='170' y='30' width='280' height='80' fill='#fff' stroke='#555'/><text x='300' y='75' font-weight='bold'>C</text>" +
            "<rect x='30' y='120' width='130' height='70' fill='#fff' stroke='#555'/><text x='90' y='160' font-weight='bold'>G</text>" +
            "<rect x='30' y='200' width='130' height='110' fill='#fff' stroke='#555'/><text x='90' y='260' font-weight='bold'>B</text>" +
            "<rect x='170' y='120' width='280' height='190' fill='#eef3f7' stroke='#555'/><text x='245' y='150' font-size='13' fill='#3b5a73'>CENTRAL HALL</text>" +
            "<circle cx='310' cy='225' r='40' fill='#fff' stroke='#555' stroke-dasharray='4 3'/><text x='304' y='231' font-weight='bold'>F</text>" +
            "<rect x='460' y='120' width='130' height='70' fill='#fff' stroke='#555'/><text x='520' y='160' font-weight='bold'>H</text>" +
            "<rect x='460' y='200' width='130' height='110' fill='#fff' stroke='#555'/><text x='520' y='260' font-weight='bold'>D</text>" +
            "<rect x='30' y='320' width='200' height='70' fill='#fff' stroke='#555'/><text x='125' y='360' font-weight='bold'>A</text>" +
            "<rect x='240' y='320' width='140' height='70' fill='#fff' stroke='#555'/><text x='270' y='346' font-size='12'>MAIN</text><text x='262' y='362' font-size='12'>ENTRANCE</text>" +
            "<path d='M310 400 L310 388' stroke='#555' stroke-width='3'/><path d='M302 395 L310 386 L318 395' stroke='#555' stroke-width='2' fill='none'/>" +
            "<rect x='390' y='320' width='90' height='70' fill='#fbe9d0' stroke='#555'/><text x='415' y='360'>SHOP</text>" +
            "<rect x='490' y='320' width='100' height='70' fill='#fff' stroke='#555'/><text x='535' y='360' font-weight='bold'>E</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Jazz band", answer: "F" },
            { n: 16, text: "Craft workshop", answer: "C" },
            { n: 17, text: "Curator's talk", answer: "A" },
            { n: 18, text: "Meeting point for torchlight tours", answer: "G" },
            { n: 19, text: "Cloakroom", answer: "E" },
            { n: 20, text: "Start of children's trail", answer: "H" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two business students, Nadia and Oliver, discussing their presentation on fair-trade coffee with their tutor.",
      speakers: { T: { name: "Tutor", gender: "female" }, N: { name: "Nadia", gender: "female" }, O: { name: "Oliver", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "Come in, both of you. So, the presentation on fair-trade coffee. I've been through the slides you sent me. Before we get into them, tell me how you arrived at this topic. Was it the documentary? Half the year group seems to have watched it." },
        { s: "N", t: "Everyone assumes that, but neither of us had seen it when we chose. It was Oliver's idea, really." },
        { s: "O", t: "I worked in a coffee shop over the summer, and customers kept asking me what the fair-trade sticker on the menu actually meant, and I had no idea. I thought, if I can't explain it after two months of pouring the stuff, that's probably worth looking into." },
        { s: "T", t: "A good reason. And once you started reading, what struck you most?" },
        { s: "N", t: "For me it was the money. I knew there were several different labels and schemes, that didn't surprise me. What I hadn't understood was how small a share of the extra price in the shop actually gets back to the farmer. In some of the studies it was a few pence in the pound. That was a genuine shock." },
        { s: "O", t: "Same for me. I'd assumed the premium went more or less straight to the grower." },
        { s: "T", t: "Right, and that comes across well in the middle section. Now, my overall reaction to the slides. The length is fine, you're well within the twenty minutes. The data is solid, you've clearly read widely, and I wouldn't cut any of the figures. What I kept waiting for, and never got, was your own position. After twenty minutes, what do you actually want the audience to think? Is fair trade working or isn't it? At the moment you present both sides and then stop." },
        { s: "N", t: "That's fair. We argued about it and ended up not committing to anything." },
        { s: "T", t: "Then commit, even if it's a qualified conclusion. Now, the case study of the cooperative in Peru. Oliver, you had a note saying you weren't sure about it." },
        { s: "O", t: "I was going to suggest we drop it, honestly. It takes four minutes and I wasn't sure it added much." },
        { s: "N", t: "I disagree. It's the most concrete thing we've got, it's the only part with real people in it. My feeling is that it's in the wrong place. Instead of being buried in the middle, it should be the first thing the audience hears. Start with the story, then explain the system." },
        { s: "T", t: "I'd agree with Nadia. Open with it. Don't shorten it either, four minutes is about right for a story." },
        { s: "O", t: "All right, I'm persuaded. We move it to the beginning." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "You've got a section on criticisms of certification. You can't cover everything, so which ones are you including?" },
        { s: "O", t: "The one we're both sure about is the cost of getting certified. For a small farm the fees and the paperwork can be more than the premium is worth, so the scheme can end up excluding the very people it's meant to help." },
        { s: "N", t: "Definitely that one. And I want to include the research on long-term effects, the studies that followed villages for ten or fifteen years and found poverty levels barely changed whether the farms were certified or not." },
        { s: "O", t: "Yes, we agreed on that too. I did also want to say something about inspections being inconsistent between countries." },
        { s: "N", t: "But we couldn't find anything solid on that, it was all anecdotes on blogs. I don't think we should include it." },
        { s: "O", t: "Fine, we'll leave it out. And the point about the premium staying with the cooperative rather than reaching the workers on the farms?" },
        { s: "T", t: "That one you've already made in your middle section, so don't repeat it. And the confusion caused by all the different labels is really a point about marketing, not about certification itself, so I'd keep that out of this section." },
        { s: "N", t: "So two criticisms. Cost, and the lack of long-term impact." },
        { s: "T", t: "Good. Now let's go quickly through the structure, section by section, and decide what each one needs. The introduction?" },
        { s: "O", t: "At the moment it's just me talking over a title slide. We thought a map of the main coffee-growing regions would help, so people can see where the farms we're talking about actually are." },
        { s: "T", t: "Yes, do that. It needs something to look at. The history section?" },
        { s: "N", t: "We've got five slides on how the movement started in the 1980s. I think that's too many. We could do it in one slide and a minute." },
        { s: "T", t: "I'd go further and say ninety seconds at the most. Cut it right down. The impact on farmers?" },
        { s: "O", t: "The problem there is that our main study is from 2014. There's a newer survey that came out last year, so we need to replace the numbers with the recent ones." },
        { s: "T", t: "Essential, yes. Nobody will trust ten-year-old figures. And the conclusion?" },
        { s: "N", t: "We've got an interview that a journalist did with a grower in Peru, where she describes what the premium paid for in her village. We'd like to end with her words rather than ours." },
        { s: "T", t: "That's a strong way to finish, as long as it leads into the position you're now going to take. Good. Send me the revised slides by Monday." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "The students chose fair-trade coffee as their topic because of", options: ["a documentary they had both watched.", "questions Oliver was asked at work.", "a suggestion made by their tutor."], answer: "B" },
            { n: 22, text: "What surprised the students most during their research?", options: ["how many certification schemes exist", "how little of the premium reaches growers", "how recently the fair-trade movement began"], answer: "B" },
            { n: 23, text: "What does the tutor think is the main weakness of the presentation?", options: ["It does not reach a clear conclusion.", "It contains too many statistics.", "It is likely to run over time."], answer: "A" },
            { n: 24, text: "What do the students decide to do about the case study?", options: ["remove it from the presentation", "make it considerably shorter", "use it to open the presentation"], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO criticisms of certification do the students agree to include?",
          options: [
            "the expense of becoming certified",
            "inconsistent inspection standards",
            "money failing to reach farm workers",
            "consumers being confused by labels",
            "little long-term effect on poverty"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["A", "E"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What do the speakers decide about each section of the presentation?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Decisions",
          options: [
            { letter: "A", text: "It needs more up-to-date figures." },
            { letter: "B", text: "It should be made much shorter." },
            { letter: "C", text: "It needs a visual element." },
            { letter: "D", text: "It should end with someone else's words." },
            { letter: "E", text: "It should be presented by one student only." },
            { letter: "F", text: "It needs a clearer link to the title." }
          ],
          questions: [
            { n: 27, text: "Introduction", answer: "C" },
            { n: 28, text: "History of fair trade", answer: "B" },
            { n: 29, text: "Impact on farmers", answer: "A" },
            { n: 30, text: "Conclusion", answer: "D" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about the history of the lift, or elevator, and its effect on cities.",
      speakers: { L: { name: "Lecturer", gender: "male" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. Today I want to talk about a machine that most of us use every day without a second thought, and which has done more to shape the modern city than almost any other: the lift, or, as Americans call it, the elevator. My argument is that without it, the city as we know it, with its towers and its crowded centres, simply could not exist." },
        { s: "L", t: "Machines for raising loads are ancient. Hoists worked by human or animal muscle were used in Roman building sites, and by the first half of the nineteenth century, factories and warehouses in Britain and America had platforms driven by steam engines that could lift heavy weights between floors. But these early machines were used almost entirely for goods. People avoided them, and with good reason. The platform hung from a rope, ropes wore out, and when a rope broke the platform fell. Nobody was willing to trust their life to one." },
        { s: "L", t: "The change came in 1854, at an exhibition in New York, where an engineer called Elisha Otis gave one of the most famous demonstrations in the history of technology. He stood on a raised platform in front of a crowd and ordered his assistant to cut the rope with an axe. The platform dropped a few centimetres and stopped. What Otis had invented was not the lift itself, which already existed, but a safety brake, a spring mechanism that gripped the guide rails the moment the rope went slack. From that day the fear of falling began to disappear, and within a few years the first passenger lifts were being installed in hotels and department stores in New York." },
        { s: "L", t: "Those first passenger lifts were not electric. Some were driven by steam, but the most common type was hydraulic, raised by water pressure acting on a piston beneath the car. They were smooth and quiet, but they were slow, and because the piston had to be as long as the height of the building, they could not go very high. The practical limit was around ten storeys. Electric lifts, which arrived in the 1880s, removed that limit, and by the turn of the century they had become standard." },
        { s: "L", t: "Now consider what this did to buildings. Before the lift, the height of a building was fixed not by engineering but by human legs. People would not climb more than about five flights of stairs, so five or six storeys was the maximum for anything that people had to live or work in. The lift, combined with the steel frame, which arrived at almost the same moment, removed the ceiling, and the skyscraper followed within a generation." },
        { s: "L", t: "It also turned the building upside down, socially speaking. In a nineteenth-century apartment building the best rooms were on the first floor, just one flight up, and the rooms under the roof, at the top of all those stairs, were the cheapest, which is why they were occupied by servants, students and the poor. Once the lift arrived, the logic reversed. The top floor was now the easiest to reach in terms of effort, and it had the light, the quiet and the view, so it became the most expensive address in the building, and acquired a name of its own: the penthouse. A single machine inverted the whole value of urban space." },
        { s: "L", t: "There is a social history inside the lift too. For the first eighty years or so, lifts were driven by an attendant, who worked the controls and announced the floors. It was a huge occupation. In the 1950s automatic lifts, worked by push buttons, began to replace them, and manufacturers discovered that people were nervous about riding alone in a sealed box operated by nobody. Various things were tried. Recorded voices were suggested and quickly abandoned. What actually worked, and what you will still find in most lifts today, was mirrors. A mirror makes the space feel larger and gives passengers something to look at, and the complaints about anxiety largely stopped." },
        { s: "L", t: "The lift is not without problems, and the biggest is space. As a building grows taller it needs more lifts to serve it, and in a very tall tower the shafts can take up as much as a quarter of the floor area on the lower levels, which is space that earns no rent. Engineers have answered with double-deck cars, which serve two floors at once, and with sky lobbies, where passengers change from express lifts to local ones. The second problem is the rope itself. A steel rope long enough to serve a building of more than about five hundred metres is so heavy that it can barely lift its own weight. The answer now coming into use is a rope made of carbon fibre, which weighs a fraction as much and makes buildings of a kilometre or more realistic." },
        { s: "L", t: "And the most radical development does away with the rope altogether. Lifts driven by magnets, on the same principle as some high-speed trains, do not need to hang from anything, which means they can travel sideways as well as up and down, and several cars can share one shaft. If that technology spreads, the lift will stop being a vertical corridor and become something more like a railway running through the building, and the shape of the city may change again. In the second half of this lecture I want to look at what that might mean for how tall, and how dense, our cities can become." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "The lift and the city",
          lines: [
            "Early history",
            "• 19th-century steam-powered platforms carried [[31]], not people",
            "• 1854: Otis demonstrated a safety [[32]] in New York",
            "• first passenger lifts were usually powered by [[33]] pressure – limited to about ten storeys",
            "• electric lifts from the 1880s",
            "Effect on buildings",
            "• previously, height limited because people refused to walk up more than five flights of [[34]]",
            "• before lifts, the top floor was cheap and occupied by [[35]], students and the poor",
            "• after lifts, the top floor became the most expensive – the [[36]]",
            "Inside the lift",
            "• 1950s: automatic lifts replaced attendants",
            "• passengers' nervousness reduced by installing [[37]]",
            "Current problems and solutions",
            "• shafts may occupy a [[38]] of lower floor area in very tall towers",
            "• ropes made of [[39]] fibre allow much taller buildings",
            "• magnetic lifts can move [[40]] as well as vertically"
          ],
          questions: [
            { n: 31, answer: ["goods"] },
            { n: 32, answer: ["brake"] },
            { n: 33, answer: ["water"] },
            { n: 34, answer: ["stairs"] },
            { n: 35, answer: ["servants"] },
            { n: 36, answer: ["penthouse"] },
            { n: 37, answer: ["mirrors", "mirror"] },
            { n: 38, answer: ["quarter"] },
            { n: 39, answer: ["carbon"] },
            { n: 40, answer: ["sideways", "horizontally"] }
          ]
        }
      ]
    }
  ]
});
