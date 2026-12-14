// Listening methods: how to answer each question type. Original content.
window.METHODS = window.METHODS || { reading: [], listening: [] };

/* ---------------------------------------------------------------- notes */
window.METHODS.listening.push({
  type: "notes",
  name: "Form and note completion",
  instruction: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
  inShort: "Tests whether you can catch one exact word, name or number in a conversation or lecture and write it down correctly; the answer is always a word you actually hear, never a paraphrase of it.",
  looksLike: "A form or a set of headed notes with numbered gaps. In Part 1 the gaps are personal details: a surname spelled letter by letter, a phone number, a postcode, a price, a date, a time. In Part 4 the gaps are content words from a lecture (a material, a cause, a place, a process). The gaps come in the order you hear them. The words around each gap are paraphrased in the recording, but the answer itself is said exactly.",
  steps: [
    ["Label every gap during the reading time", "Before the audio starts, read each line and write in your head what kind of answer fits: surname, phone number, date, time, price, noun, adjective. 'Starts: Saturday ___ March' needs a day number; 'Held in the ___' needs a place noun. Now you are listening for one thing, not for everything."],
    ["Underline the anchor words beside each gap", "Mark the printed words that cannot change: in 'Mobile: 07833 ___' the speaker must say 07833 before the answer. In 'Cost (with discount): £___' the word 'discount' tells you to wait for the reduced price. When you hear the anchor, the answer is within five seconds."],
    ["Use the headings as signposts", "The headings (Owner, Puppy, Course details) follow the order of the conversation. When the speaker says 'Now tell me about the puppy' or 'Moving on to processing', move your eyes to the next heading. If you have missed a gap, abandon it; the heading tells you where you are now."],
    ["Hold the first number until the speaker confirms it", "Speakers give a number and then change it: 'It's 2-6-4... sorry, 2-4-6 at the end.' Keep the first version in your head for two seconds and listen for 'no', 'sorry', 'actually', 'I mean', 'hang on'. The second speaker usually repeats the final version; that repeat is your answer."],
    ["Reject the option that is raised and dropped", "In Part 1 two versions are often mentioned: 10 o'clock and half past ten, 95 pounds and 85 pounds, the 2nd and the 9th. One is the old time, the full price or the wrong column. Write only what the other speaker accepts ('10.30 is fine for us')."],
    ["Type as you hear, check in the pause", "Write the answer the moment it is said; never wait for the sentence to end. Use the ten-second gap before the next part to check three things: spelling, the word limit and whether the answer fits the gap grammatically."]
  ],
  traps: [
    ["The first number", "A phone number, date or age is given, then corrected. The first version is printed in the question as a distractor in your head only; the second version is the answer. Never write the first number until you have heard the confirmation."],
    ["The other option", "The speaker mentions a second price, time or class that is rejected or belongs to someone else ('The 2nd is the adult class'). Match the answer to the printed anchor: the puppy course, the discounted price, the morning session."],
    ["Doubled and sound-alike letters", "Names are spelled aloud, and 'double L' means LL. M and N, B and P, S and F sound alike through headphones. Write the letters as you hear them and read the name back once; most surnames look like real names."],
    ["Repeating a printed word", "If the notes say 'Age: ___ weeks', the answer is '14', not '14 weeks'. Writing a word that is already printed breaks the word limit and loses the mark."],
    ["Hearing what the form suggests", "You see 'Day: ___' and hear 'Thursday... no, we are shut Thursdays, make it Friday'. Expectation makes you write the first day. Listen to the end of the exchange before you commit."],
    ["Plural or singular", "'Bring plenty of small treats' gives 'treats'. If you write 'treat' you lose the mark. Listen for the s at the end of a noun and for words like 'several', 'some', 'a'."]
  ],
  grammar: "Write digits, not words (14, not fourteen). Capital letters do not matter. A hyphenated word such as check-up counts as one word; a number such as 10.30 counts as one number. Times are spoken as 'half past ten' or 'ten thirty': write 10.30. Dates are spoken as 'the ninth of March': write 9 or 9th if 'March' is printed. Prices are spoken as 'eighty-five pounds': write 85 when the £ sign is printed. Phone numbers are read in groups; 'oh' means 0 and 'double four' means 44.",
  timing: "Use every second of the reading time to label gaps. Never spend more than three seconds on a gap you missed; the next answer is already being spoken.",
  examples: [
    {
      title: "Worked example 1: a Part 1 form with a spelled name and a corrected number",
      speakers: { M: { name: "Receptionist", gender: "male" }, W: { name: "Caller", gender: "female" } },
      script: [
        ["W", "Hello, I'd like to join the swimming club. My name's Priya Hollins, that's H-O-double L-I-N-S."],
        ["M", "H-O-L-L-I-N-S. Thank you. And a contact number?"],
        ["W", "It's 0-7-7-2-0, 4-5-8, 3-1-9. Oh, actually, no, I've given you my old one. It ends 3-9-1, not 3-1-9."],
        ["M", "0-7-7-2-0, 4-5-8, 3-9-1. Got that. And when were you hoping to start?"],
        ["W", "Next Monday if possible. That's the 5th."],
        ["M", "Ah, the 5th is a bank holiday, so we're shut. Could you do Tuesday the 6th?"],
        ["W", "Tuesday's fine."]
      ],
      task: "Swimming club – new member\nName: Priya 1 ______\nPhone: 07720 2 ______\nFirst session: Tuesday 3 ______ (date)",
      answer: "1 Hollins; 2 458391; 3 6 (or 6th)",
      walkthrough: [
        "Reading time: gap 1 is a surname (expect spelling), gap 2 is six digits after the printed 07720, gap 3 is a day of the month after the printed word Tuesday.",
        "Gap 1: the caller spells 'H-O-double L-I-N-S'. 'Double L' means two Ls. The receptionist reads it back as 'H-O-L-L-I-N-S', which confirms it. Answer: Hollins.",
        "Gap 2: the printed anchor 07720 is spoken first, then '4-5-8, 3-1-9'. Hold it. She says 'actually, no... it ends 3-9-1'. The receptionist repeats '4-5-8, 3-9-1'. The corrected version is the answer: 458391.",
        "Gap 3: she asks for 'Monday... the 5th'. The receptionist rejects it ('bank holiday, so we're shut') and offers 'Tuesday the 6th', which she accepts. The printed word Tuesday tells you the answer is 6, not 5."
      ]
    },
    {
      title: "Worked example 2: price and time with two rejected options",
      speakers: { M: { name: "Hire assistant", gender: "male" }, W: { name: "Customer", gender: "female" } },
      script: [
        ["W", "How much is it to hire a bike for the day?"],
        ["M", "The standard rate is 24 pounds, but if you book online before you come it drops to 18. And a helmet's included, you don't pay extra for that."],
        ["W", "I'll book online then. What time do you open? I'd like to set off early."],
        ["M", "We open at 9 on weekdays. At weekends it's 8.30, because that's when most people want to go out, and you can return the bike any time up to 6."],
        ["W", "I'll be coming on Saturday, so 8.30. And is there somewhere to leave the car?"],
        ["M", "There's a car park on Mill Lane, just behind us. It's free for customers if you show your receipt."]
      ],
      task: "Bike hire\nCost per day (online booking): £4 ______\nWeekend opening time: 5 ______\nCar park is in 6 ______ Lane",
      answer: "4 18; 5 8.30; 6 Mill",
      walkthrough: [
        "Gap 4: two prices are spoken, 24 and 18. The printed anchor is 'online booking', and the speaker says 'if you book online... it drops to 18'. The customer confirms: 'I'll book online then'. Answer 18. The helmet sentence is extra information, not a third price.",
        "Gap 5: two times, 9 and 8.30. The anchor is 'Weekend'. 'At weekends it's 8.30'. The customer repeats '8.30'. The closing time, 6, is a further distractor for anyone writing the last number they hear.",
        "Gap 6: 'a car park on Mill Lane'. The word Lane is printed, so write only Mill. Writing 'Mill Lane' breaks the ONE WORD limit."
      ]
    },
    {
      title: "Worked example 3: Part 4 lecture notes, ONE WORD ONLY",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        ["L", "Let me turn to how the lighthouse was built. The rock was only above the water at low tide, so the builders could work for perhaps two hours a day. Rather than cement, which would have washed away before it set, the engineer fixed each stone to its neighbours with a system of joints copied from carpentry, so the blocks locked together. The granite came by boat from the mainland, and every block was cut and numbered on shore before it was shipped, because there was no room on the rock to shape anything."],
        ["L", "The light itself was originally produced by candles, twenty-four of them, and it was not until the 1810s that oil lamps replaced them."]
      ],
      task: "Building the lighthouse\n• work was possible for only about 31 ______ hours each day\n• stones were joined using methods taken from 32 ______\n• blocks were shaped and numbered on the 33 ______ before shipping\n• the first light came from 34 ______",
      answer: "31 two (or 2); 32 carpentry; 33 shore; 34 candles",
      walkthrough: [
        "Gap 31: 'perhaps two hours a day'. The printed 'hours each day' paraphrases 'hours a day'. 'Low tide' and 'a few hours' are reasons, not the number. Answer: two.",
        "Gap 32: 'a system of joints copied from carpentry'. The notes say 'methods taken from', which paraphrases 'copied from'. The distractor is 'cement', which is rejected ('rather than cement'). Answer: carpentry.",
        "Gap 33: 'cut and numbered on shore'. The notes change 'cut' to 'shaped'. Answer: shore. Do not write 'mainland', which is where the stone came from, not where it was shaped.",
        "Gap 34: 'originally produced by candles'. 'Originally' matches 'the first light'. 'Oil lamps' came later, so they are the distractor. Answer: candles, plural, as spoken."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      {
        speakers: { M: { name: "Clerk", gender: "male" }, W: { name: "Caller", gender: "female" } },
        script: [
          ["M", "Can I take your surname?"],
          ["W", "It's Thackeray. T-H-A-C-K-E-R-A-Y. People often put an I in it, but there isn't one."],
          ["M", "T-H-A-C-K-E-R-A-Y. Thank you. And your first name?"],
          ["W", "Lena, L-E-N-A."],
          ["M", "Lovely. And are you a member already, or is this your first visit?"],
          ["W", "First visit, I'm afraid."]
        ],
        task: "Name: Lena ______",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["thackeray"],
        why: "The surname is spelled T-H-A-C-K-E-R-A-Y and read back unchanged. The remark about an I is a warning, not a correction; the spelling stands.",
        trap: "Spelled name with a comment that sounds like a correction"
      },
      {
        speakers: { M: { name: "Agent", gender: "male" }, W: { name: "Tenant", gender: "female" } },
        script: [
          ["M", "What's the best number to reach you on during the day?"],
          ["W", "Try my mobile. 0-7-9-5-5, double 6-2, 0-1-8. Wait, I've switched the last bit round. It's 0-8-1, not 0-1-8."],
          ["M", "So 0-7-9-5-5, 6-6-2, 0-8-1."],
          ["W", "That's right. And if there's no answer, just leave a message, I'll call back."]
        ],
        task: "Mobile: 07955 ______",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["662081"],
        why: "'Double 6-2' is 662. The ending is corrected from 018 to 081 ('I've switched the last bit round'), and the agent repeats 662 081.",
        trap: "Self-correction of the last digits"
      },
      {
        speakers: { M: { name: "Organiser", gender: "male" }, W: { name: "Caller", gender: "female" } },
        script: [
          ["W", "What does the weekend course cost?"],
          ["M", "It's 140 pounds for the two days, and that covers lunch on both days. Students get it for 110, if you've got a card."],
          ["W", "I'm not a student, unfortunately. Is there a deposit?"],
          ["M", "Yes, 30 pounds when you book, and the rest on the first morning."],
          ["W", "Fine. I'll pay the deposit now."]
        ],
        task: "Course fee: £______ (includes lunch)",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["140"],
        why: "The caller is not a student, so the full price applies: 140. The student price (110) and the deposit (30) are both distractors.",
        trap: "Two prices and a deposit; the printed anchor 'includes lunch' points to the full fee"
      },
      {
        speakers: { W: { name: "Receptionist", gender: "female" }, M: { name: "Patient", gender: "male" } },
        script: [
          ["M", "Could I book an appointment for next week?"],
          ["W", "Let's see. Doctor Okafor has a space on Wednesday the 16th at 4 o'clock."],
          ["M", "Wednesday's tricky, I don't finish work till 5. Is there anything on the Thursday?"],
          ["W", "Thursday the 17th, there's 5.40 in the evening."],
          ["M", "5.40 on Thursday. Perfect, I'll take that."],
          ["W", "I've booked it. Please arrive ten minutes early to fill in a form."]
        ],
        task: "Appointment: Thursday ______ at 5.40 p.m.",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["17", "17th", "seventeenth"],
        why: "Wednesday the 16th is rejected ('Wednesday's tricky'). The accepted slot is Thursday the 17th. The printed word Thursday is the anchor.",
        trap: "The first date offered is not the one booked"
      },
      {
        speakers: { M: { name: "Guide", gender: "male" }, W: { name: "Visitor", gender: "female" } },
        script: [
          ["W", "What should we bring for the walk?"],
          ["M", "Proper boots, not trainers, because the path gets very muddy after the stream. A waterproof, obviously. And bring your own water. We used to hand out bottles but we've stopped, there was far too much plastic left on the hill."],
          ["W", "Boots, waterproof, water. And lunch?"],
          ["M", "Lunch is provided, so no need."]
        ],
        task: "Bring: boots, waterproof and ______",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["water"],
        why: "'Bring your own water.' Bottles used to be provided but no longer are, and lunch is provided, so neither is something to bring.",
        trap: "'We used to' signals a past arrangement that no longer applies"
      },
      {
        speakers: { L: { name: "Lecturer", gender: "male" } },
        script: [
          ["L", "The earliest paper in Europe was not made from wood at all. Until the middle of the nineteenth century almost all of it was made from rags, old linen and cotton clothing collected door to door, which were shredded, soaked and beaten into pulp. Wood pulp only took over when the supply of rags could no longer keep up with the new printing presses."]
        ],
        task: "Before the mid-19th century, European paper was made mainly from ______",
        limit: "ONE WORD ONLY",
        answer: ["rags"],
        why: "'Almost all of it was made from rags.' Linen and cotton are what the rags consisted of; wood is the later material.",
        trap: "The familiar word (wood) is the one the lecturer rejects"
      },
      {
        speakers: { L: { name: "Lecturer", gender: "female" } },
        script: [
          ["L", "Why did the town's population fall so sharply after 1850? People usually blame the railway, which bypassed the town and took trade to the coast, and that certainly hurt. But the real cause was the collapse of the harbour. Silt had been building up for decades, and by 1855 ships could no longer reach the quay, so the fishing fleet simply moved elsewhere."]
        ],
        task: "Main cause of population decline after 1850: the ______ became unusable",
        limit: "ONE WORD ONLY",
        answer: ["harbour", "harbor"],
        why: "'The real cause was the collapse of the harbour... ships could no longer reach the quay.' The railway is acknowledged but ranked second ('that certainly hurt. But the real cause...').",
        trap: "Signpost 'but the real cause' overrides the first explanation"
      }
    ]
  },
  testTip: "Label every gap in the reading time, write as you hear, and when a number is corrected, write the second version. If you miss a gap, leave it and catch the next anchor; guess it in the checking time."
});

