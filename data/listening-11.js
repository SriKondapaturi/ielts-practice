// Listening Test 11 — original content
window.LISTENING_TESTS = window.LISTENING_TESTS || [];
window.LISTENING_TESTS.push({
  id: "L11", difficulty: "standard",
  title: "Listening Test 11",
  parts: [
    {
      number: 1,
      intro: "You will hear a woman phoning a city car-share scheme to arrange membership.",
      speakers: { M: { name: "Membership adviser", gender: "male" }, W: { name: "Carla", gender: "female" } },
      script: [
        { cue: "look", range: [1, 5] },
        { s: "M", t: "Good morning, City Wheels Car Share, Stefan speaking. How can I help you?" },
        { s: "W", t: "Oh, hello. I'd like to join the car share scheme, please. I've just moved to the city and I sold my own car before I came, but I'll still need one now and again, for shopping and visiting my parents." },
        { s: "M", t: "That's exactly what it's for. Are you applying as an individual, or is this for a business? We have both kinds of membership." },
        { s: "W", t: "Just for me, so an individual." },
        { s: "M", t: "Fine. I'll take a few details first and then I'll explain how it all works. Could I have your full name, please?" },
        { s: "W", t: "It's Carla Dunleavy. Carla with a C, and Dunleavy is D-U-N-L-E-A-V-Y." },
        { s: "M", t: "D-U-N-L-E-A-V-Y. Thank you. And your address?" },
        { s: "W", t: "It's Flat 3, 27 Beacon Road. That's Beacon as in a light, B-E-A-C-O-N." },
        { s: "M", t: "Flat 3, 27 Beacon Road. Lovely, that's quite central. And the best phone number to reach you on?" },
        { s: "W", t: "My mobile. It's 0-7-7-2-4, 5-5-1, 9-0-6." },
        { s: "M", t: "0-7-7-2-4, 5-5-1, 9-0-6. Right. Now I need some details from your driving licence. How long have you held a full licence?" },
        { s: "W", t: "Nearly seven years now. I passed just after I left school." },
        { s: "M", t: "That's fine, it only has to be two. And could you read me your licence number? It's the long number printed on the front, just under your date of birth." },
        { s: "W", t: "Hang on, let me find it. Here we are. It's 9-0-4-4-1-7." },
        { s: "M", t: "9-0-4-4-1-7. And no penalty points or convictions in the last three years?" },
        { s: "W", t: "None at all." },
        { s: "M", t: "Good. When would you like the membership to start? It runs for twelve months from whatever date you choose." },
        { s: "W", t: "I was going to say the first of May, but actually I'm away for most of May, so there's no point paying for a month I won't use. Let's make it the first of June." },
        { s: "M", t: "The first of June. No problem at all, I'll put that down." },
        { cue: "continue", range: [6, 10] },
        { s: "M", t: "Now, the costs. There's an annual membership fee, and then on top of that you pay for the hours you actually use. The standard annual fee is 75 pounds, but if you pay it by direct debit it comes down to 60, and nearly everybody chooses to do that." },
        { s: "W", t: "Direct debit's fine by me. So that's 60 pounds for the year." },
        { s: "M", t: "That's right. Then there's the hourly rate when you book a car. On weekdays, that's Monday to Friday before six in the evening, it's 4 pounds 50 an hour. Evenings and weekends it's 6 pounds an hour, because that's when demand is highest." },
        { s: "W", t: "4 pounds 50 on weekdays. I'd mostly be using it in the daytime, so that suits me. Does that include fuel?" },
        { s: "M", t: "Yes, fuel and insurance are both included in the hourly rate. The only other payment is the deposit. We ask new members for 150 pounds, which is held against any damage or parking fines, and you get it back in full when you leave the scheme, provided everything's in order." },
        { s: "W", t: "150. OK, that seems fair. And where would I actually pick a car up?" },
        { s: "M", t: "We have parking bays all over the city. Let me look at the map for Beacon Road. The nearest bay to you is at the railway station. Oh, no, hang on, I'm looking at the wrong street. There's a closer one on Mill Street, right next to the cinema. There are three cars parked there." },
        { s: "W", t: "Next to the cinema. That's only about five minutes' walk from me. Perfect. And how do I actually get into the car?" },
        { s: "M", t: "You book online or on the app, and then your membership card unlocks the car. The keys are kept inside. Which brings me to the last thing. Before we can send you the card, you need to come into the office so that we can check your identity and your licence in person." },
        { s: "W", t: "What do I need to bring with me?" },
        { s: "M", t: "Your driving licence, obviously, and one other form of identification with a photograph. A passport is best. We used to ask for a utility bill as well, to prove your address, but we don't need that any more." },
        { s: "W", t: "My passport, then. That's easy. When are you open?" },
        { s: "M", t: "Weekdays nine till five, and Saturday mornings. Could you manage this Saturday at half past ten?" },
        { s: "W", t: "Half past ten on Saturday is fine." },
        { s: "M", t: "I'll put you down for that. One warning: the office is on the first floor and the lift is out of order at the moment, so you'll have to use the stairs." },
        { s: "W", t: "That's no problem. Thanks very much for your help." },
        { s: "M", t: "You're welcome, Carla. See you on Saturday." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [1, 10],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD AND/OR A NUMBER for each answer."
          ],
          notesTitle: "City Wheels Car Share – Membership application",
          lines: [
            "Example   Type of membership:   individual",
            "Applicant",
            "• Name: Carla [[1]]",
            "• Address: Flat 3, 27 [[2]] Road",
            "• Mobile: 07724 551 [[3]]",
            "• Driving licence number: [[4]]",
            "• Membership to start on: 1 [[5]]",
            "Costs",
            "• Annual fee (paid by direct debit): £[[6]]",
            "• Hourly rate on weekdays: £[[7]]",
            "• Deposit (refundable): £[[8]]",
            "Using the scheme",
            "• Nearest cars: Mill Street, next to the [[9]]",
            "• Bring driving licence and [[10]] to the office on Saturday at 10.30"
          ],
          questions: [
            { n: 1, answer: ["dunleavy"] },
            { n: 2, answer: ["beacon"] },
            { n: 3, answer: ["906"] },
            { n: 4, answer: ["904417"] },
            { n: 5, answer: ["june"] },
            { n: 6, answer: ["60", "sixty"] },
            { n: 7, answer: ["4.50", "£4.50", "4.5", "£4.5"] },
            { n: 8, answer: ["150"] },
            { n: 9, answer: ["cinema"] },
            { n: 10, answer: ["passport"] }
          ]
        }
      ]
    },
    {
      number: 2,
      intro: "You will hear a radio presenter talking about a charity fun run that is taking place in the town next Sunday.",
      speakers: { P: { name: "Presenter", gender: "female" } },
      script: [
        { cue: "look", range: [11, 14] },
        { s: "P", t: "Now, if you've been into town this week you can't have missed the posters, because next Sunday is the Westbrook Fun Run, and this morning I've got all the details you need, whether you're running, walking or just coming along to cheer. It's the ninth year of the run, and it's become one of the biggest events in the town's calendar, with well over a thousand people taking part last year." },
        { s: "P", t: "First of all, what's new this year. A lot of people have been asking whether the route has changed, and the answer is no, it's exactly the same five kilometre course as last year, starting on High Street and finishing in Victoria Park. What has changed is the time. For the last eight years the run has started at two o'clock in the afternoon, but after the heat last July, when several runners needed treatment, the organisers have moved the whole event to the morning. So the main run now starts at half past nine, and the children's one kilometre run, which has been part of the event since the very beginning, follows at eleven." },
        { s: "P", t: "Registration. The easiest way is online, through the town council website, and that costs 12 pounds for adults and 5 pounds for children. Online registration closes on Friday at midnight. If you miss that, don't worry, you can still sign up on the morning itself at the Town Hall from eight o'clock, but it will cost you 15 pounds rather than 12. And I should say that the T-shirts, which everyone who registered online by last week will receive, have now all been allocated, so if you register on the day I'm afraid you won't get one. Everyone who finishes gets a medal, though." },
        { s: "P", t: "Now, where the money goes. In its first years the run raised money for the children's ward at Westbrook General Hospital, and two years ago it paid for the new playground in Victoria Park, which I know a lot of families are enjoying. This year the organising committee has chosen the Westbrook Youth Sports Club, which, as regular listeners will know, lost its clubhouse in a fire in February. Every penny from entry fees and sponsorship will go towards rebuilding it, so it's a cause very close to home." },
        { s: "P", t: "A word about getting there. The car parks around the Town Hall will be closed from six in the morning because the roads are shut, and please don't be tempted to use the supermarket car park on Bridge Street. It's for customers only and they will be clamping on the day, they've told us so. You don't need to turn up hours in advance either, twenty minutes before your start is plenty. The best advice is simply to leave the car at home and come on the bus. All the town bus services are free until midday on Sunday, which is a very generous gesture from the bus company, and they're putting on extra buses from the outlying villages." },
        { cue: "continue", range: [15, 20] },
        { s: "P", t: "Right, let me talk you round the map, which you can download from the council website. Westbrook Town Hall is at the bottom, with High Street running north from it up to the bridge over the river, which is at the top. Victoria Park is the big green area on the left of High Street, with the boating lake in the middle of it, and the church is on the right of High Street, about halfway up." },
        { s: "P", t: "The start line is not at the Town Hall itself, as people sometimes assume. It's a little way up High Street, on the left hand side of the road, directly opposite the church. That's where you need to gather by twenty past nine." },
        { s: "P", t: "If you've got a bag or a coat, there's a bag drop. That's in the car park beside the Town Hall, on the park side of the building, so to the left of it as you look at the map. Leave your things there before you walk up to the start, and collect them afterwards with your race number." },
        { s: "P", t: "From the start, the route goes north up High Street towards the river. Just before you reach the bridge there's the first aid tent, on the left hand side of the street, so if anyone has a problem in the first part of the run, that's where to go. There'll be a tent on the right as well, but that one's for the marshals." },
        { s: "P", t: "You then cross the bridge, and on the far bank of the river, straight ahead of you as you come off the bridge, there's a small stage where a local band will be playing for the whole morning. Give them a wave. The route loops round on the north bank and comes back over the same bridge." },
        { s: "P", t: "Once you're back on the south side you turn right into the park through the north entrance, and the route follows the main path round the boating lake. The water station is on the path just beside the lake, on its right hand side as you look at the map, so about halfway round the park." },
        { s: "P", t: "And finally the finish. After the lake, the route comes back to the park's main gate, the one at the corner where the park meets High Street, nearer the Town Hall end. The finish line is right there at the gate, and that's where you'll collect your medal. Good luck to everyone taking part, and I'll see you there." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [11, 14],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 11, text: "What is different about the fun run this year?", options: ["It follows a new route.", "It takes place in the morning.", "It includes a race for children."], answer: "B" },
            { n: 12, text: "People who register on the day of the run will", options: ["pay a higher fee.", "receive a free T-shirt.", "start in a separate group."], answer: "A" },
            { n: 13, text: "This year the money raised will be given to", options: ["a hospital ward.", "a park playground.", "a sports club."], answer: "C" },
            { n: 14, text: "The presenter advises people taking part to", options: ["park at the supermarket.", "arrive very early.", "travel by bus."], answer: "C" }
          ]
        },
        {
          type: "diagram",
          range: [15, 20],
          instructions: [
            "Label the map below.",
            "Write the correct letter, A-H, next to Questions 15-20."
          ],
          caption: "Westbrook Fun Run route",
          letterOptions: ["A", "B", "C", "D", "E", "F", "G", "H"],
          svg: "<svg viewBox='0 0 620 420' xmlns='http://www.w3.org/2000/svg' font-family='Arial' font-size='14'>" +
            "<rect x='20' y='20' width='580' height='380' fill='#f6f3ea' stroke='#555'/>" +
            "<path d='M20 70 Q90 58 160 70 T300 70 T440 70 T600 70' stroke='#7fa7c9' stroke-width='10' fill='none'/><text x='470' y='92' font-size='12' fill='#3b6a8f'>RIVER</text>" +
            "<rect x='290' y='56' width='40' height='28' fill='#d9d2c3' stroke='#555'/><text x='338' y='112' font-size='12'>bridge</text>" +
            "<rect x='290' y='84' width='40' height='290' fill='#e3dfd6' stroke='#999'/><text x='303' y='300' font-size='11' writing-mode='tb' fill='#333'>HIGH STREET</text>" +
            "<rect x='270' y='350' width='80' height='40' fill='#fff' stroke='#555'/><text x='277' y='374' font-size='12'>TOWN HALL</text>" +
            "<rect x='40' y='120' width='200' height='200' fill='#dfe8c8' stroke='#555'/><text x='60' y='140' font-size='12'>VICTORIA PARK</text>" +
            "<ellipse cx='120' cy='230' rx='45' ry='30' fill='#cfe3ee' stroke='#555'/><text x='88' y='234' font-size='11'>boating lake</text>" +
            "<rect x='380' y='200' width='60' height='50' fill='#fff' stroke='#555'/><text x='386' y='230' font-size='12'>CHURCH</text>" +
            "<text x='560' y='50' font-size='12'>N</text><line x1='566' y1='54' x2='566' y2='30' stroke='#333' stroke-width='2'/>" +
            "<rect x='244' y='204' width='44' height='40' fill='#fff' stroke='#555'/><text x='260' y='230' font-weight='bold'>A</text>" +
            "<rect x='176' y='210' width='44' height='40' fill='#fff' stroke='#555'/><text x='192' y='236' font-weight='bold'>B</text>" +
            "<rect x='340' y='96' width='44' height='40' fill='#fff' stroke='#555'/><text x='356' y='122' font-weight='bold'>C</text>" +
            "<rect x='236' y='96' width='44' height='40' fill='#fff' stroke='#555'/><text x='252' y='122' font-weight='bold'>D</text>" +
            "<rect x='244' y='290' width='44' height='40' fill='#fff' stroke='#555'/><text x='260' y='316' font-weight='bold'>E</text>" +
            "<rect x='210' y='350' width='50' height='40' fill='#fff' stroke='#555'/><text x='229' y='376' font-weight='bold'>F</text>" +
            "<rect x='460' y='200' width='44' height='40' fill='#fff' stroke='#555'/><text x='476' y='226' font-weight='bold'>G</text>" +
            "<rect x='300' y='22' width='44' height='30' fill='#fff' stroke='#555'/><text x='316' y='43' font-weight='bold'>H</text>" +
            "</svg>",
          questions: [
            { n: 15, text: "Start line", answer: "A" },
            { n: 16, text: "Bag drop", answer: "F" },
            { n: 17, text: "First aid tent", answer: "D" },
            { n: 18, text: "Band", answer: "H" },
            { n: 19, text: "Water station", answer: "B" },
            { n: 20, text: "Finish line", answer: "E" }
          ]
        }
      ]
    },
    {
      number: 3,
      intro: "You will hear a student called Isla discussing her case study of a small hotel's energy use with her tutor.",
      speakers: { T: { name: "Tutor", gender: "male" }, I: { name: "Isla", gender: "female" } },
      script: [
        { cue: "look", range: [21, 24] },
        { s: "T", t: "Come in, Isla. So, the energy case study. You've been working on the Harbour View Hotel, haven't you? Remind me how you ended up there, because I don't think it was on the original list of businesses." },
        { s: "I", t: "No, it wasn't. My first idea was the hotel where I worked last summer, because I already knew the building, but the manager wasn't keen on me looking at their bills. Then I was going to ask you to recommend somewhere. But before I did, the owner of the Harbour View contacted the department asking whether a student could help her cut her energy costs, and the office passed her email on to me. So it was luck, really." },
        { s: "T", t: "Luck is allowed. It's a good size for this kind of study, eighteen rooms, a restaurant, no pool. How did the data collection go?" },
        { s: "I", t: "Mixed. The staff were great, actually, far more helpful than I expected. The chef even kept a log of when he switched things on and off for a week. And the owner had kept every bill going back five years, so I had plenty of history. The real problem was the building itself. There's only one electricity meter for the whole place, so I couldn't separate the kitchen from the guest rooms from the laundry. I had to estimate the split by walking round with a plug-in meter and reading the labels on the equipment." },
        { s: "T", t: "That's a common limitation, and as long as you're honest about it in the method section, it's fine. What did you find? Anything you didn't expect?" },
        { s: "I", t: "Well, I expected heating to dominate in winter, and it does, no surprise there. What really surprised me was the baseline. I looked at the half-hourly readings for a night in January when there were only four guests in the building. At three in the morning the hotel was using nearly half as much electricity as it uses when it's full in August. Lights, fridges, pumps, standby on everything. The building never really switches off." },
        { s: "T", t: "That's a strong finding, and it should be at the centre of the report. Now, I've read your draft. The length is fine, don't cut it. And I like that you've costed the cheaper measures. What I think is missing is any comparison. How does the Harbour View perform against other hotels of a similar size? There are published figures for energy use per room per night. Without that, the reader can't tell whether this hotel is unusually wasteful or perfectly typical." },
        { s: "I", t: "Benchmarking. Yes, I can add that. I know where to find the figures." },
        { cue: "continue", range: [25, 30] },
        { s: "T", t: "Let's talk about what the owner is actually likely to do with your recommendations, because that's a question the examiners always ask." },
        { s: "I", t: "The big one would be replacing the boiler. It's over twenty years old. But she was honest with me, she just can't afford it this year, so that will have to wait." },
        { s: "T", t: "I'd agree, that's a long-term item. What about the rooms?" },
        { s: "I", t: "The key card switches, where the power in the room goes off when the guest takes the card out. She's already had a quote and she's going ahead in the spring. It's cheap and it pays back within a year." },
        { s: "T", t: "Good, that's realistic. I was going to suggest solar panels on the roof." },
        { s: "I", t: "I raised that. It's a listed building, so she'd need special permission, and she doesn't want the hassle. She said no quite firmly." },
        { s: "T", t: "Fair enough. And the staff?" },
        { s: "I", t: "That's the other thing she's definitely doing. She's asked me to run a short session for the staff next month on what to switch off and when. It costs nothing, and from what I saw it could save a lot." },
        { s: "T", t: "I think you're right, that and the key cards are the two things that will actually happen. Now, let's go through your area-by-area recommendations, briefly, because I want to make sure each one is justified. The kitchen first." },
        { s: "I", t: "The equipment's actually fine, the fridges are new and efficient. The problem is habit. The ovens and the grill are all switched on at six in the morning, when breakfast doesn't start until half past seven, and they stay on until the kitchen closes. So my recommendation is simply that the staff change when they switch things on and off. No new equipment needed." },
        { s: "T", t: "Agreed. The corridors and the public areas?" },
        { s: "I", t: "The lights there are on twenty-four hours a day, even at three in the morning when nobody's about. The bulbs are already low-energy, so I've recommended fitting movement sensors so the lights only come on when someone's there." },
        { s: "T", t: "Sensible. The laundry?" },
        { s: "I", t: "The machines are big and old, but they're used efficiently, always full loads. The thing is, they run in the afternoon, when the hotel is on its most expensive electricity tariff. If the washing were done after eleven at night, on the cheap rate, the same machines would cost about a third less to run. So it's a change of timing, not of equipment." },
        { s: "T", t: "And the hot water?" },
        { s: "I", t: "That's the one I'm least sure about. I think a lot is being lost from the pipes and the tank, but with a single meter I honestly can't prove it. I've recommended that she has a separate meter fitted to the hot water system for a month before anything is spent on it." },
        { s: "T", t: "That's the right answer. Say exactly that in the report. Get me the revised draft with the benchmarking by the end of the month." }
      ],
      questionGroups: [
        {
          type: "mcq",
          range: [21, 24],
          instructions: ["Choose the correct letter, A, B or C."],
          questions: [
            { n: 21, text: "How did Isla come to study the Harbour View Hotel?", options: ["She had worked there the previous summer.", "Its owner asked the department for help.", "Her tutor recommended it to her."], answer: "B" },
            { n: 22, text: "What was Isla's main difficulty in collecting data?", options: ["The hotel had only one meter.", "The staff were unwilling to help.", "The bills covered too short a period."], answer: "A" },
            { n: 23, text: "What surprised Isla most about her results?", options: ["the amount of energy used for heating in winter", "the amount of energy used when the hotel was almost empty", "the difference between summer and winter use"], answer: "B" },
            { n: 24, text: "The tutor thinks Isla's report needs", options: ["a comparison with similar hotels.", "a shorter discussion section.", "more detail on low-cost measures."], answer: "A" }
          ]
        },
        {
          type: "mcq-multi",
          range: [25, 26],
          select: 2,
          instructions: ["Choose TWO letters, A-E."],
          stem: "Which TWO measures do Isla and her tutor agree the hotel owner is likely to take?",
          options: [
            "replacing the boiler",
            "fitting key card switches in the rooms",
            "buying new laundry machines",
            "installing solar panels",
            "training the staff"
          ],
          questions: [{ n: 25 }, { n: 26 }],
          answer: ["B", "E"]
        },
        {
          type: "matchfeatures",
          range: [27, 30],
          instructions: [
            "What does Isla recommend for each area of the hotel's energy use?",
            "Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 27-30."
          ],
          optionsTitle: "Recommendations",
          options: [
            { letter: "A", text: "Replace the existing equipment." },
            { letter: "B", text: "Change the time of day when it is used." },
            { letter: "C", text: "Install automatic controls." },
            { letter: "D", text: "Make no change at present." },
            { letter: "E", text: "Collect more information first." },
            { letter: "F", text: "Change the way staff operate it." }
          ],
          questions: [
            { n: 27, text: "Kitchen", answer: "F" },
            { n: 28, text: "Corridors and public areas", answer: "C" },
            { n: 29, text: "Laundry", answer: "B" },
            { n: 30, text: "Hot water", answer: "E" }
          ]
        }
      ]
    },
    {
      number: 4,
      intro: "You will hear part of a lecture about the history of paper money.",
      speakers: { L: { name: "Lecturer", gender: "female" } },
      script: [
        { cue: "look", range: [31, 40] },
        { s: "L", t: "Good afternoon. Today I want to trace the history of an object so ordinary that most of us never think about it, and which some of you may already have stopped carrying: the banknote. A banknote is a strange thing. It is a piece of paper, or now plastic, with almost no value of its own, which we accept in exchange for things of real value because we believe that everyone else will accept it in turn. The whole story of paper money is a story about that belief, and about what happens when it breaks down." },
        { s: "L", t: "The story begins in China. By the time of the Tang dynasty, around the eighth century, Chinese trade had grown to the point where the coinage was becoming a burden. Coins were small and of low value, and a merchant buying a cartload of tea might need thousands of them, threaded on strings and weighing more than the goods he was buying. So merchants developed a solution. A trader setting out on a long journey would leave his heavy coins with a trusted agent in his home city, and in return he was given a certificate recording the sum. At the other end of the journey, an associate of the agent would pay out the coins on presentation of the paper. The document itself soon began to change hands as a form of payment, and the Chinese called it flying money, because it could travel so much more easily than coins." },
        { s: "L", t: "The step from private certificates to true government currency was taken in the province of Sichuan in the eleventh century, under the Song dynasty. Sichuan had a particular problem. Copper was scarce there, so the local coins were made of iron, which is heavier still and worth far less, so that a modest purchase needed a sack of coins. First a group of merchants and then the provincial government began to issue printed notes, backed by reserves of coin, and the idea spread across the empire. The Venetian traveller Marco Polo, who visited China two centuries later, described with astonishment a system in which the emperor's paper was accepted everywhere and anyone who refused it was punished." },
        { s: "L", t: "But Marco Polo was watching a system in its final phase. The Mongol rulers he served had discovered that a government which can print money is tempted to print more of it, especially to pay for wars. They issued far more paper than their reserves could support, and the inevitable result was inflation. Prices rose until the notes were nearly worthless, and by the fifteenth century China had abandoned paper money altogether and returned to silver. It would be several hundred years before the country tried again." },
        { s: "L", t: "Europe came to paper money late and, at first, by accident. The first European banknotes were issued in Sweden in 1661. Sweden's currency at that time was based on copper, of which the country had vast mines, but copper is a cheap metal, and a large sum had to be made up of enormous rectangular plates, some weighing nearly twenty kilograms. Nobody could carry them about, so the Stockholm bank began issuing paper receipts for plates held in its vaults, and the receipts circulated instead. In England the Bank of England was founded in 1694, and it too issued notes, though for a long time they were not printed at all. Each note was written out by hand by a clerk, for whatever sum the customer had deposited, and signed by a cashier. Fully printed notes for fixed amounts did not appear until the middle of the nineteenth century." },
        { s: "L", t: "What made these notes acceptable? Not the paper, obviously, but the promise written on it. A Bank of England note stated that the Bank would exchange it, on demand, for gold, and for most of the next two hundred years it did exactly that. The note was valuable because the promise was believed. And where there is a promise worth believing, there is someone trying to imitate it. Forgery followed paper money from the very beginning. In Britain the authorities took it extraordinarily seriously: for more than a century, forging a banknote was punishable by death, and hundreds of people were executed for it. Harsh punishment did not stop the forgers, however, and the banks turned instead to design. The most important defence was the paper itself, made to a secret recipe and carrying a watermark that could be seen when the note was held up to the light. To this were added intricate engraving, serial numbers and special inks. The technical race between issuers and forgers has never stopped. The most significant recent move came in 1988, when Australia became the first country to print its notes on plastic rather than paper, which lasts longer and allows transparent windows that are extremely difficult to copy." },
        { s: "L", t: "Which brings us to the present, when the banknote itself may be disappearing. In several countries fewer than one payment in ten is now made in cash, and some shops no longer accept it at all. Cards, phones and transfers have taken over, and a number of central banks are studying digital currencies of their own. Yet cash has not vanished, and surveys suggest why. People value it, above all, for the privacy it gives: a note changes hands without leaving any record of who paid whom. It also works when the electricity fails and the network is down. Whether that is enough to keep it alive is a question we will come back to at the end of the course." }
      ],
      questionGroups: [
        {
          type: "notes",
          range: [31, 40],
          instructions: [
            "Complete the notes below.",
            "Write ONE WORD ONLY for each answer."
          ],
          notesTitle: "The history of paper money",
          lines: [
            "China",
            "• Tang dynasty: a merchant left his coins with an agent and received a [[31]] in exchange",
            "• Sichuan, 11th century: the local coinage was [[32]], which was very heavy, so printed notes were introduced",
            "• Mongol period: too much paper was issued, causing [[33]]",
            "Europe",
            "• Sweden, 1661: notes replaced heavy plates made of [[34]]",
            "• Bank of England: early notes were written by [[35]]",
            "Trust and forgery",
            "• a Bank of England note promised the holder [[36]] on demand",
            "• Britain: forgers could be punished by [[37]]",
            "• defences: a [[38]] in the paper, engraving, serial numbers, inks",
            "• 1988: Australia introduced notes made of [[39]]",
            "Today",
            "• cash still valued mainly for [[40]]; also works without electricity"
          ],
          questions: [
            { n: 31, answer: ["certificate"] },
            { n: 32, answer: ["iron"] },
            { n: 33, answer: ["inflation"] },
            { n: 34, answer: ["copper"] },
            { n: 35, answer: ["hand"] },
            { n: 36, answer: ["gold"] },
            { n: 37, answer: ["death"] },
            { n: 38, answer: ["watermark"] },
            { n: 39, answer: ["plastic"] },
            { n: 40, answer: ["privacy"] }
          ]
        }
      ]
    }
  ]
});
