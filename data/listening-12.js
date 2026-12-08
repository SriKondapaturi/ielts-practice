// Listening Test 12 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L12", difficulty: "standard",
  title: "Listening Test 12",
  parts: [
    {
      number: 1,
      intro: "You will hear a man phoning a dental practice to register as a new patient.",
      speakers: { W: { name: "Receptionist", gender: "female" }, M: { name: "Gareth", gender: "male" } },
      script: [
        { cue: "look", range: [1, 6] },
        { s: "W", t: "Good morning, Brookfield Dental Practice, Sandra speaking. How can I help you?" },
        { s: "M", t: "Oh, good morning. I've just moved to the area and I'd like to register as a new patient, if you're taking people on." },
        { s: "W", t: "We are, yes. Are you looking to register for a routine check-up, or is there something troubling you at the moment?" },
        { s: "M", t: "No, nothing urgent. Just a check-up, really. It's been a while, to be honest." },
        { s: "W", t: "That's fine, that's what most new patients start with. I'll take a few details first and then we can find you an appointment. Can I start with your full name?" },
        { s: "M", t: "It's Gareth Pennock." },
        { s: "W", t: "Could you spell the surname for me?" },
        { s: "M", t: "Yes, it's P-E-N-N-O-C-K." },
        { s: "W", t: "P-E-N-N-O-C-K. Thank you. People usually put an A in it. And your date of birth?" },
        { s: "M", t: "The 14th of March, 1991." },
        { s: "W", t: "14th of March, 1991. And your new address?" },
        { s: "M", t: "It's 20, no, sorry, we've only just moved in and I keep getting it wrong, it's 22 Linden Road. Linden, like the tree." },
        { s: "W", t: "Oh, I know it, just up from the park. That's only five minutes' walk from us, so you've chosen well. And a contact number?" },
        { s: "M", t: "My mobile's best. It's 0-7-7-2-5, 3-1-6, 4-0-9." },
        { s: "W", t: "0-7-7-2-5, 3-1-6, 4-0-9. Lovely. Now, a couple of medical questions, if you don't mind. Are you taking any medication at the moment?" },
        { s: "M", t: "No, nothing at all." },
        { s: "W", t: "And do you have any allergies we should know about?" },
        { s: "M", t: "Yes, actually. I'm allergic to penicillin. I come out in a rash if I take it." },
        { s: "W", t: "Penicillin. I'll flag that on your record so the dentist sees it before she prescribes anything. And when did you last see a dentist?" },
        { s: "M", t: "Let me think. It was just before I started my last job, so about two years ago. No, hang on, it must be three years, because I was in that job for two years and then I had a year in my current one." },
        { s: "W", t: "Three years, then. Don't worry, plenty of people leave it a lot longer than that. Right, that's the registration side done." },
        { cue: "continue", range: [7, 10] },
        { s: "W", t: "Now let's find you an appointment. The dentist who's taking on new patients is Imogen Clarke, and she has some morning slots free next week. Would a Tuesday suit you?" },
        { s: "M", t: "Tuesday's difficult, I'm afraid. I've got meetings all morning. Is there anything later in the week?" },
        { s: "W", t: "Let me see. She's full on Wednesday, but she has a quarter past nine on Thursday." },
        { s: "M", t: "Thursday at quarter past nine. Yes, I can do that." },
        { s: "W", t: "I'll put you in. Now, because it's your first visit, the appointment is longer than a normal check-up. A routine check-up is 20 minutes, but for new patients we allow 40, so that Imogen can take X-rays and go through your history properly." },
        { s: "M", t: "40 minutes. Fine. And how much will that cost?" },
        { s: "W", t: "A new patient examination is normally 72 pounds, and that includes the X-rays. But we're running an offer for anyone who registers before the end of this month, so for you it would be 55." },
        { s: "M", t: "55. That's better than I was expecting. Do I pay on the day?" },
        { s: "W", t: "Yes, at reception after your appointment, by card or cash. And if you do need any treatment, Imogen will give you a written plan with all the costs before anything is booked, so there won't be any surprises." },
        { s: "M", t: "That's reassuring. Is there anything I need to bring with me?" },
        { s: "W", t: "Just try to arrive about ten minutes early, because there's a medical history form to fill in. And if you can find the name and address of your previous dentist, that helps us request your old records. Do you know where we are?" },
        { s: "M", t: "I think so. You're on the high street, aren't you? Is there anywhere to park?" },
        { s: "W", t: "Please don't try to park on the high street itself, it's for permit holders only and the wardens are very keen. There's a public car park behind the church, which is directly across the road from us, and the first hour there is free." },
        { s: "M", t: "Behind the church. Great, I'll find that." },
        { s: "W", t: "So that's Thursday at quarter past nine with Imogen Clarke. I'll send you a text message to confirm, and we'll see you next week." },
        { s: "M", t: "Thanks very much for your help. Goodbye." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "Brookfield Dental Practice – New patient registration",
          lines: [
            "Example   Type of appointment:   check-up",
            "Patient details",
            "• Name: Gareth [[1]]",
            "• Date of birth: [[2]] 1991",
            "• Address: 22 [[3]] Road",
            "• Mobile: 07725 [[4]]",
            "• Allergic to: [[5]]",
            "• Last saw a dentist: [[6]] years ago",
            "Appointment",
            "• Day: [[7]] at 9.15 a.m., with Imogen Clarke",
            "• Length: [[8]] minutes",
            "• Cost of first check-up: £[[9]]",
            "• Parking: car park behind the [[10]]"
          ],
          questions: [
            { n: 1, answer: ["pennock"] },
            { n: 2, answer: ["14 march", "14th march", "14th of march", "march 14", "14/03", "14.03"] },
            { n: 3, answer: ["linden"] },
            { n: 4, answer: ["316409"] },
            { n: 5, answer: ["penicillin"] },
            { n: 6, answer: ["3", "three"] },
            { n: 7, answer: ["thursday"] },
            { n: 8, answer: ["40", "forty"] },
            { n: 9, answer: ["55"] },
            { n: 10, answer: ["church"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear the manager of a community sports hall giving an induction talk to new users.",
      speakers: { D: { name: "Manager", gender: "female" } },
      script: [
        { cue: "look", range: [11, 15] },
        { s: "D", t: "Good evening, everyone, and welcome to Hollins Park Sports Hall. My name's Dawn and I'm the centre manager. Every new member comes to one of these induction talks, and I promise it won't take long. I'll go through a few rules and how things work, and then I'll walk you round the building with the plan you've been given, so you know where everything is." },
        { s: "D", t: "Let's start with bookings, because that's what people ask about most. Until last year you could ring up and book a badminton or squash court over the phone, and some of our older members still try to. I'm afraid that's no longer possible. All bookings now go through the website, where you can see what's free up to two weeks ahead and pay at the same time. The only exception is if you turn up on the day and a court happens to be empty, in which case the staff at reception can let you have it for an hour. But please don't rely on that at weekends." },
        { s: "D", t: "Next, footwear. The main hall has a sprung wooden floor and it marks very easily. So in the hall you must wear trainers with non-marking soles. That doesn't mean any indoor shoe, and it certainly doesn't mean the shoes you walked here in. If the sole leaves a black line when you drag it across the floor, it isn't allowed. We do check, and we will ask you to change. Playing in socks isn't permitted either, because people slip." },
        { s: "D", t: "A few of you have been here before as guests, so you might be wondering what's different this year. The floor in the main hall is the same one, it was replaced two years ago, and we still have the same four badminton courts. What has changed is our hours. We used to close at nine o'clock on weekdays, and we had a lot of requests from people who finish work late, so from this month we're open until ten every weekday evening. Weekend hours are the same as before." },
        { s: "D", t: "Now, the fitness suite. Adults can use it whenever we're open. For members under 16 the rules are stricter. We don't insist on a parent being with them, and we don't need anything from their school. What we do require is that they come to one of our induction sessions with an instructor, who shows them how to use each machine safely. Those sessions run on Saturday mornings and they're free." },
        { s: "D", t: "And finally, if something goes wrong. Every so often a member has a complaint, about a booking or about another user, and I'd rather hear it than not. The best thing to do is to fill in one of the forms at reception. I'm not always in the building, so catching the duty manager isn't reliable, and if you write to the council it goes through their system and can take weeks to come back to me. The forms come straight to my desk and I answer every one within three days." },
        { cue: "continue", range: [16, 20] },
        { s: "D", t: "Right, now have a look at the plan. The main entrance is at the bottom, in the middle, and that's where you've just come in. Reception is the desk immediately to the right of the entrance. The main hall is the big space in the centre of the building, and the café is up in the top right-hand corner. Those are all marked, and everything else I'll point out now." },
        { s: "D", t: "First, the changing rooms, which you'll need before anything else. From the entrance, turn left, away from reception, and go along the corridor that runs along the bottom of the building. The changing rooms are right at the end of that corridor, in the bottom left-hand corner. Men's on one side, women's on the other, and there are lockers inside, so bring a coin." },
        { s: "D", t: "From the changing rooms, if you go up the corridor on the left-hand side of the building, you come to the fitness suite. It's the room halfway along the left wall, directly opposite the main hall. It's got the treadmills, the bikes and the weights, and it's the room I was talking about a moment ago with the under-16 rule." },
        { s: "D", t: "Carry on up that same corridor to the very top and you're at the dance studio, in the top left-hand corner. That's where the yoga and the exercise classes happen. It has a mirrored wall, so it's quite easy to spot." },
        { s: "D", t: "Now, I hope you never need the first aid room, but you should know where it is. It's along the top of the building, between the dance studio and the café, directly behind the main hall. There's a defibrillator on the wall just outside it, and all the staff are trained to use it." },
        { s: "D", t: "Last of all, the equipment store. If you've booked a court and need nets, posts or spare shuttlecocks, that's where they are. It's on the right-hand side of the building, in the room between reception and the café. Ask at reception for the key, and please put everything back when you've finished. The two small rooms right next to reception, by the way, are staff offices, so there's no need to go in there. Okay, follow me and we'll do the tour." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 15],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "How should members normally book a court?", options: ["by telephone", "on the website", "at reception"], answer: "B" },
            { n: 12, text: "In the main hall, members must wear", options: ["trainers that do not mark the floor.", "any shoes intended for indoor use.", "socks rather than shoes."], answer: "A" },
            { n: 13, text: "What has changed at the sports hall this year?", options: ["the floor in the main hall", "the number of courts", "the opening hours"], answer: "C" },
            { n: 14, text: "Before using the fitness suite, members under 16 must", options: ["be accompanied by a parent.", "attend a session with an instructor.", "provide a letter from their school."], answer: "B" },
            { n: 15, text: "Dawn recommends that members with a complaint should", options: ["speak to the duty manager.", "complete a form at reception.", "write to the council."], answer: "B" }
          ]
        },
        {
          type: "diagram",
          range: [16, 20],
          instructions: [
            "Label the plan below.",
            "Write the correct letter, A-G, next to Questions 16-20."
          ],
          caption: "Hollins Park Sports Hall",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='30' y='20' width='560' height='380' fill='#f7f5ef' stroke='#444' stroke-width='2'/>" +
            "<rect x='200' y='120' width='220' height='180' fill='#e3ead6' stroke='#555'/><text x='270' y='215' font-weight='bold'>MAIN HALL</text>" +
            "<rect x='470' y='30' width='110' height='80' fill='#fbe9d0' stroke='#555'/><text x='505' y='75'>CAFÉ</text>" +
            "<rect x='270' y='370' width='80' height='30' fill='#fff' stroke='#555'/><text x='275' y='390' font-size='12'>ENTRANCE</text>" +
            "<rect x='360' y='330' width='100' height='40' fill='#fff' stroke='#555'/><text x='373' y='355' font-size='12'>RECEPTION</text>" +
            "<rect x='40' y='320' width='110' height='70' fill='#fff' stroke='#555'/><text x='90' y='360' font-weight='bold'>A</text>" +
            "<rect x='40' y='160' width='90' height='100' fill='#fff' stroke='#555'/><text x='80' y='215' font-weight='bold'>B</text>" +
            "<rect x='40' y='30' width='120' height='90' fill='#fff' stroke='#555'/><text x='95' y='80' font-weight='bold'>C</text>" +
            "<rect x='260' y='30' width='100' height='60' fill='#fff' stroke='#555'/><text x='305' y='65' font-weight='bold'>D</text>" +
            "<rect x='490' y='170' width='90' height='90' fill='#fff' stroke='#555'/><text x='530' y='220' font-weight='bold'>E</text>" +
            "<rect x='480' y='330' width='50' height='40' fill='#fff' stroke='#555'/><text x='500' y='355' font-weight='bold'>F</text>" +
            "<rect x='540' y='330' width='40' height='40' fill='#fff' stroke='#555'/><text x='555' y='355' font-weight='bold'>G</text>" +
            "<path d='M160 365 L260 365' stroke='#999' stroke-dasharray='4 3'/><path d='M150 300 L150 125' stroke='#999' stroke-dasharray='4 3'/>" +
            "<text x='150' y='300' font-size='11' fill='#777' transform='rotate(-90 150 300)'>corridor</text>" +
            "<text x='30' y='415' font-size='11' fill='#777'>CAR PARK (outside, left of the building)</text>" +
            "</svg>",
          questions: [
            { n: 16, text: "Changing rooms", answer: "A" },
            { n: 17, text: "Fitness suite", answer: "B" },
            { n: 18, text: "Dance studio", answer: "C" },
            { n: 19, text: "First aid room", answer: "D" },
            { n: 20, text: "Equipment store", answer: "E" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear two education students, Sofia and Nathan, discussing their research project on children's screen time with their tutor.",
      speakers: { T: { name: "Tutor", gender: "female" }, S: { name: "Sofia", gender: "female" }, N: { name: "Nathan", gender: "male" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "So, Sofia, Nathan, let's talk about your screen time project. You looked at children aged seven to eleven. Remind me why you settled on that age group." },
        { s: "N", t: "Well, we did have a contact at a primary school, which made access easier, but that wasn't really the reason. When we did the reading, nearly everything we found was about teenagers or about children under five. There was hardly anything on the years in between, so it seemed like a gap worth looking at." },
        { s: "S", t: "And I know you'd mentioned adolescents in the seminar, but we'd already decided by then." },
        { s: "T", t: "No, that's a perfectly good justification, and you should state it clearly in the introduction. Now, you began with a questionnaire for parents. How did that go?" },
        { s: "S", t: "Better than we feared in one way. We expected a lot of them to refuse, and in fact most of the class took part. The thing that really struck us was how vague the answers were. We asked how long their child had spent on screens the previous day and what they had watched or played, and a lot of parents simply couldn't say. They knew the child had been on a tablet, but not for how long or doing what." },
        { s: "N", t: "The amounts they reported were about what the national surveys suggest, so that wasn't a surprise. It was the not knowing." },
        { s: "T", t: "That's an interesting finding in itself. Now, one thing I want to raise is your definition of screen time. You've counted television, games, video calls with grandparents and homework done on a tablet all as the same thing. It's clear enough what you mean, and I don't think you should have left school work out altogether, but those are very different activities, and treating them as one category hides a lot." },
        { s: "N", t: "Yes, we realised that when we started analysing the diaries. If we did it again we'd split it into at least three types." },
        { s: "T", t: "Good. So, overall, what do you think was the biggest weakness of the study?" },
        { s: "S", t: "I'd say the fact that everything depended on what people told us. The parents estimated, the children estimated, and nobody was actually measuring anything. We talked about whether the sample of 28 children was too small, and whether three weeks was too short, but honestly I think the self-reporting is the thing a reviewer would pick on first." },
        { s: "N", t: "I agree. The numbers were only ever as good as people's memories." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "Let's look at what the results actually showed. You had several hypotheses going in." },
        { s: "N", t: "We did. The clearest result was on bedtime. The children who recorded more screen time in the evening went to bed later, by about half an hour on average, and that held across the whole group. We also found that the children who had a television in their bedroom slept less than the others, which fits with the literature." },
        { s: "S", t: "The ones that didn't come out were interesting too. We expected boys to use screens more than girls, and there was basically no difference. And we'd assumed weekend use would be much higher than weekday use, but in this group it was fairly similar, partly because so many of them use screens for homework during the week." },
        { s: "T", t: "And reading? Your proposal mentioned it." },
        { s: "N", t: "We dropped that question from the diary in the second week because the children weren't filling it in, so we can't say anything about reading one way or the other." },
        { s: "T", t: "Fair enough. Now I'd like you to reflect on each of your data sources for the methods section. Start with the parent questionnaire." },
        { s: "S", t: "We've touched on it already. The response rate was fine, but as I said, the figures were guesses. When we compared the parents' estimates with the children's diaries for the same days, they were often out by an hour or more. So we've treated the questionnaire as background rather than as data we can rely on." },
        { s: "T", t: "And the children's diaries themselves?" },
        { s: "N", t: "Those turned out to be the heart of the project. We gave each child a simple sheet to fill in every evening, with pictures for the younger ones, and the detail was far richer than anything the parents gave us. We'd have had very little to say without them." },
        { s: "T", t: "You also interviewed teachers." },
        { s: "S", t: "We did, three of them, and the interviews were useful. But arranging them was painful. The school could only release the teachers during their planning time, and it took nearly a month to find three slots. We'd budgeted a week for that." },
        { s: "T", t: "And the classroom observation that was in your proposal?" },
        { s: "N", t: "That didn't happen. We had permission from the parents, so that wasn't the problem. The head teacher decided in the end that having two observers in the room during the assessment period would be too disruptive, so we took it out of the study altogether." },
        { s: "T", t: "That's a legitimate reason, and you should say so rather than just leaving it out. All right, I'd like a full draft of the methods and results by the end of next week." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "Why did the students choose to study children aged seven to eleven?", options: ["Little research had been done on this age group.", "They already had a contact at a primary school.", "Their tutor had suggested it in a seminar."], answer: "A" },
            { n: 22, text: "What surprised the students about the parents' questionnaire?", options: ["how few parents agreed to take part", "how little parents knew about their children's screen use", "how much screen time parents reported"], answer: "B" },
            { n: 23, text: "What is the tutor's criticism of the students' definition of screen time?", options: ["It is not clearly explained.", "It should not include school work.", "It combines activities that are too different."], answer: "C" },
            { n: 24, text: "The students agree that the main weakness of their study was", options: ["the size of the sample.", "the length of the study period.", "the reliance on people's own estimates."], answer: "C" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO findings were supported by the students' results?",
          options: [
            "Children with more evening screen time went to bed later.",
            "Boys used screens more than girls.",
            "Children with a television in their bedroom slept less.",
            "Screen time reduced the amount of reading children did.",
            "Screen time was much higher at weekends than on weekdays."
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["A", "C"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What do the students say about each of the following sources of data?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Comments",
          options: [
            { letter: "A", text: "It produced figures that could not be trusted." },
            { letter: "B", text: "It took much longer to arrange than planned." },
            { letter: "C", text: "It provided the most valuable information." },
            { letter: "D", text: "It was removed from the study." },
            { letter: "E", text: "It required permission from the parents." },
            { letter: "F", text: "It revealed an unexpected pattern." }
          ],
          questions: [
            { n: 27, text: "Parent questionnaire", answer: "A" },
            { n: 28, text: "Children's diaries", answer: "C" },
            { n: 29, text: "Teacher interviews", answer: "B" },
            { n: 30, text: "Classroom observation", answer: "D" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about volcanic soils and their importance for farming.",
      speakers: { L: { name: "Lecturer", gender: "male" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. Today I want to look at a puzzle that geographers have noticed for a very long time. Some of the most densely populated farming regions on Earth sit on the slopes of active volcanoes. People farm there knowing the risk, and they do so for one overriding reason: volcanic soils are among the most productive in the world. So in this lecture we'll ask three questions. Why are these soils so fertile? What problems do they bring? And how do farmers and governments manage those problems?" },
        { s: "L", t: "Let's take fertility first. When a volcano erupts, it throws out ash, which is essentially rock that has been shattered into tiny fragments. Fresh ash is not soil, but it becomes soil remarkably quickly, because the fragments are so small that they weather within years rather than centuries. As they break down they release a steady supply of the nutrients plants need. Potassium is one of the most important, and the other mineral released in large amounts is calcium, which most ordinary soils lose over time as rain washes it away. Volcanic soils, in effect, come with their own slow-release fertiliser built in." },
        { s: "L", t: "The second reason is physical rather than chemical. Much of the ash consists of volcanic glass, and when it weathers it forms unusual minerals with an enormous number of tiny pores. The result is that a handful of this material has a far larger surface area than the same amount of sand or clay, and it is on that surface that nutrients are held and exchanged with plant roots. This is also why volcanic soils are so good at storing what they receive from the sky. The soil is light and porous, so roots can push through it easily, and water drains freely after heavy rain but is held in the fine pores where plants can reach it during dry spells. Farmers on these soils rarely see their fields waterlogged, and they rarely see them parched either." },
        { s: "L", t: "A third advantage is easy to overlook. Volcanic soils are typically very dark, almost black in places, because of the minerals they contain and the organic matter they accumulate. Dark surfaces absorb more sunlight, so these soils warm up faster than pale soils in spring, and in cooler climates that gives farmers a longer growing season than their neighbours a few kilometres away on different ground." },
        { s: "L", t: "Now, the problems, and there are more than you might expect. The first is that freshly deposited ash, for all its minerals, contains almost no nitrogen, which is the nutrient plants need in the largest quantity. Nitrogen comes from organic matter and from the activity of soil bacteria, and a layer of new ash has neither. So the youngest volcanic soils can be surprisingly poor until life moves in and builds up a store of it." },
        { s: "L", t: "The second problem is a strange one. Those same porous minerals that hold nutrients so well hold one of them too well. Phosphorus binds so tightly to their surfaces that plants cannot get it back, and farmers on volcanic soils often have to apply phosphate fertiliser in far larger quantities than farmers elsewhere, simply because most of it is locked away the moment it touches the ground." },
        { s: "L", t: "Then there is the landscape itself. Volcanoes are steep, and the richest soils are often on their flanks. In a region with heavy seasonal rain, a loose, light soil on a steep slope is extremely vulnerable to erosion, and a single storm can strip away material that took decades to form. In parts of the highlands of East Africa and on some Indonesian islands, this is now the greatest threat to farm productivity." },
        { s: "L", t: "And of course there is the volcano. An eruption does not have to be dramatic to be destructive. A fall of ash just a few centimetres deep will bury growing crops, and it coats the grass in pasture, so that cattle that graze on it swallow the ash and are poisoned. After a large eruption in southern Japan some decades ago, more farm animals were lost in the months afterwards than people were lost in the eruption itself." },
        { s: "L", t: "So how do people manage all this? Let me pick out two approaches, one practised by farmers and one by governments. Farmers in many volcanic regions have long understood the nitrogen problem, even without knowing the chemistry. Their solution is to plant beans between the rows of their main crop, or in rotation with it, because beans and their relatives can take nitrogen from the air and return it to the soil through their roots. It is a practice found independently in Central America, in East Africa and in Southeast Asia, which tells you how effective it is." },
        { s: "L", t: "Governments, meanwhile, have concentrated on the eruption risk. The most useful tool has turned out to be very simple. By combining records of past eruptions with the shape of the land, geologists produce maps showing which areas are likely to receive ash falls, lava or mudflows, and governments use them to decide where farming and settlement should not be allowed. In the second half of the lecture we'll look at a case study of how one such map was drawn up, and at what happened when local people disagreed with it." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "Volcanic soils and farming",
          lines: [
            "Why volcanic soils are fertile",
            "• ash breaks down quickly, releasing nutrients such as potassium and [[31]]",
            "• weathered volcanic glass has a very large [[32]] area, where nutrients are held",
            "• soil is light and porous: roots spread easily and [[33]] is stored in fine pores",
            "• dark colour means the soil warms up quickly in [[34]]",
            "Problems",
            "• new ash contains almost no [[35]]",
            "• soil holds on to [[36]] so tightly that plants cannot use it",
            "• steep slopes and heavy rain lead to [[37]]",
            "• ash falls bury crops and poison [[38]] that eat ash-covered grass",
            "Management",
            "• farmers plant [[39]] with other crops to return nitrogen to the soil",
            "• governments use [[40]] produced by geologists to decide where farming is not allowed"
          ],
          questions: [
            { n: 31, answer: ["calcium"] },
            { n: 32, answer: ["surface"] },
            { n: 33, answer: ["water"] },
            { n: 34, answer: ["spring"] },
            { n: 35, answer: ["nitrogen"] },
            { n: 36, answer: ["phosphorus"] },
            { n: 37, answer: ["erosion"] },
            { n: 38, answer: ["cattle"] },
            { n: 39, answer: ["beans"] },
            { n: 40, answer: ["maps"] }
          ]
        }
      ]
    }
  ]
});