/* ---------------------------------------------------------------- table */
window.METHODS.listening.push({
  type: "table",
  name: "Table completion",
  instruction: "Complete the table below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
  inShort: "Tests whether you can follow a conversation that moves through several items (courses, rooms, days, products) and pick out one detail for each; the row headings tell you where you are.",
  looksLike: "A grid with two to four columns and three to six rows. Column headings name the kind of information (Day, Activity, Cost, Equipment needed); row headings name the items (Monday, Tuesday; Beginners, Intermediate). Gaps are scattered through the cells. The speaker goes through the table row by row, left to right, and every printed cell is said in some form, so the table is also a map of the recording.",
  steps: [
    ["Read the column headings first, then the row headings", "In the reading time, say to yourself what each column asks for: 'Cost' means a price, 'Equipment' means a noun, 'Start time' means a clock time. Then read down the first column to learn the order of items. The speaker will follow it."],
    ["Decide the direction the speaker will move", "Most tables are read across one row, then the next. If the gaps are in one column (all costs), the speaker still goes row by row, so the costs arrive separated by other details. Keep your finger on the row being talked about."],
    ["Use the filled cells as anchors", "A printed cell such as 'Tuesday' or 'Pottery' will be spoken before the gap in that row. When you hear the printed word, the gap in that row is next. If a row has no gap, listen for its heading only so you know when the next row starts."],
    ["Predict the form of the answer from the column", "Under 'Day' expect a weekday; under 'Cost' expect a number; under 'Bring' expect one or two nouns. If what you hear does not match the column type, you have the wrong cell."],
    ["Catch the item that is raised and then changed", "Within a row a speaker often gives two values: 'That was in Room 4, but it's moved to the library this term.' The word 'but' or 'now' marks the current value, which is the answer."],
    ["Fill the cell at once, then re-read the row in the pause", "Type the answer as soon as it is confirmed. In the ten-second gap after the part, read each completed row across and check the answer makes sense next to its headings and is within the word limit."]
  ],
  traps: [
    ["Two values in one row", "The old price and the new price, the usual room and this week's room. The answer is the one that applies now; listen for 'but', 'instead', 'this year', 'from next month'."],
    ["Detail from the wrong row", "If you lose your place, you write Tuesday's cost in Wednesday's cell. Fix it by listening for the row heading, which is always spoken, before you write anything."],
    ["Writing a printed heading in the answer", "If the column is headed 'Cost (£)', write 15, not '£15' or '15 pounds'. If a cell says '___ Street', write only the name."],
    ["Three words where two are allowed", "'The old town hall' does not fit 'NO MORE THAN TWO WORDS'. Drop the article: 'town hall'. Articles are rarely needed in a table cell."],
    ["Extra information in the same breath", "'Bring a towel, and you'll want flip-flops because the floor's wet.' The gap may need only one of these. Match the number of items to the gap's position and any printed 'and'."]
  ],
  grammar: "Digits are safest for numbers and count as one number. Capital letters do not matter. Hyphenated words (flip-flops, check-in) count as one word. Write times as 9.15 or 9:15; a time range as 9.15-10.00 if both are needed and the limit allows. If the column heading already contains the unit (minutes, £, km), do not repeat it.",
  timing: "Give the reading time to the headings, not the gaps. Keep up with the rows; a missed cell costs one mark, losing your place costs the rest of the table.",
  examples: [
    {
      title: "Worked example 1: a Part 1 table of classes",
      speakers: { M: { name: "Centre manager", gender: "male" }, W: { name: "Enquirer", gender: "female" } },
      script: [
        ["W", "Can you tell me about the evening classes?"],
        ["M", "Of course. On Mondays there's pottery, that's 7 till 9, and it's 12 pounds a session. You need to bring an apron, we provide the clay."],
        ["W", "And Tuesdays?"],
        ["M", "Tuesday is the photography group. That used to be in the library, but the library's being refurbished, so it's in the art room now. It's 8 pounds."],
        ["W", "Is there anything on Wednesday?"],
        ["M", "Yoga, 6.30 to 7.30. That one's 10 pounds, and bring a mat if you have one, though we do have a few spare."]
      ],
      task: "Day | Class | Place | Cost (£) | Bring\nMonday | pottery | studio | 1 ______ | 2 ______\nTuesday | photography | 3 ______ | 8 | camera\nWednesday | yoga | hall | 10 | 4 ______",
      answer: "1 12; 2 apron; 3 art room; 4 mat",
      walkthrough: [
        "Reading time: gaps 1 and 4 are in the Cost and Bring columns, 2 is Bring, 3 is Place. The rows are Monday, Tuesday, Wednesday, so the speaker will go day by day.",
        "Row 1: 'On Mondays there's pottery' is the row anchor. '12 pounds a session' fills gap 1 (write 12; the £ is printed). 'Bring an apron' fills gap 2. 'We provide the clay' tells you clay is not something to bring.",
        "Row 2: 'Tuesday is the photography group'. Two places: 'used to be in the library, but... it's in the art room now'. 'But' and 'now' mark the current place. Gap 3: art room (two words, within the limit).",
        "Row 3: 'Wednesday... Yoga... bring a mat if you have one'. Gap 4: mat. The clause 'we do have a few spare' does not change the instruction."
      ]
    },
    {
      title: "Worked example 2: a Part 2 table where the gaps are all in one column",
      speakers: { W: { name: "Tour leader", gender: "female" } },
      script: [
        ["W", "Here's the plan for the three days. Day one we drive to the coast. Lunch is a picnic, so collect a packed lunch from reception before we leave, and the afternoon is free for the beach. Day two is the mountain walk. It's about 14 kilometres, we did consider the longer route of 20, but with the forecast we'll keep it short. Lunch is at a farm on the way, they do a very good soup. Day three we're in the old town. There's a guided walk in the morning, and lunch is at the market, where you buy your own, there's a lot of choice."]
      ],
      task: "Day | Activity | Lunch\n1 | coast | 5 ______ (collect from reception)\n2 | mountain walk (6 ______ km) | farm\n3 | old town | 7 ______",
      answer: "5 packed lunch (or picnic); 6 14; 7 market",
      walkthrough: [
        "Reading time: three rows, three days, and the speaker says 'Day one', 'Day two', 'Day three' as row anchors. Gap 5 is a lunch, gap 6 a distance, gap 7 a lunch place.",
        "Row 1: 'Lunch is a picnic, so collect a packed lunch from reception'. The printed '(collect from reception)' sits next to 'packed lunch', so that is the best answer; 'picnic' also fits the cell.",
        "Row 2: two distances, 14 and 20. 'We did consider the longer route of 20, but... we'll keep it short.' The rejected option is 20. Gap 6: 14.",
        "Row 3: 'lunch is at the market'. The remark 'you buy your own' is extra. Gap 7: market."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      {
        speakers: { M: { name: "Receptionist", gender: "male" }, W: { name: "Guest", gender: "female" } },
        script: [
          ["W", "Which room am I in, and where's breakfast?"],
          ["M", "You're in room 12, on the first floor. Breakfast is in the dining room from 7 till 9.30. On Sundays it starts later, at 8, because the kitchen staff come in later."],
          ["W", "And is there parking?"],
          ["M", "Behind the hotel, it's free, but the gate's locked at midnight, so ring the bell if you're late."]
        ],
        task: "Day | Breakfast starts\nMonday to Saturday | 7.00\nSunday | ______",
        limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        answer: ["8", "8.00", "8:00", "8 am", "8am", "8 o'clock", "eight"],
        why: "'On Sundays it starts later, at 8.' The Monday-to-Saturday time (7) is printed; 9.30 is the finishing time, not a start.",
        trap: "Finishing time offered as a distractor for a start time"
      },
      {
        speakers: { W: { name: "Librarian", gender: "female" }, M: { name: "Student", gender: "male" } },
        script: [
          ["M", "How long can I keep the different things?"],
          ["W", "Books are three weeks. DVDs are one week, they're in demand. Magazines you can take for two weeks, except the current issue, which has to stay in the building. And you can renew anything twice online, unless someone else has reserved it."]
        ],
        task: "Item | Loan period\nBooks | 3 weeks\nDVDs | ______\nMagazines | 2 weeks",
        limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        answer: ["1 week", "one week", "a week"],
        why: "'DVDs are one week.' Books and magazines are already printed. 'Renew anything twice' is about renewals, not the loan period.",
        trap: "Several numbers in a row; the row heading DVDs is the anchor"
      },
      {
        speakers: { M: { name: "Coach", gender: "male" }, W: { name: "Parent", gender: "female" } },
        script: [
          ["W", "What do the children need for each session?"],
          ["M", "For the Tuesday swimming session, just a towel and goggles. For Thursday's athletics, trainers, obviously, and a water bottle, because there's no fountain at the track. Saturday is football. They need shin pads; we lend the bibs and the balls, so don't buy those."]
        ],
        task: "Day | Sport | Equipment\nTuesday | swimming | towel, goggles\nThursday | athletics | trainers, ______\nSaturday | football | shin pads",
        limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        answer: ["water bottle", "bottle"],
        why: "'Trainers... and a water bottle.' Two words fit the limit. 'Fountain' explains why, it is not equipment.",
        trap: "Reason given right after the answer"
      },
      {
        speakers: { W: { name: "Adviser", gender: "female" }, M: { name: "Caller", gender: "male" } },
        script: [
          ["M", "Can you compare the two phone plans?"],
          ["W", "The Basic plan is 10 pounds a month with 5 gigabytes of data. The Plus plan was 18 pounds, but the price went up in April, so it's 20 now, and you get 30 gigabytes. Both come with unlimited calls."],
          ["M", "So Plus is 20."],
          ["W", "That's right, 20."]
        ],
        task: "Plan | Monthly cost (£) | Data\nBasic | 10 | 5 GB\nPlus | ______ | 30 GB",
        limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        answer: ["20", "twenty"],
        why: "'The Plus plan was 18 pounds, but the price went up... so it's 20 now.' The caller repeats 20 and the adviser confirms it. The £ sign is printed, so write only the number.",
        trap: "Old price followed by 'but' and the current price"
      },
      {
        speakers: { M: { name: "Guide", gender: "male" } },
        script: [
          ["M", "The three trails start from the visitor centre. The Lake trail is 3 kilometres and flat, about an hour. The Ridge trail is 7 kilometres with a steep climb, allow three hours and take a map, because the signs at the top have mostly blown down. The Forest trail is 5 kilometres; it's well marked, but it's closed in June for the bird nesting season."]
        ],
        task: "Trail | Length (km) | Note\nLake | 3 | flat\nRidge | 7 | take a ______\nForest | 5 | closed in June",
        limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        answer: ["map"],
        why: "'Take a map, because the signs at the top have mostly blown down.' The reason follows the answer; 'signs' is not something to take.",
        trap: "Noun from the reason clause offered as a false answer"
      },
      {
        speakers: { W: { name: "Organiser", gender: "female" }, M: { name: "Volunteer", gender: "male" } },
        script: [
          ["M", "Where does each group meet on the day?"],
          ["W", "The litter pickers meet at the car park at 9. The tree planters, that was going to be at the pond, but the ground there's flooded, so they'll meet by the bridge instead, also at 9. And the path repair team meets at the old barn at 10, they need the extra hour for the tools to arrive."]
        ],
        task: "Group | Meeting point | Time\nLitter pickers | car park | 9.00\nTree planters | ______ | 9.00\nPath repair | old barn | 10.00",
        limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        answer: ["bridge", "the bridge"],
        why: "'That was going to be at the pond, but the ground there's flooded, so they'll meet by the bridge instead.' 'Instead' marks the current arrangement.",
        trap: "Planned location replaced by the actual one"
      }
    ]
  },
  testTip: "Keep your finger on the row being discussed, treat every printed cell as a spoken anchor, and when a row gives two values, write the one introduced by 'but', 'now' or 'instead'."
});

/* ------------------------------------------------------------- sentence */
window.METHODS.listening.push({
  type: "sentence",
  name: "Sentence completion",
  instruction: "Complete the sentences below. Write ONE WORD AND/OR A NUMBER for each answer.",
  inShort: "Tests whether you can recognise a paraphrased sentence in the recording and catch the one word that completes it; the sentence around the gap is reworded, the answer is not.",
  looksLike: "A numbered list of sentences, each with one gap, usually at or near the end. The sentences follow the order of the recording. Each sentence paraphrases what the speaker says ('closes at' for 'shuts its doors at'; 'the fee for' for 'you'll be charged'), and the answer must fit the gap grammatically as well as in meaning.",
  steps: [
    ["Read each sentence and say what part of speech the gap needs", "'The office is on platform ___' needs a number. 'Visitors are not allowed to ___ in the gardens' needs a verb. 'The main problem was the ___' needs a noun. Decide this before the audio starts so you can ignore every word of the wrong type."],
    ["Mark the key words that will be paraphrased", "Underline the content words: 'closes', 'Saturdays', 'fee', 'laptop'. The speaker will say 'shuts', 'at the weekend', 'you'll be charged'. Hearing the paraphrase tells you the answer is one or two seconds away."],
    ["Listen for the paraphrase, not the sentence", "The printed sentence is never spoken as written. When you hear a synonym of your key words, focus completely; the answer word comes in the same breath or the next."],
    ["Take the word that completes the sentence, not the nearest noun", "Speakers surround the answer with other nouns and numbers. Check the candidate against the gap: 'On Saturdays the office closes at ___' takes a time, so '12' is wrong if 12 is the number of staff and 1 pm is the closing time."],
    ["Watch for the correction and the rejected alternative", "'It's on platform 3... no, I'm thinking of the old office, it's platform 2 now.' Keep the first version in your head for two seconds and write the one the speaker ends on."],
    ["Check grammar and the limit in the pause", "In the gap after the part, read each sentence with your answer in it. It must be grammatical (singular after 'a', plural after 'several') and within the limit. Drop articles unless the gap clearly needs one."]
  ],
  traps: [
    ["Nearest noun", "The answer is the word that completes the printed sentence, which may be spoken a few words before or after the paraphrase. Writing the first noun you hear after the key word is the most common error."],
    ["Corrected number", "Platform, price, time or date given and then changed. The final version counts."],
    ["Wrong part of speech", "If you write 'open' where the gap needs 'opening', the sentence is wrong and the mark is lost. Fit the gap exactly as the speaker's form allows."],
    ["Mentioned but denied", "'You might think it's the cost, but what people actually complain about is the noise.' Write the word that follows 'actually', 'in fact', 'the real' or 'what matters is'."],
    ["Spelling you cannot hear", "Words like 'receipt', 'licence', 'accommodation' are common answers. Learn the spellings of the twenty or thirty nouns that recur in Part 1 (see the vocabulary bank) so you never lose a mark to a letter."]
  ],
  grammar: "The finished sentence must read correctly. 'The fee is £___' takes a bare number. 'She will contact the ___ department' takes a noun used as an adjective. Hyphenated words count as one word; a number such as 13.00 counts as one number. Capitals do not matter.",
  timing: "Use the reading time to label every gap by part of speech. If a sentence goes by without an answer, move to the next one immediately; the sentences are in order and the next paraphrase is coming.",
  examples: [
    {
      title: "Worked example 1: a Part 1 call about a lost item",
      speakers: { M: { name: "Lost property clerk", gender: "male" }, W: { name: "Caller", gender: "female" } },
      script: [
        ["W", "I left a bag on the 8.15 train yesterday. Has anything been handed in?"],
        ["M", "Let me look. A grey rucksack, with a laptop inside? Yes, it's here. I'll give you a reference. It's L-P, then 3-0-7."],
        ["W", "LP307. Where do I collect it?"],
        ["M", "We're at the station, but not on the main concourse any more. Go to platform 4, and the office is just beyond the ticket barrier, next to the lift."],
        ["W", "And you're open at weekends?"],
        ["M", "Saturdays we shut at 1, and we're closed all day Sunday. There's a 5-pound charge for storage, by the way."]
      ],
      task: "1 The reference number for the bag is ______.\n2 The lost property office is on platform ______, next to the lift.\n3 On Saturdays the office closes at ______.\n4 Collecting the bag will cost £______.",
      answer: "1 LP307; 2 4; 3 1 (or 1 pm); 4 5",
      walkthrough: [
        "Reading time: 1 is a code (letters and digits), 2 is a platform number, 3 is a time, 4 is a price. Key words: reference, platform, Saturdays, cost.",
        "Sentence 1: 'I'll give you a reference. It's L-P, then 3-0-7.' The caller reads it back as LP307, which confirms it.",
        "Sentence 2: 'not on the main concourse any more. Go to platform 4'. The 8.15 train is a time, not a platform; 'next to the lift' matches the printed anchor and confirms 4.",
        "Sentence 3: 'Saturdays we shut at 1'. 'Shut' is the paraphrase of 'closes'. Sunday's 'closed all day' is not a time, so it cannot fill the gap.",
        "Sentence 4: 'a 5-pound charge for storage'. 'Charge' paraphrases 'cost'. Write 5; the £ sign is printed."
      ]
    },
    {
      title: "Worked example 2: a Part 4 sentence with a denied alternative",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        ["L", "So what limited the growth of the early glass industry? You might assume it was the cost of the raw materials, sand and ash, but those were cheap and found almost everywhere. The real constraint was fuel. A furnace had to burn day and night for weeks, and it consumed enormous quantities of wood, so glassworks were built deep in forests and moved on when the trees around them were used up. Only when coal replaced wood in the seventeenth century could the industry settle in towns."]
      ],
      task: "5 The main factor limiting the early glass industry was the supply of ______.\n6 Glassworks moved to a new site when the local ______ had been used up.",
      answer: "5 fuel; 6 trees (or wood)",
      walkthrough: [
        "Sentence 5: key words 'main factor limiting'. The speaker says 'You might assume it was the cost of the raw materials... but'. That is the denied alternative. 'The real constraint was fuel.' 'Real constraint' paraphrases 'main factor limiting'. Answer: fuel.",
        "Sentence 6: 'moved on when the trees around them were used up'. 'Moved to a new site' paraphrases 'moved on'; 'used up' is spoken exactly. Answer: trees. 'Wood' is the same thing in the speaker's words a sentence earlier and also fits. 'Coal' is the later replacement, not what ran out."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      {
        speakers: { W: { name: "Receptionist", gender: "female" }, M: { name: "Caller", gender: "male" } },
        script: [
          ["M", "What time does the museum close on Fridays?"],
          ["W", "Most days we shut at 5, but on Fridays we stay open late, until 8, because of the evening talks."],
          ["M", "Until 8. And is the last entry the same?"],
          ["W", "No, last entry is always half an hour before closing, so 7.30 on a Friday."]
        ],
        task: "On Fridays the museum closes at ______.",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["8", "8 pm", "8pm", "8 p.m.", "8 o'clock", "eight", "20.00", "20:00"],
        why: "'On Fridays we stay open late, until 8.' 'Until' paraphrases 'closes at'. 5 is the usual time and 7.30 is last entry, not closing.",
        trap: "Three times in one exchange; match the printed 'Fridays' and 'closes'"
      },
      {
        speakers: { M: { name: "Adviser", gender: "male" }, W: { name: "Student", gender: "female" } },
        script: [
          ["W", "Who do I speak to about changing my course?"],
          ["M", "It used to go through the admissions office, but they only deal with new applicants now. For a change of course you need the registry. They're on the second floor of the main building, and the form is on their website too."],
          ["W", "The registry. Thank you."]
        ],
        task: "To change course, students should contact the ______.",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["registry"],
        why: "'For a change of course you need the registry.' Admissions is the former arrangement ('it used to').",
        trap: "'Used to' introduces the old answer"
      },
      {
        speakers: { W: { name: "Organiser", gender: "female" }, M: { name: "Visitor", gender: "male" } },
        script: [
          ["M", "Is the exhibition free?"],
          ["W", "Entry's free, yes. The only thing you pay for is the audio guide, which is 3 pounds, and honestly it's worth it, the labels are quite short."],
          ["M", "I'll take one. Do I need to leave a deposit?"],
          ["W", "No deposit, just show some ID."]
        ],
        task: "Visitors have to pay £______ for an audio guide.",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["3", "three"],
        why: "'The audio guide, which is 3 pounds.' Entry is free and there is no deposit, so no other number competes.",
        trap: "'Free' and 'no deposit' tempt a wrong 'nothing' answer"
      },
      {
        speakers: { M: { name: "Tutor", gender: "male" }, W: { name: "Student", gender: "female" } },
        script: [
          ["M", "What did your interviews tell you?"],
          ["W", "Well, I expected people to complain about the price of the tickets, but hardly anyone did. What they kept coming back to was the parking. Nearly every family said they'd arrived late because they couldn't find a space."],
          ["M", "That's a useful finding."]
        ],
        task: "Most visitors complained about the ______.",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["parking"],
        why: "'What they kept coming back to was the parking.' The expected complaint, the price, is raised and dismissed ('hardly anyone did').",
        trap: "Expectation raised and rejected before the real answer"
      },
      {
        speakers: { W: { name: "Vet's receptionist", gender: "female" }, M: { name: "Owner", gender: "male" } },
        script: [
          ["M", "Where exactly is the surgery? I've only got the postcode."],
          ["W", "We're on Castle Street, number 41. People sometimes go to Castle Road by mistake, that's on the other side of town."],
          ["M", "41 Castle Street. Got it."],
          ["W", "There's parking at the back, behind the chemist's."]
        ],
        task: "The surgery is at 41 Castle ______.",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["street", "st"],
        why: "'We're on Castle Street, number 41.' Castle Road is explicitly the wrong address.",
        trap: "Similar-sounding alternative named as a mistake"
      },
      {
        speakers: { L: { name: "Lecturer", gender: "male" } },
        script: [
          ["L", "The dam was completed in 1931, two years later than planned. The delay had nothing to do with money, which the government had set aside in full. It was caused by the weather: two unusually wet winters flooded the site and washed away the foundations, which had to be rebuilt from scratch."]
        ],
        task: "The completion of the dam was delayed by the ______.",
        limit: "ONE WORD AND/OR A NUMBER",
        answer: ["weather"],
        why: "'It was caused by the weather.' Money is denied as a cause ('nothing to do with money'). 'Winters' and 'floods' describe the weather but the sentence 'delayed by the ___' is completed most directly by 'weather'.",
        trap: "Denied cause spoken first"
      }
    ]
  },
  testTip: "Label each gap by part of speech, listen for the paraphrase of the printed sentence, and write the word that fits the gap, not the nearest noun. Check grammar in the pause."
});

/* ------------------------------------------------------------ flowchart */
window.METHODS.listening.push({
  type: "flowchart",
  name: "Flow-chart completion",
  instruction: "Complete the flow-chart below. Write ONE WORD ONLY for each answer.",
  inShort: "Tests whether you can follow a process or procedure described in stages and catch the key word at each stage; the boxes are in order and the speaker signposts each step.",
  looksLike: "A column of boxes joined by arrows, each box describing one stage of a process (a research method, a manufacturing process, how to apply for something). Some boxes have a gap. The boxes are in the order the speaker describes them. The speaker uses sequence words: first, then, after that, once, the next stage, finally. Part 3 flow-charts describe a student project; Part 4 flow-charts describe a natural or industrial process.",
  steps: [
    ["Read down the chart and say the stages aloud in your head", "In the reading time, read every box, including the ones without gaps. Those complete boxes are your anchors: when the speaker reaches that stage you know exactly where you are."],
    ["Decide what each gap needs", "A gap after 'recruit participants by' needs a method (email, posters). A gap in 'leaves are ___ for several hours' needs a past participle. Label each gap: noun, verb, number, adjective."],
    ["Listen for sequence words and move box by box", "'First', 'then', 'after that', 'once that's done', 'the next step', 'finally' each move you down one box. Put your finger on the box being described."],
    ["Catch the word in the speaker's own form", "The stage will be paraphrased ('we'll get people to fill in' for 'complete'), but the answer word is said exactly. Write it as spoken and adjust only the grammatical form if the gap demands it (and the limit allows)."],
    ["Separate the stage that happens from the stage that was dropped", "Speakers describe what they considered and rejected: 'We thought about interviews, but we'll use a questionnaire.' The chart shows what is done, not what was discussed."],
    ["Check the chain in the pause", "Read the chart top to bottom with your answers in. Each box should lead logically to the next. A word that breaks the sequence is probably from a rejected option or the wrong stage."]
  ],
  traps: [
    ["Stage described out of order", "Occasionally the speaker mentions a later stage early ('before we test them, which comes at the end, we...'). Follow the sequence words, not the first mention."],
    ["Rejected method", "Two methods are named; one is dropped. Write the one introduced by 'instead', 'in the end', 'we decided on'."],
    ["Wrong grammatical form", "The chart may say 'leaves are ___' and the speaker says 'then they roll the leaves'. The gap needs 'rolled'. With ONE WORD ONLY you cannot add a helper word, so change the form of the verb."],
    ["Number of items", "A gap for a duration ('for ___ weeks') takes a number; writing 'three weeks' breaks ONE WORD ONLY. Write 3 or three."],
    ["Past and present confusion", "'We used to send letters; now it's all done online.' The current process is the answer unless the chart is explicitly historical."]
  ],
  grammar: "The word must fit the box grammatically: after 'are' or 'is' expect a past participle (dried, rolled); after 'by' expect a noun or -ing form; a time gap takes a number. ONE WORD ONLY means a hyphenated word (e-mail) is fine but 'three weeks' is not. Capitals do not matter.",
  timing: "Spend the reading time on the complete boxes as much as the gaps; they are what keep you in step. If you lose a box, listen for the next sequence word and carry on.",
  examples: [
    {
      title: "Worked example 1: a Part 3 research procedure",
      speakers: { T: { name: "Tutor", gender: "female" }, S: { name: "Student", gender: "male" } },
      script: [
        ["T", "Talk me through how you'll run the study."],
        ["S", "First we need participants. We thought about putting up posters round campus, but the response rate's usually terrible, so we'll send an email to all second-years instead and take the first sixty who reply."],
        ["T", "Fine. Then?"],
        ["S", "Then they each complete a short questionnaire about their diet. After that, they wear an activity tracker for two weeks. Once we've got the tracker data, everyone does a memory test under exam conditions, and finally we compare the test scores with their diet answers."]
      ],
      task: "Recruit 60 participants by 1 ______\n↓\nParticipants complete a 2 ______ about diet\n↓\nParticipants wear a tracker for 3 ______ weeks\n↓\nParticipants sit a 4 ______ test\n↓\nCompare results",
      answer: "1 email; 2 questionnaire; 3 two (or 2); 4 memory",
      walkthrough: [
        "Reading time: five boxes, the last one complete ('Compare results'). Gap 1 needs a method, 2 a noun, 3 a number, 4 a type of test.",
        "Box 1: 'First we need participants... posters... but... we'll send an email... instead'. 'Instead' marks the chosen method. Answer: email. Posters is the rejected option.",
        "Box 2: 'Then they each complete a short questionnaire'. 'Then' moves you down one box; 'complete' is said exactly. Answer: questionnaire.",
        "Box 3: 'After that, they wear an activity tracker for two weeks'. 'After that' moves you down. 'Weeks' is printed, so write two.",
        "Box 4: 'Once we've got the tracker data, everyone does a memory test'. 'Once' signals the next stage. Answer: memory. 'Finally we compare' matches the printed last box and tells you the chart is finished."
      ]
    },
    {
      title: "Worked example 2: a Part 4 process with a verb form to change",
      speakers: { L: { name: "Lecturer", gender: "male" } },
      script: [
        ["L", "Making the cheese takes about a week before the long wait begins. The milk is warmed gently and then a culture is added, which sours it. Next comes the rennet, which makes the milk set like a jelly. Once it's firm, the workers cut it into small cubes, and this releases the liquid, the whey, which is drained off. The remaining curds are pressed into moulds overnight, and in the morning the blocks are rubbed with salt, not soaked in brine as some factories do. Then they go into the cellar for at least twelve months."]
      ],
      task: "Milk warmed; 5 ______ added\n↓\nRennet added; milk sets\n↓\nCurd 6 ______ into cubes; whey drained\n↓\nCurds pressed in moulds overnight\n↓\nBlocks rubbed with 7 ______\n↓\nStored for at least 8 ______ months",
      answer: "5 culture; 6 cut; 7 salt; 8 twelve (or 12)",
      walkthrough: [
        "Box 1: 'The milk is warmed gently and then a culture is added'. Printed 'added' is the anchor; the word before it is the answer: culture.",
        "Box 2 is complete: 'Next comes the rennet, which makes the milk set' confirms you are in step.",
        "Box 3: 'the workers cut it into small cubes'. The chart says 'Curd ___ into cubes'. The speaker's form 'cut' fits the box as a passive ('curd cut into cubes') because 'cut' does not change. Answer: cut.",
        "Box 5: 'rubbed with salt, not soaked in brine'. 'Brine' is the rejected method. Answer: salt.",
        "Box 6: 'for at least twelve months'. 'At least' and 'months' are both printed, so the number is twelve."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      {
        speakers: { S: { name: "Student", gender: "female" }, T: { name: "Tutor", gender: "male" } },
        script: [
          ["T", "How will you choose the schools for the survey?"],
          ["S", "We can't visit all of them, so we'll pick ten at random from the council's list. Then we write to the head teacher of each one asking for permission. After that we go in and hand out the questionnaires in person, rather than posting them, because posted ones never come back."]
        ],
        task: "Select ten schools at random\n↓\nWrite to each ______ for permission\n↓\nHand out questionnaires in person",
        limit: "NO MORE THAN TWO WORDS",
        answer: ["head teacher", "headteacher", "head"],
        why: "'We write to the head teacher of each one asking for permission.' The gap takes the person written to. Posting is the rejected method for the next stage, not this one.",
        trap: "Noun phrase that may need shortening to fit ONE WORD"
      },
      {
        speakers: { L: { name: "Lecturer", gender: "female" } },
        script: [
          ["L", "Recycling glass is simple in principle. The bottles are collected and sorted by colour, because mixing green and clear glass ruins the result. The sorted glass is then crushed into small pieces, which are washed to remove labels and food. The clean pieces are melted in a furnace and the molten glass is poured into moulds to make new bottles."]
        ],
        task: "Bottles sorted by ______\n↓\nGlass crushed and washed\n↓\nPieces melted and moulded",
        limit: "ONE WORD ONLY",
        answer: ["colour", "color"],
        why: "'Sorted by colour, because mixing green and clear glass ruins the result.' The colours named afterwards are examples, not the answer.",
        trap: "Examples following the answer"
      },
      {
        speakers: { T: { name: "Tutor", gender: "female" }, S: { name: "Student", gender: "male" } },
        script: [
          ["T", "And once you've got the interview recordings?"],
          ["S", "I'll transcribe them. I did think about using software for that, but it struggles with accents, so I'll do it by hand. Then I'll read through and code the transcripts into themes, and finally I'll check my codes against yours to see whether we agree."]
        ],
        task: "Record interviews\n↓\nTranscribe recordings by ______\n↓\nCode transcripts into themes\n↓\nCompare codes with tutor",
        limit: "ONE WORD ONLY",
        answer: ["hand"],
        why: "'I'll do it by hand.' Software is considered and rejected ('it struggles with accents').",
        trap: "Rejected method mentioned first"
      },
      {
        speakers: { L: { name: "Lecturer", gender: "male" } },
        script: [
          ["L", "Traditional dyeing with indigo follows a fixed order. The cloth is first soaked in water so that it takes the dye evenly. It's then dipped into the vat and lifted out, and here's the surprising part: when it comes out it's actually green. It only turns blue as it hangs in the air, because the dye reacts with oxygen. The dipping is repeated, often ten or fifteen times, until the colour is deep enough."]
        ],
        task: "Cloth soaked in water\n↓\nCloth dipped in vat and lifted out (colour: ______)\n↓\nCloth turns blue in the air\n↓\nDipping repeated",
        limit: "ONE WORD ONLY",
        answer: ["green"],
        why: "'When it comes out it's actually green.' Blue is the colour at the next stage, after exposure to air.",
        trap: "The expected colour belongs to the following box"
      },
      {
        speakers: { S: { name: "Student", gender: "female" }, T: { name: "Tutor", gender: "male" } },
        script: [
          ["T", "What happens after the plants are in the greenhouse?"],
          ["S", "We water them all the same, and half of them get the fertiliser, half don't. After three weeks, not two, we've extended it, we measure the height of every plant. Then we photograph the leaves so we can compare the colour later."]
        ],
        task: "Plants placed in greenhouse\n↓\nHalf given fertiliser\n↓\nAfter ______ weeks, height measured\n↓\nLeaves photographed",
        limit: "ONE WORD ONLY",
        answer: ["three", "3"],
        why: "'After three weeks, not two, we've extended it.' The corrected duration is three. 'Weeks' is printed.",
        trap: "Correction inside the sentence ('not two')"
      },
      {
        speakers: { L: { name: "Lecturer", gender: "female" } },
        script: [
          ["L", "How does a complaint get handled? It arrives by phone or online and is logged by the help desk. The desk doesn't try to solve it; they pass it to a case officer, who contacts the customer within two days. If the officer can't resolve it, it goes up to a manager, and if the customer is still unhappy after that, they can take it to the independent ombudsman."]
        ],
        task: "Complaint logged by help desk\n↓\nPassed to a case ______\n↓\nReferred to a manager if unresolved\n↓\nTaken to the ombudsman",
        limit: "ONE WORD ONLY",
        answer: ["officer"],
        why: "'They pass it to a case officer.' The printed word 'case' is the anchor; 'customer' and 'manager' belong to other boxes.",
        trap: "Several job titles in one passage"
      }
    ]
  },
  testTip: "Follow the sequence words down the chart with your finger, write the word the speaker uses at each stage, and ignore any method that is 'considered' or 'thought about' and then dropped."
});

/* ---------------------------------------------------------------- short */
window.METHODS.listening.push({
  type: "short",
  name: "Short-answer questions",
  instruction: "Answer the questions below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.",
  inShort: "Tests whether you can hear a direct question answered in the recording and lift the exact words; the questions are in order and the answer is a short phrase the speaker actually says.",
  looksLike: "A numbered list of questions beginning with What, Where, When, How many, How much, Who or Which. Each needs a short factual answer: a place, an object, a number, a date, a reason in a few words. The questions are in the order of the recording, and each question's key words are paraphrased in what the speaker says just before the answer.",
  steps: [
    ["Turn each question into a target", "In the reading time, read the question word and decide what you are listening for: 'Where' needs a place, 'How many' a number, 'What' a noun or short phrase. Write that target next to the question in your head."],
    ["Underline the key words that will be paraphrased", "'What must visitors bring?' will be heard as 'make sure you've got' or 'don't come without'. 'How long' will be heard as a duration. Listen for the idea, not the words."],
    ["Listen for the question being asked or the topic being raised", "In a conversation one speaker often asks almost your question ('And what do I need to bring?'). In a monologue the speaker raises the topic ('A word about what to bring'). Either is your cue."],
    ["Write the speaker's words, trimmed to the limit", "Take the words as spoken. If the speaker says 'a copy of your passport' and the limit is three words, write 'passport copy' or 'copy of passport'; both keep the meaning. Do not add words of your own."],
    ["Discard the option the speaker rules out", "'You don't need a photo any more; what we need is proof of address.' Write the second item. The first was named to be rejected."],
    ["Check each answer answers the question in the pause", "Read the question and your answer together. 'Where' answered with a time is wrong even if the words were spoken. Confirm the count: three words and a number at most."]
  ],
  traps: [
    ["Question answered before it is asked", "Sometimes the speaker gives the information before the other speaker's question. If the key topic is raised, start listening then; do not wait for a question in the audio."],
    ["Two candidates, one ruled out", "'Not the main hall, that's booked; use the library.' Write library."],
    ["The limit in disguise", "'The old railway station' is four words. The question allows three. Drop 'the': 'old railway station'. Articles are never needed."],
    ["Answering a different question", "You hear 'It opens at 9' and write 9 for 'When does it close?'. Match the answer to the exact question word."],
    ["Numbers as words", "'How many' answers should be in digits (25, not twenty-five). Digits count as one number and avoid spelling errors."]
  ],
  grammar: "Answers do not need to be full sentences. Nouns and numbers only; drop articles. Hyphenated words count as one word. Write numbers as digits. Capitals do not matter.",
  timing: "Questions are in order; if you miss one, abandon it at once and listen for the next question's key words. Guess any blank in the checking time.",
  examples: [
    {
      title: "Worked example 1: a Part 2 talk about a volunteering day",
      speakers: { W: { name: "Coordinator", gender: "female" } },
      script: [
        ["W", "A few practical points for Saturday. We meet at 8.30, not at the town hall this time, because it's being painted, but at the fire station, which is just along the road. Please wear old clothes and bring gloves. We did have gloves to lend last year, but most of them walked off, so I'm afraid you'll need your own. We'll finish by 1, and the council has very kindly offered to provide lunch, so you don't need to bring anything to eat. If it rains heavily, check the website before you set off, and I'll post there by 7."]
      ],
      task: "1 Where will the volunteers meet?\n2 What must volunteers bring with them?\n3 Who is providing lunch?",
      answer: "1 (the) fire station; 2 gloves; 3 the council",
      walkthrough: [
        "Question 1: 'Where' needs a place. 'Not at the town hall this time... but at the fire station.' Town hall is ruled out. Answer: fire station.",
        "Question 2: 'bring' is said exactly: 'bring gloves'. The lending of gloves last year is past, and 'you'll need your own' confirms. Old clothes are to be worn, not brought, so 'gloves' is the precise answer.",
        "Question 3: 'Who' needs a person or body. 'The council has very kindly offered to provide lunch.' 'Provide' is spoken exactly. Answer: the council (two words, within the limit)."
      ]
    },
    {
      title: "Worked example 2: a Part 3 discussion with the answer before the question",
      speakers: { T: { name: "Tutor", gender: "male" }, S: { name: "Student", gender: "female" } },
      script: [
        ["S", "I've got the funding sorted at last. The department turned me down, but the alumni fund said yes, so the field trip's going ahead."],
        ["T", "Good news. How many days are you away?"],
        ["S", "Five in total, though two of those are travel, so three days on site."],
        ["T", "And what's the one piece of equipment you can't do without?"],
        ["S", "The soil probe. Everything else I can borrow there, but the probe has to be calibrated here first."]
      ],
      task: "4 Who is paying for the field trip?\n5 How many days will the student spend on site?\n6 Which piece of equipment must be taken from the university?",
      answer: "4 (the) alumni fund; 5 3; 6 (the) soil probe",
      walkthrough: [
        "Question 4: the answer comes before any question is asked in the audio. 'The department turned me down, but the alumni fund said yes.' Department is ruled out. Answer: alumni fund.",
        "Question 5: two numbers, five and three. The question says 'on site', and the speaker says 'three days on site'. Answer: 3. Five is the total including travel.",
        "Question 6: 'the one piece of equipment you can't do without' paraphrases 'must be taken'. 'The soil probe... has to be calibrated here first.' Answer: soil probe."
      ]
    }
  ],
  drill: {
    kind: "text",
    items: [
      {
        speakers: { M: { name: "Guide", gender: "male" } },
        script: [
          ["M", "The tour lasts about 90 minutes. We'll go into the kitchens, which most visitors never see, and finish in the chapel. Photography is fine everywhere except the chapel, where the paintings are very sensitive to light. If you want a photo there, the shop sells postcards of all of them."]
        ],
        task: "Where are visitors not allowed to take photographs? ______",
        limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
        answer: ["chapel", "the chapel", "in the chapel"],
        why: "'Photography is fine everywhere except the chapel.' The kitchens are mentioned as a place visitors rarely see, not a restriction.",
        trap: "'Except' reverses the sentence"
      },
      {
        speakers: { W: { name: "Caller", gender: "female" }, M: { name: "Clerk", gender: "male" } },
        script: [
          ["W", "What do I need to bring to collect the parcel?"],
          ["M", "The card we left, and some photo ID, a passport or driving licence. We used to accept a utility bill, but not any more, it has to have a photograph."],
          ["W", "Card and photo ID. Fine."]
        ],
        task: "Apart from the card, what must the caller show to collect the parcel? ______",
        limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
        answer: ["photo id", "photo identification", "some photo id"],
        why: "'Some photo ID, a passport or driving licence.' Passport and licence are examples; a utility bill is explicitly no longer accepted.",
        trap: "Examples after the answer and a rejected former option"
      },
      {
        speakers: { W: { name: "Organiser", gender: "female" } },
        script: [
          ["W", "Entries for the photo competition close on the 30th of April. That's a week later than last year, because so many people asked for more time. Judging takes place in May and the winners are announced at the show on the 14th of June. Please don't send prints; everything has to be uploaded through the website."]
        ],
        task: "When is the closing date for entries? ______",
        limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
        answer: ["30 april", "30th april", "april 30", "april 30th", "30/4", "30/04"],
        why: "'Entries... close on the 30th of April.' 'Close' matches 'closing date'. 14 June is the announcement, not the deadline.",
        trap: "Two dates; match the question word 'closing'"
      },
      {
        speakers: { S: { name: "Student", gender: "male" }, T: { name: "Tutor", gender: "female" } },
        script: [
          ["T", "How many people did you interview in the end?"],
          ["S", "We aimed for 40, but a lot of people cancelled, so we got 26. Which is still enough to say something useful, I think."],
          ["T", "26 is fine for a project this size."]
        ],
        task: "How many people did the students interview? ______",
        limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
        answer: ["26", "twenty-six", "twenty six"],
        why: "'We got 26.' 40 was the target, not the number interviewed.",
        trap: "Target number spoken first"
      },
      {
        speakers: { M: { name: "Presenter", gender: "male" } },
        script: [
          ["M", "The new recycling centre opens next month. It's not on the industrial estate, where the old one was; it's been built next to the railway station, so you can get there without a car. It'll take everything the old site did, plus mattresses and paint, which used to have to go to the county depot."]
        ],
        task: "Where is the new recycling centre? ______",
        limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
        answer: ["railway station", "the railway station", "near the station", "by the station"],
        why: "'It's been built next to the railway station.' The industrial estate is the old site, and the county depot is where some items used to go.",
        trap: "Old location spoken first, with 'not'"
      },
      {
        speakers: { W: { name: "Receptionist", gender: "female" }, M: { name: "Caller", gender: "male" } },
        script: [
          ["M", "How much is the family ticket?"],
          ["W", "A family ticket is 28 pounds for two adults and up to three children. If you book online it's 25. And under-fives are free anyway, so you might not need it."],
          ["M", "I'll book online, so 25."]
        ],
        task: "How much will the caller pay for a family ticket? ______",
        limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
        answer: ["25", "£25", "25 pounds", "twenty-five pounds"],
        why: "The caller chooses to book online: 'I'll book online, so 25.' 28 is the standard price.",
        trap: "Price depends on the caller's decision, stated at the end"
      }
    ]
  },
  testTip: "Decide the kind of answer each question word needs, listen for the topic to be raised, and write the speaker's own words cut to the limit. Never leave a short answer blank; a sensible guess costs nothing."
});

/* ------------------------------------------------------------------ mcq */
window.METHODS.listening.push({
  type: "mcq",
  name: "Multiple choice (one answer)",
  instruction: "Choose the correct letter, A, B or C.",
  inShort: "Tests whether you can hear all three options mentioned and work out which one the speaker actually confirms; every option is usually spoken, and two of them are raised only to be rejected.",
  looksLike: "A question or an unfinished sentence followed by three options, A, B and C. The questions are in order. The speaker touches on all three options in paraphrase, often within twenty seconds, and uses 'but', 'actually', 'in fact', 'the real reason', 'what surprised us' to point at the right one. Common in Parts 2 and 3; in Part 3 the question may be about an opinion, a reason or an agreement between two speakers.",
  steps: [
    ["Read the stem first, then the options, and mark the difference", "In the reading time, underline the question's key idea ('why', 'what surprised', 'the tutor suggests') and then one word in each option that separates it from the others ('too small', 'repaired', 'council'). You will listen for those three ideas."],
    ["Keep all three options alive as the speaker starts", "Do not pick as soon as you hear one option. In listening MCQ, hearing an option is not evidence; the speaker will probably mention all three. Mark each option as it comes up and wait for the verdict."],
    ["Listen for the rejection words", "'Some people assumed... but that's not why.' 'We did consider... but we couldn't.' 'That used to be the case.' Each of these kills an option. Cross it out in your head as soon as you hear it."],
    ["Listen for the confirmation words", "'The real reason', 'what actually happened', 'in fact', 'what really struck us', 'I'd go for', 'that's exactly it'. The option paraphrased straight after one of these is the answer."],
    ["In Part 3, identify whose view the question asks about", "'The tutor suggests' is not 'the student wanted'. When two speakers disagree, the option that matches the named speaker's final position is correct, even if the other speaker argues for longer."],
    ["Decide at the end of the exchange and move on", "Choose when the speakers move to the next topic, not before. If you are still unsure, pick the option you heard confirmed last and go to the next question; the audio does not wait."]
  ],
  traps: [
    ["Word match", "An option uses the exact words the speaker uses, but the speaker uses them in a sentence that denies or qualifies them ('it's true it was getting crowded, but that's not why we moved'). The correct option is a paraphrase, not an echo."],
    ["First option heard", "Speakers mention the wrong options first and the right one last. Candidates who choose early lose the mark."],
    ["Mixed-up speakers", "Student A prefers a map, student B prefers tables, the tutor chooses charts. The question asks what the tutor suggests."],
    ["Partly true", "An option that is true but does not answer the question (the festival is in a park; the park has a lake). Check the option answers the stem."],
    ["Changed mind", "A speaker says one thing, then revises it after hearing the other speaker. The final position is the answer."],
    ["Extreme words", "'Only', 'all', 'never', 'always' in an option often make it false when the speaker said 'most', 'usually' or 'some'."]
  ],
  grammar: "Write only the letter. Check that your chosen option completes the stem grammatically if the stem is an unfinished sentence; an option that does not fit the stem is never right.",
  timing: "Give the reading time to the stems and the distinguishing word in each option. Decide at the topic change, never before. Each question takes about 20-30 seconds of audio.",
  examples: [
    {
      title: "Worked example 1: a Part 2 reason question with all options mentioned",
      speakers: { W: { name: "Organiser", gender: "female" } },
      script: [
        ["W", "Some of you will have noticed that the craft fair isn't in the church hall this year. People have been saying it's because we've outgrown the hall, and it's true the hall was getting very full. Others thought the church had put the rent up. In fact the reason is simpler: the hall's roof is being replaced, and the work won't finish until the spring, so the vicar suggested we use the school instead. We've found the school rather suits us."]
      ],
      task: "Why has the craft fair moved to the school this year?\nA The church hall was too small.\nB The rent for the church hall had increased.\nC The church hall is being repaired.",
      answer: "C",
      walkthrough: [
        "Reading time: stem asks 'why moved'. Distinguishing words: A small, B rent, C repaired.",
        "Option A is mentioned first: 'outgrown the hall... it's true the hall was getting very full'. This sounds like confirmation, but it is a concession before 'in fact'. Keep it alive, do not choose.",
        "Option B: 'Others thought the church had put the rent up.' 'Others thought' marks a belief, not a fact.",
        "'In fact the reason is simpler: the hall's roof is being replaced.' 'In fact the reason' is the confirmation signal. 'Roof being replaced' paraphrases 'being repaired'. Answer C."
      ]
    },
    {
      title: "Worked example 2: a Part 3 question about whose view",
      speakers: { T: { name: "Tutor", gender: "male" }, S: { name: "Student (Amira)", gender: "female" }, K: { name: "Student (Karl)", gender: "male" } },
      script: [
        ["T", "How are you planning to present the results?"],
        ["S", "I'd like to make a short video. People remember images."],
        ["K", "A poster would be quicker, and we could put it up in the department."],
        ["T", "Both have their attractions. But a video takes far longer than you think, and a poster can only hold so much. Given that you've got to explain the method as well as the findings, I'd go for a written report, with a couple of the charts in it. You can always do a poster from that later."],
        ["S", "Fair enough."]
      ],
      task: "The tutor recommends that the students present their results\nA in a video.\nB on a poster.\nC in a written report.",
      answer: "C",
      walkthrough: [
        "Stem: 'the tutor recommends'. Ignore what the students want; listen for the tutor's own choice.",
        "Amira proposes a video (A); Karl proposes a poster (B). Both are spoken in the exact words of the options, which is the word-match trap.",
        "The tutor: 'a video takes far longer... a poster can only hold so much' rejects A and B. 'I'd go for a written report' is the confirmation phrase. Answer C. 'You can always do a poster later' does not revive B; it is an afterthought."
      ]
    },
    {
      title: "Worked example 3: a changed mind",
      speakers: { M: { name: "Student (Ben)", gender: "male" }, W: { name: "Student (Lucy)", gender: "female" } },
      script: [
        ["M", "What did you find hardest about the placement?"],
        ["W", "I was dreading the early starts, honestly, but after a week I didn't notice them. And the paperwork was heavy, but the office showed me a system for it. What I never got used to was being on my feet all day. I'd go home and just lie on the floor."],
        ["M", "I thought the paperwork would be the killer."],
        ["W", "So did I. It wasn't."]
      ],
      task: "What did Lucy find most difficult about her placement?\nA starting work early\nB the amount of paperwork\nC the physical tiredness",
      answer: "C",
      walkthrough: [
        "Stem: 'Lucy', 'most difficult'. Options: A early, B paperwork, C physical.",
        "A: 'dreading the early starts... but after a week I didn't notice them'. Raised and dismissed with 'but'.",
        "B: 'the paperwork was heavy, but the office showed me a system'. Dismissed. Ben's later line 'I thought the paperwork would be the killer' is Ben's expectation, not Lucy's experience, and Lucy says 'It wasn't'.",
        "'What I never got used to was being on my feet all day' is the confirmation. 'On my feet all day' paraphrases 'physical tiredness'. Answer C."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        speakers: { W: { name: "Manager", gender: "female" } },
        script: [
          ["W", "We've changed the opening hours of the pool. It's not because of staff shortages, although we are a bit short this month. And it's not to save money, whatever you may have read. It's because the survey we ran in the spring showed that most of you wanted to swim before work, so we now open at 6.30 instead of 8."]
        ],
        task: "Why have the pool's opening hours changed?",
        options: ["A There are not enough staff.", "B The pool needs to reduce costs.", "C Users asked for earlier opening."],
        answer: 2,
        why: "A and B are both named and denied ('it's not because', 'it's not to'). 'The survey... showed that most of you wanted to swim before work' confirms C.",
        trap: "Two options mentioned and denied"
      },
      {
        speakers: { T: { name: "Tutor", gender: "male" }, S: { name: "Student", gender: "female" } },
        script: [
          ["T", "Was it hard to find people for the interviews?"],
          ["S", "Not really. Plenty of people said yes. The weather was awful, which I'd worried about, but we were indoors anyway. The thing that caused real trouble was the recorder: it kept switching itself off, and I lost two whole interviews before I noticed."]
        ],
        task: "What was the main problem the student had with the interviews?",
        options: ["A Too few people agreed to take part.", "B The weather disrupted the arrangements.", "C The recording equipment failed."],
        answer: 2,
        why: "'Plenty of people said yes' rules out A. The weather was bad but 'we were indoors anyway' rules out B. 'The thing that caused real trouble was the recorder' confirms C.",
        trap: "True detail that caused no problem (the weather)"
      },
      {
        speakers: { M: { name: "Guide", gender: "male" } },
        script: [
          ["M", "The castle's most famous for its tower, and that's what most visitors come for, but you can't go up it at the moment, the stairs are being restored. The gardens are open, and they're lovely in June. What I'd really urge you to see, though, is the kitchen. It's the oldest working kitchen in the country and they bake bread in it every morning."]
        ],
        task: "Which part of the castle does the guide particularly recommend?",
        options: ["A the tower", "B the gardens", "C the kitchen"],
        answer: 2,
        why: "'What I'd really urge you to see... is the kitchen.' The tower is the most famous but closed; the gardens are open but not the recommendation.",
        trap: "Most famous feature is not the recommended one"
      },
      {
        speakers: { W: { name: "Student (Hana)", gender: "female" }, M: { name: "Student (Tom)", gender: "male" } },
        script: [
          ["M", "Shall we do the presentation as a quiz? Get the audience answering questions?"],
          ["W", "I liked that idea at first. But we've only got ten minutes, and quizzes eat time. I think we should just talk through three slides and leave time for questions at the end."],
          ["M", "You're right, actually. Three slides it is."]
        ],
        task: "What do the students finally decide to do?",
        options: ["A run a quiz for the audience", "B give a short talk with slides", "C ask the audience to prepare questions"],
        answer: 1,
        why: "Tom proposes a quiz, Hana rejects it ('quizzes eat time') and proposes three slides, and Tom agrees: 'Three slides it is.' Questions at the end are from the audience, not prepared by them.",
        trap: "First proposal agreed to by the other speaker later only after it was dropped"
      },
      {
        speakers: { W: { name: "Librarian", gender: "female" } },
        script: [
          ["W", "A quick word about the study rooms. You can book them online for up to two hours, and if nobody's booked, you can just walk in. What you can't do, and we've had problems with this, is leave your things in a room and go off for lunch. If a room's empty for twenty minutes, staff will clear it, so take your belongings with you."]
        ],
        task: "What does the librarian say students must not do?",
        options: ["A use a study room without booking it", "B leave their belongings in an empty room", "C stay in a room for more than two hours"],
        answer: 1,
        why: "'What you can't do... is leave your things in a room and go off.' Walking in without a booking is allowed if the room is free; the two-hour limit is for bookings, not described as a prohibition.",
        trap: "Permitted action worded like a rule"
      },
      {
        speakers: { T: { name: "Tutor", gender: "female" }, S: { name: "Student", gender: "male" } },
        script: [
          ["T", "Did the results surprise you?"],
          ["S", "We expected older customers to prefer the printed catalogue, and they did. What we hadn't predicted was that the youngest group did too. They said scrolling on a phone was tiring, and they liked having something to keep. The middle group were the only ones who went for the app."]
        ],
        task: "What surprised the student about the results?",
        options: ["A Older customers preferred the printed catalogue.", "B Young customers preferred the printed catalogue.", "C Middle-aged customers preferred the app."],
        answer: 1,
        why: "'What we hadn't predicted was that the youngest group did too.' A was expected; C is reported without surprise.",
        trap: "Expected result stated first with 'and they did'"
      }
    ]
  },
  testTip: "Expect all three options to be spoken. Cross out options as they are rejected, choose on 'in fact', 'the real', 'I'd go for', and decide only when the topic changes."
});

/* ------------------------------------------------------------ mcq-multi */
window.METHODS.listening.push({
  type: "mcq-multi",
  name: "Multiple choice (two or more answers)",
  instruction: "Choose TWO letters, A-E.",
  inShort: "Tests whether you can pick out the two items the speaker confirms from a list of five that are all mentioned; one mark per correct letter, and the two can be written in either order.",
  looksLike: "One stem ('Which TWO changes did most respondents want?') followed by five options, A to E, with two question numbers. All five ideas are usually mentioned in a short stretch of audio, often in a different order from the list. Two are confirmed; the others are denied, said to be minor, or attributed to someone else. Common in Part 2 and Part 3.",
  steps: [
    ["Read the stem and note the condition", "'Which TWO things does the speaker say are new?' 'Which TWO problems did the students have?' The condition (new, problem, most people, the tutor) is what makes an option right or wrong, not whether it is mentioned."],
    ["Underline one key word per option", "You need to recognise five ideas quickly. Mark the one word that identifies each: fares, frequency, reliability, safety, parking."],
    ["Tick, cross or question-mark each option as it is spoken", "As the audio runs, mark every option you hear. A tick for confirmed with the condition, a cross for denied or minor, a question mark if unclear. The options may come in any order."],
    ["Listen for ranking language", "'By a long way', 'nearly everyone', 'the two things', 'top of the list' confirm. 'Hardly anyone', 'a few', 'not enough to count', 'nobody mentioned' deny. The speaker usually gives exactly two confirmations."],
    ["Beware the one that is true but fails the condition", "An option may be true in general (safer stations were mentioned by some women) but fail the stem (most respondents). Apply the condition to every tick."],
    ["Choose two, in any order, and move on", "When the topic changes, select the two ticks. If you have three, remove the one with the weakest language. If you have one, add the best question mark; a guess still has a chance."]
  ],
  traps: [
    ["Mentioned equals correct", "All five options are mentioned. Only the ones that satisfy the stem's condition count."],
    ["Minor mention", "'Safer stations came up with a few of the women, but not enough to count.' Spoken, but denied by 'not enough'."],
    ["Options in a different order", "The speaker goes E, B, A, D, C. If you listen down the list in order you will miss the early ones."],
    ["Someone else's view", "In Part 3, one student's list is not the tutor's. Check whose view the stem asks for."],
    ["Expected but absent", "The speaker names something the question-writer expected ('I'd have expected frequency to score highly') and the other speaker says it did not. Do not tick an expectation."]
  ],
  grammar: "Write the two letters, in any order, one per answer box. Each correct letter earns one mark independently.",
  timing: "The five ideas come fast, usually within 30 seconds. Mark as you hear; decide at the topic change. Never leave a box empty.",
  examples: [
    {
      title: "Worked example 1: a Part 2 'what is new' question",
      speakers: { M: { name: "Festival organiser", gender: "male" } },
      script: [
        ["M", "Most of the festival is just as it was. The craft tent's back, the farm animals are back, and so is the big parade on Sunday afternoon. What you won't have seen before is the evening concert on the Saturday, which we've never done, and the new cycle track round the edge of the site, which we built this spring. We were going to have a hot-air balloon as well, but the insurance turned out to be enormous, so that's for another year."]
      ],
      task: "Which TWO things are new at this year's festival?\nA a craft tent\nB an evening concert\nC a parade\nD a cycle track\nE a hot-air balloon",
      answer: "B, D",
      walkthrough: [
        "Condition: new this year. Key words: craft, concert, parade, cycle, balloon.",
        "'The craft tent's back... the farm animals... and so is the big parade.' 'Back' and 'so is' mean returning, not new. Cross A and C.",
        "'What you won't have seen before is the evening concert... which we've never done' confirms B. 'The new cycle track... built this spring' confirms D.",
        "'We were going to have a hot-air balloon... but... that's for another year.' Planned and cancelled. Cross E. Answers B and D, in either order."
      ]
    },
    {
      title: "Worked example 2: a Part 3 question with a minor mention and a wrong speaker",
      speakers: { T: { name: "Tutor", gender: "female" }, S: { name: "Student (Raj)", gender: "male" } },
      script: [
        ["T", "What did the shop owners say was hurting them most?"],
        ["S", "Two things came up again and again. Parking charges, nearly every one of them mentioned those, and online shopping, which they all felt they couldn't compete with. One or two talked about the rent going up, but most said their rent was fixed for years. I expected them to complain about the roadworks, and a couple did, but only in passing."],
        ["T", "I'd have guessed staffing would be an issue."],
        ["S", "Nobody raised it, oddly."]
      ],
      task: "Which TWO problems did most shop owners mention?\nA parking charges\nB rising rents\nC online competition\nD roadworks\nE finding staff",
      answer: "A, C",
      walkthrough: [
        "Condition: most shop owners. 'Two things came up again and again' tells you two confirmations follow.",
        "'Parking charges, nearly every one of them mentioned' confirms A. 'Online shopping, which they all felt' confirms C ('online shopping' paraphrases 'online competition').",
        "'One or two talked about the rent' fails 'most'. Cross B. 'A couple did, but only in passing' fails 'most'. Cross D.",
        "Staffing is the tutor's guess, and Raj says 'Nobody raised it'. Cross E. Answers A and C."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        speakers: { W: { name: "Organiser", gender: "female" } },
        script: [
          ["W", "Here's what's changed about the fun run. The route's the same as last year, and so is the start time, 10 o'clock. But we've moved the start to the cricket ground, because the park car park's been closed, and for the first time there's a two-kilometre children's race before the main event. We did think about a prize for fancy dress, but we couldn't agree on a judge."]
        ],
        task: "Which ONE of the following is new this year?",
        options: ["A the route", "B the starting point", "C the start time", "D a fancy-dress prize"],
        answer: 1,
        why: "'We've moved the start to the cricket ground' makes the starting point new. Route and start time are 'the same'; the fancy-dress prize was considered and dropped.",
        trap: "Considered-and-dropped option"
      },
      {
        speakers: { T: { name: "Tutor", gender: "male" }, S: { name: "Student", gender: "female" } },
        script: [
          ["T", "What did the volunteers say they wanted?"],
          ["S", "Overwhelmingly, better training. Almost all of them said they'd been thrown in without any. And a lot asked for travel expenses, because some of them come quite a distance. A few mentioned a uniform, but most didn't care. And nobody at all asked for more hours."]
        ],
        task: "Which ONE of these did most volunteers ask for?",
        options: ["A a uniform", "B more hours", "C better training", "D shorter shifts"],
        answer: 2,
        why: "'Overwhelmingly, better training. Almost all of them...' A uniform was 'a few'; more hours 'nobody'; shorter shifts not mentioned.",
        trap: "Minor mention (uniform) versus 'almost all'"
      },
      {
        speakers: { M: { name: "Speaker", gender: "male" } },
        script: [
          ["M", "Why did the old bridge have to close? There were rumours about the foundations, but the engineers found them perfectly sound. The real problems were the weight of modern lorries, which the bridge was never designed for, and the cost of the yearly repairs to the road surface, which had become impossible for the council to afford."]
        ],
        task: "Which ONE of the following was a reason for closing the bridge?",
        options: ["A weak foundations", "B heavy traffic", "C flood damage", "D low usage"],
        answer: 1,
        why: "'The weight of modern lorries' paraphrases heavy traffic. The foundations were 'perfectly sound'; floods and usage are not mentioned.",
        trap: "Rumour raised and dismissed"
      },
      {
        speakers: { W: { name: "Student (Mei)", gender: "female" }, M: { name: "Student (Dan)", gender: "male" } },
        script: [
          ["M", "What did the tutor say we should change in the report?"],
          ["W", "Two things mainly. She wants the method section much shorter, she said it reads like a manual. And she wants a proper conclusion; at the moment it just stops. She was happy with the charts, and she didn't mention the references at all, so I assume they're fine."]
        ],
        task: "Which ONE of these did the tutor ask the students to change?",
        options: ["A the charts", "B the references", "C the method section", "D the title"],
        answer: 2,
        why: "'She wants the method section much shorter.' Charts were 'fine'; references were not mentioned; the title is not discussed.",
        trap: "Items the tutor was happy with or did not mention"
      },
      {
        speakers: { W: { name: "Ranger", gender: "female" } },
        script: [
          ["W", "A few things to bring on the night walk. A torch, obviously, though keep it pointed at the ground. Warm clothes, because it gets cold once the sun's gone even in summer. You don't need boots, the path's paved all the way. And please don't bring dogs; they frighten the deer we're hoping to see."]
        ],
        task: "Which ONE of the following should visitors bring?",
        options: ["A walking boots", "B warm clothing", "C a dog", "D a map"],
        answer: 1,
        why: "'Warm clothes, because it gets cold.' Boots are 'not needed', dogs are prohibited, a map is not mentioned.",
        trap: "Items mentioned in the negative"
      },
      {
        speakers: { T: { name: "Tutor", gender: "female" }, S: { name: "Student", gender: "male" } },
        script: [
          ["T", "Why did so many people drop out of the online course?"],
          ["S", "We asked them. The biggest reason was time; they'd underestimated how many hours a week it needed. The second was that they felt isolated, with no one to talk to. Cost wasn't a factor, the course was free. And hardly anyone mentioned the difficulty of the material."]
        ],
        task: "Which ONE of these was a main reason for dropping out?",
        options: ["A the cost of the course", "B the difficulty of the content", "C feeling isolated", "D poor internet access"],
        answer: 2,
        why: "'The second was that they felt isolated.' Cost 'wasn't a factor'; difficulty was mentioned by 'hardly anyone'; internet is not mentioned.",
        trap: "Second-ranked reason is still a main reason"
      }
    ]
  },
  testTip: "Mark all five options as they are spoken, apply the stem's condition to each tick, and pick the two with the strongest language. Write both letters even if one is a guess."
});

/* -------------------------------------------------------- matchfeatures */
window.METHODS.listening.push({
  type: "matchfeatures",
  name: "Matching",
  instruction: "What does the speaker say about each of the following places? Choose FIVE answers from the box and write the correct letter, A-G, next to Questions 16-20.",
  inShort: "Tests whether you can hear a series of items (people, places, courses) discussed in turn and link each one to the right comment from a list; the items come in order, the comments do not.",
  looksLike: "A box of lettered options (A to F or A to H) above a numbered list of items. The items (Monday, Tuesday; the library, the café; car drivers, bus users) are heard in the printed order. For each item the speaker makes one comment that paraphrases one option. There are usually more options than items, so some are never used, and in some versions an option may be used more than once (the instructions say so).",
  steps: [
    ["Read the options and reduce each one to a key idea", "In the reading time, turn every option into two or three words: A cheapest, B only choice, C quickest, D health, E work on journey, F same time always. You will match ideas, not words."],
    ["Read the items and note that they come in order", "The numbered items are heard in the printed sequence. Put your finger on item 1 and move it down as each item is named. The item name itself is spoken clearly, which is your anchor."],
    ["For each item, wait for the comment and the verdict", "The speaker often gives two comments about an item: the expected one, then the real one ('We assumed drivers would say convenience. In fact the overwhelming answer was that it's quicker'). The verdict is the comment that matches an option."],
    ["Match to the option by meaning", "'Always know exactly how long the journey will take' is option F, 'always takes the same amount of time'. Do not look for the option's words in the audio; look for its idea."],
    ["Do not cross out used options unless told each is used once", "If the instructions say 'You may use any letter more than once', the same option can match two items. Otherwise, once you are confident an option is used, it helps to cross it out, which narrows later choices."],
    ["Move with the items, never backwards", "If an item passes without a match, write your best guess and listen for the next item's name. Going back costs the next item."]
  ],
  traps: [
    ["Expected comment stated first", "'We expected cyclists to talk about fitness, but what they mentioned most was...' Fitness is an option in the box (D health) planted as a distractor. The answer is what follows 'but'."],
    ["Comment about the previous item", "The speaker finishes talking about item 2 just after naming item 3. Listen for the item's name as the boundary and attach each comment to the item being discussed."],
    ["Option words spoken in the wrong place", "'Hardly anyone said it was cheap' uses the word of option A to deny it. The negative means A is not the match."],
    ["Unused options", "Two or three options match nothing. Do not force every option onto an item."],
    ["Two comments, one option", "An item gets two remarks, only one of which is in the box. Match the one that is."]
  ],
  grammar: "Write only the letter. If an option may be used more than once, the instructions will say so; otherwise expect each letter at most once.",
  timing: "Give most of the reading time to the options. The items go by at about ten to fifteen seconds each; decide on each one as the next item's name is spoken.",
  examples: [
    {
      title: "Worked example 1: a Part 2 matching with an expected-then-denied comment",
      speakers: { W: { name: "Centre manager", gender: "female" } },
      script: [
        ["W", "Let me run through the rooms you can book. The Oak Room is the big one; it holds a hundred, so it's the only choice for the larger events. People assume the Willow Room is the cheapest because it's small, but actually it's the one with the best equipment, a full sound system and two screens. The Garden Room, as the name suggests, opens straight onto the lawn, so it's popular for summer parties. And the Cedar Room is the one we've just redecorated, it's only been open a month."]
      ],
      task: "What does the speaker say about each room?\nA It is the cheapest.\nB It has recently been refurbished.\nC It is the largest.\nD It has the best technical equipment.\nE It has outdoor access.\nF It is closed in winter.\n\n1 Oak Room\n2 Willow Room\n3 Garden Room\n4 Cedar Room",
      answer: "1 C; 2 D; 3 E; 4 B",
      walkthrough: [
        "Options reduced: A cheap, B redecorated, C biggest, D equipment, E outdoors, F winter.",
        "Oak: 'the big one; it holds a hundred'. Idea: largest. C.",
        "Willow: 'People assume... the cheapest... but actually it's the one with the best equipment'. 'Cheapest' is option A's word used to deny it. The verdict after 'actually' matches D.",
        "Garden: 'opens straight onto the lawn' paraphrases 'outdoor access'. E.",
        "Cedar: 'just redecorated... only been open a month' matches 'recently refurbished'. B. Options A and F are unused."
      ]
    },
    {
      title: "Worked example 2: a Part 3 matching of people to opinions",
      speakers: { T: { name: "Tutor", gender: "male" }, S: { name: "Student (Sara)", gender: "female" } },
      script: [
        ["T", "You interviewed four members of staff about the new timetable. What did each think?"],
        ["S", "Mr Lee was the most positive. He said it finally gives him time to prepare properly. Mrs Dawson wasn't against it, but she thought the change had been made far too quickly, with no warning. Mr Patel's worry was for the students; he thinks the longer afternoons leave them exhausted. And Ms Okoro just didn't see the point. She said the old timetable worked perfectly well and nobody had explained why it needed replacing."]
      ],
      task: "What opinion does each member of staff have about the new timetable?\nA It was introduced too suddenly.\nB It gives staff more preparation time.\nC It is unnecessary.\nD It is too tiring for students.\nE It should be extended to all year groups.\n\n5 Mr Lee\n6 Mrs Dawson\n7 Mr Patel\n8 Ms Okoro",
      answer: "5 B; 6 A; 7 D; 8 C",
      walkthrough: [
        "Items are people, spoken in order. Options: A sudden, B preparation, C unnecessary, D tiring, E extend.",
        "Mr Lee: 'time to prepare properly' matches B.",
        "Mrs Dawson: 'wasn't against it' is a comment not in the box; 'made far too quickly, with no warning' matches A 'too suddenly'.",
        "Mr Patel: 'leave them exhausted' matches D 'too tiring for students'.",
        "Ms Okoro: 'didn't see the point... nobody had explained why it needed replacing' matches C 'unnecessary'. E is unused."
      ]
    }
  ],
  drill: {
    kind: "match",
    items: [
      {
        speakers: { M: { name: "Guide", gender: "male" } },
        script: [
          ["M", "Three walks leave from here. The river walk is the easy one, it's flat the whole way and you can do it with a pushchair. The hill walk gives you the view everyone comes for, right across the bay. The forest walk is the quietest, but take a map, because it's easy to lose the path under the trees."]
        ],
        task: "What does the guide say about each walk?",
        options: { A: "It has the best views.", B: "It is suitable for everyone.", C: "It is easy to get lost on.", D: "It is the longest." },
        names: ["River walk", "Hill walk", "Forest walk"],
        answers: ["B", "A", "C"],
        why: ["'Flat the whole way... with a pushchair' means suitable for everyone.", "'The view everyone comes for' matches best views.", "'Easy to lose the path' matches easy to get lost on. D is unused."]
      },
      {
        speakers: { W: { name: "Student", gender: "female" }, T: { name: "Tutor", gender: "male" } },
        script: [
          ["T", "Which sources did you use?"],
          ["W", "The council report was by far the most useful, it had all the figures. The newspaper articles were interesting but I couldn't check anything in them, so I only used them for background. And the government survey, I'd hoped to rely on that, but it turned out to be from 2009, so it's too old to be much help."]
        ],
        task: "What does the student say about each source?",
        options: { A: "It is out of date.", B: "It contains detailed data.", C: "It is unreliable.", D: "It was difficult to obtain." },
        names: ["Council report", "Newspaper articles", "Government survey"],
        answers: ["B", "C", "A"],
        why: ["'Had all the figures' means detailed data.", "'Couldn't check anything in them' means unreliable.", "'From 2009... too old' means out of date. D is unused."]
      },
      {
        speakers: { W: { name: "Coordinator", gender: "female" } },
        script: [
          ["W", "Here's who's doing what on open day. Priya is looking after the registration desk, so she'll be the first person visitors see. Marcus was going to run the tours, but his voice has gone, so he's doing the car park instead. The tours are now Elena's. And Sam is in charge of the refreshments, which is probably the hardest job."]
        ],
        task: "What job will each person do on open day?",
        options: { A: "guided tours", B: "car park", C: "registration desk", D: "refreshments", E: "first aid" },
        names: ["Priya", "Marcus", "Elena", "Sam"],
        answers: ["C", "B", "A", "D"],
        why: ["'Looking after the registration desk.'", "'Was going to run the tours, but... he's doing the car park instead.' The tours are the dropped job.", "'The tours are now Elena's.'", "'In charge of the refreshments.' E is unused."]
      },
      {
        speakers: { M: { name: "Student (Leo)", gender: "male" }, W: { name: "Student (Anna)", gender: "female" } },
        script: [
          ["W", "How did the three apps compare?"],
          ["M", "StepTrack was the simplest to use, you could work it out in a minute. FitLog had the most features, but it crashed every time I opened the map. And PaceMate was fine, but it costs 5 pounds a month, which none of the students we asked were willing to pay."]
        ],
        task: "What does Leo say about each app?",
        options: { A: "It is expensive.", B: "It is easy to use.", C: "It is unreliable.", D: "It has a poor design." },
        names: ["StepTrack", "FitLog", "PaceMate"],
        answers: ["B", "C", "A"],
        why: ["'The simplest to use' means easy to use.", "'Crashed every time' means unreliable; 'most features' is a comment not in the box.", "'Costs 5 pounds a month... none... willing to pay' means expensive. D is unused."]
      },
      {
        speakers: { W: { name: "Presenter", gender: "female" } },
        script: [
          ["W", "The three evening classes. The Spanish course is full, I'm afraid, with a waiting list, so don't come expecting a place. The pottery class has moved; it's now in the old school, not here. And the photography course is starting a week later than advertised because the tutor's been unwell, so the first session is the 14th."]
        ],
        task: "What does the speaker say about each class?",
        options: { A: "It has changed location.", B: "It has no places left.", C: "It will begin later than planned.", D: "It has been cancelled." },
        names: ["Spanish", "Pottery", "Photography"],
        answers: ["B", "A", "C"],
        why: ["'Full... with a waiting list' means no places left.", "'Has moved; it's now in the old school' means changed location.", "'Starting a week later than advertised' means begins later than planned. D is unused."]
      },
      {
        speakers: { T: { name: "Tutor", gender: "female" }, S: { name: "Student", gender: "male" } },
        script: [
          ["T", "What did each of your case-study companies do about the energy costs?"],
          ["S", "The bakery just raised its prices, by about 10 per cent. The garage changed supplier and got a cheaper deal. The hotel took the biggest step: it put solar panels on the roof. And the bookshop, honestly, did nothing; the owner said she'd wait and see."]
        ],
        task: "How did each business respond to higher energy costs?",
        options: { A: "It generated its own power.", B: "It increased what it charged customers.", C: "It took no action.", D: "It switched to a different supplier.", E: "It reduced its opening hours." },
        names: ["Bakery", "Garage", "Hotel", "Bookshop"],
        answers: ["B", "D", "A", "C"],
        why: ["'Raised its prices' means increased what it charged.", "'Changed supplier' means switched supplier.", "'Solar panels on the roof' means generated its own power.", "'Did nothing' means took no action. E is unused."]
      }
    ]
  },
  testTip: "Reduce each option to an idea, follow the items in order with your finger, and match the comment that comes after 'but', 'actually' or 'in fact' when two are given."
});

/* -------------------------------------------------------------- diagram */
window.METHODS.listening.push({
  type: "diagram",
  name: "Map and plan labelling",
  instruction: "Label the map below. Write the correct letter, A-H, next to Questions 16-20.",
  inShort: "Tests whether you can follow spoken directions on a map or plan and identify which lettered position each place occupies; the places are described in order and every direction starts from a landmark that is printed on the map.",
  looksLike: "A simple map (a park, a town centre, a campus) or a floor plan (a library, a museum, a conference centre) with printed landmarks (entrance, lake, café, main path, trees), a compass or 'you are here' marker, and lettered boxes A to H at empty positions. Below the map is a numbered list of places to find. There are more letters than places. The speaker describes each place in the listed order, using the landmarks and directions: left and right, opposite, next to, behind, at the far end, in the corner, north of, halfway along.",
  steps: [
    ["Orientate yourself in the reading time", "Find the entrance or 'you are here' marker, the compass, the main path and every printed landmark. Say to yourself which way is left and right from the entrance, because the speaker will use those words from the visitor's point of view."],
    ["Describe each lettered position in words", "For every letter, write a short description in your head: A right of entrance, B far right near café, C top right by lake, D left of lake, E top-left corner under trees. Now a spoken description can be matched to a letter directly."],
    ["Listen for the place name, then the starting landmark", "Each description begins with the place from your list ('The information tent...') and then a landmark that is printed ('immediately on your right as you come through the entrance'). Put your finger on the landmark first, then follow the direction."],
    ["Follow the whole route before you choose", "Directions chain: 'walk up the main path, past the bandstand, and when you reach the water, it's on the left-hand shore'. Trace each step with your finger and only choose the letter at the end of the chain."],
    ["Watch for the rejected position", "'We originally planned to put it beside the lake, but... it's tucked into the corner.' The first position is a distractor. The answer is where the place is now."],
    ["Write the letter and move to the next place", "Places are described in the listed order. If you lose one, go to the next place name; the remaining letters will often narrow your guess for the one you missed."]
  ],
  traps: [
    ["Left and right from the wrong viewpoint", "Directions are from the visitor's position, usually facing into the map from the entrance. If the map has the entrance at the bottom, 'on your right' is the right side of the page. If the entrance is at the top or side, turn the map in your head."],
    ["Nearest letter to the landmark", "Two letters may both be near the café. 'Between the café and the bandstand' picks the one in the middle, not the one beside the café on the other side."],
    ["Planned location", "'Was going to be', 'originally', 'used to be' introduce a position that is not the answer."],
    ["Compass versus left and right", "Some speakers say 'in the north-east corner'. Use the printed compass; north is not always the top of the map."],
    ["Position described negatively", "'It's not by the entrance, as you might expect, but at the far end.' Write the far end."],
    ["Extra letters", "Three or more letters are never used. Do not assume the last unused letter must be the answer to a place you missed; check the description."]
  ],
  grammar: "Write only the letter. Spelling and word limits do not apply. Each letter is normally used at most once.",
  timing: "Give the whole reading time to the map. Each place takes about ten to fifteen seconds of audio; decide at the end of its description and move on with the list.",
  examples: [
    {
      title: "Worked example 1: a park map with a rejected position",
      speakers: { W: { name: "Organiser", gender: "female" } },
      script: [
        ["W", "You're standing at the main gate, at the bottom of the map, with the lake at the top. The first aid tent is right beside the gate, on your left as you come in, so you'll pass it straight away. The children's area was going to be next to the lake, but with small children and water we thought better of it, so it's in the top right corner, under the trees. And the food stalls are halfway up the main path, on the right-hand side, directly opposite the bandstand."]
      ],
      task: "Map: main gate at the bottom centre; a main path runs straight up to the lake at the top; bandstand on the left of the path halfway up; trees in the top right corner.\nLetters: A left of the gate; B right of the gate; C right of the path halfway up; D left of the path near the lake; E beside the lake on the right; F top right corner under the trees.\n\n1 First aid tent\n2 Children's area\n3 Food stalls",
      answer: "1 A; 2 F; 3 C",
      walkthrough: [
        "Orientation: gate at the bottom, so 'on your left as you come in' is the left of the page.",
        "First aid: 'right beside the gate, on your left'. Landmark gate, direction left. Letter A, not B.",
        "Children's area: 'was going to be next to the lake' is the planned position (E, a distractor). 'But... it's in the top right corner, under the trees.' Letter F.",
        "Food stalls: 'halfway up the main path, on the right-hand side, directly opposite the bandstand'. The bandstand is on the left halfway up, so opposite it on the right is C."
      ]
    },
    {
      title: "Worked example 2: a floor plan with a chained route and a negative",
      speakers: { M: { name: "Librarian", gender: "male" } },
      script: [
        ["M", "Come in through the main doors and the issue desk is straight ahead of you. The study rooms aren't near the desk, as people expect; go past the desk, turn left, and they're at the far end of that corridor, beyond the lift. The newspaper area is immediately on your right as you come through the doors, by the window. And the café, which everyone asks about, is on the first floor, directly above the issue desk, so take the stairs on the right of the desk."]
      ],
      task: "Plan: main doors at the bottom; issue desk in the centre; a corridor runs left from the desk to a lift and then to the far wall; stairs on the right of the desk.\nLetters: A right of the doors by the window; B left of the doors; C beside the issue desk; D far end of the left corridor beyond the lift; E next to the lift; F upstairs above the desk.\n\n4 Study rooms\n5 Newspaper area\n6 Café",
      answer: "4 D; 5 A; 6 F",
      walkthrough: [
        "Study rooms: 'aren't near the desk' rejects C. Route: 'past the desk, turn left... far end of that corridor, beyond the lift'. 'Beyond the lift' takes you past E to the end: D.",
        "Newspaper area: 'immediately on your right as you come through the doors, by the window'. Doors are at the bottom, so right of the doors is A.",
        "Café: 'first floor, directly above the issue desk'. On a plan the upstairs position is marked above the desk: F. The stairs are the route, not the position."
      ]
    }
  ],
  drill: {
    kind: "choice",
    items: [
      {
        speakers: { W: { name: "Guide", gender: "female" } },
        script: [
          ["W", "As you come in through the main entrance, don't go straight on. The café is immediately to your left, in the corner, with the big windows. Straight ahead is the ticket desk, and the toilets are behind that, through the door on the right."]
        ],
        task: "Where is the café?",
        options: ["A straight ahead of the entrance", "B to the left of the entrance", "C behind the ticket desk"],
        answer: 1,
        why: "'The café is immediately to your left' as you come in. Straight ahead is the ticket desk; behind the desk are the toilets.",
        trap: "Three places described in one breath"
      },
      {
        speakers: { M: { name: "Organiser", gender: "male" } },
        script: [
          ["M", "The information point was going to be by the gate, where it's always been, but the gate area is being used for the bike park this year. So it's moved to the middle of the field, right next to the bandstand. You'll see the flag."]
        ],
        task: "Where is the information point this year?",
        options: ["A by the gate", "B next to the bandstand", "C in the bike park"],
        answer: 1,
        why: "'It's moved to the middle of the field, right next to the bandstand.' The gate is the former and planned position; the bike park has taken that space.",
        trap: "'Was going to be' introduces the old position"
      },
      {
        speakers: { W: { name: "Receptionist", gender: "female" } },
        script: [
          ["W", "The seminar room is on this floor. Go along the corridor past the lift, and it's the second door on the right, directly opposite the kitchen. Not the first door, that's only a store cupboard, and people are always walking into it by mistake."]
        ],
        task: "Where is the seminar room?",
        options: ["A the first door on the right after the lift", "B the second door on the right, opposite the kitchen", "C next to the lift"],
        answer: 1,
        why: "'The second door on the right, opposite the kitchen. Not the first door.' The first door is explicitly excluded.",
        trap: "Nearest door named and rejected"
      },
      {
        speakers: { M: { name: "Guide", gender: "male" } },
        script: [
          ["M", "You're at the car park at the south end of the site, so the lake is ahead of you to the north. The bird hide is on the far side of the lake, on the northern shore, so it's a twenty-minute walk round the eastern edge. The picnic area is much closer, on the western shore, just past the boat house."]
        ],
        task: "Where is the bird hide?",
        options: ["A on the northern shore of the lake", "B on the eastern edge of the lake", "C just past the boat house"],
        answer: 0,
        why: "'On the far side of the lake, on the northern shore.' The eastern edge is the route; the boat house is the landmark for the picnic area.",
        trap: "Route and destination confused"
      },
      {
        speakers: { W: { name: "Teacher", gender: "female" } },
        script: [
          ["W", "On the plan, the main hall is in the centre. The science labs are the block behind the hall, on the north side, and the library is at the front, between the hall and the entrance. The art room, which you'll want for the exhibition, is in the building to the east of the hall, at the far end nearest the playing field."]
        ],
        task: "Where is the art room?",
        options: ["A behind the main hall", "B between the hall and the entrance", "C in the building east of the hall, near the playing field"],
        answer: 2,
        why: "'In the building to the east of the hall, at the far end nearest the playing field.' Behind the hall are the labs; the library is between the hall and the entrance.",
        trap: "Each option describes a real place on the plan"
      },
      {
        speakers: { M: { name: "Steward", gender: "male" } },
        script: [
          ["M", "Lost property's easy to find. Stand with your back to the stage and look towards the exit. The lost property desk is on the right of the exit, under the clock. Don't go to the ticket office on the left, they'll only send you across."]
        ],
        task: "Where is the lost property desk?",
        options: ["A on the left of the exit, by the ticket office", "B on the right of the exit, under the clock", "C beside the stage"],
        answer: 1,
        why: "'On the right of the exit, under the clock.' The ticket office on the left is explicitly the wrong place.",
        trap: "Viewpoint fixed by 'with your back to the stage'"
      },
      {
        speakers: { W: { name: "Organiser", gender: "female" } },
        script: [
          ["W", "The craft tent is at the top of the map, beside the lake, with the demonstration stage to its left. The children's area is not beside the lake, as you might expect, but down in the bottom left corner, well away from the water, next to the trees."]
        ],
        task: "Where is the children's area?",
        options: ["A beside the lake", "B to the left of the demonstration stage", "C in the bottom left corner, next to the trees"],
        answer: 2,
        why: "'Not beside the lake... but down in the bottom left corner... next to the trees.' The lake position is raised to be rejected.",
        trap: "Position described negatively first"
      }
    ]
  },
  testTip: "Spend the reading time naming each letter's position in words, follow every route with your finger from the printed landmark, and choose only at the end of the description; ignore any position introduced by 'was going to be' or 'not'."
});
