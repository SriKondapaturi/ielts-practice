window.MODEL_ANSWERS = window.MODEL_ANSWERS || {};
Object.assign(window.MODEL_ANSWERS, {
  "W1:T1": {
    words: 200,
    plan: [
      "Intro: paraphrase (percentage of households with access -> proportion of homes with a connection; graph -> line graph).",
      "Overview: all four rose; A and B almost level by 2020 and slowing after 2010; D far behind throughout.",
      "Details 1: A and B (the leaders): start, 2010, finish.",
      "Details 2: C and D (the followers): slow start, faster after 2010, gap at the end."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The line graph illustrates the proportion of homes with an internet connection in four countries from 2000 to 2020.",
        note: "One sentence. Each part of the question is swapped for a direct synonym (shows -> illustrates, percentage -> proportion, households -> homes, access to the internet -> an internet connection) and the dates are kept.",
        steal: ["the proportion of homes with", "from 2000 to 2020"]
      },
      {
        label: "Overview",
        text: "Overall, internet access rose in all four countries over the period, and Countries A and B finished at almost the same level. Growth in these two slowed after 2010, whereas Country D remained far behind throughout.",
        note: "Starts with 'Overall,' and gives three key features (everything rose, A and B converged, D stayed lowest) with no figures. Dates are allowed.",
        steal: ["finished at almost the same level", "remained far behind the others throughout"]
      },
      {
        label: "Details 1",
        text: "In 2000, Country A had the highest figure, at just under 40% of households, while Country B stood at just over 20%. Both then rose steeply, and by 2010 the proportions had reached almost 80% and 70% respectively. After this, growth slowed, and the two countries ended the period at just over 90% each.",
        note: "The two big countries are grouped together. Every sentence carries data, and because the values are read from a graph they are approximated ('just under 40%', 'almost 80%').",
        steal: ["had the highest figure, at just under", "ended the period at just over"]
      },
      {
        label: "Details 2",
        text: "Countries C and D began much lower, at around 5% and only about 1% respectively. Country C's figure was still below a third of households in 2010, but then climbed sharply to around 55% in 2015 and almost 75% in 2020. Country D was slower: fewer than 10% of its homes were online in 2010, and although this roughly doubled every five years afterwards, it was still just under 50% in 2020. As a result, the gap between the highest and lowest country was slightly wider in 2020 than in 2000.",
        note: "The two smaller countries are compared with each other and then linked back to the leaders in the final sentence, which is a comparison the question asks for.",
        steal: ["roughly doubled every five years", "the gap between the highest and lowest"]
      }
    ],
    why: {
      TA: "Covers all four lines, selects the key features (universal growth, convergence of A and B, D lagging) and supports them with accurate approximated figures; the overview is clear and separate.",
      CC: "Logical grouping (leaders, then followers), a clear overview before the detail, and natural linking ('Both then', 'After this', 'As a result') with no mechanical connectors.",
      LR: "Precise trend language ('rose steeply', 'growth slowed', 'climbed sharply', 'lagged') and varied ways of giving figures ('stood at', 'had reached', 'ended the period at').",
      GRA: "Mix of simple, compound and complex sentences, correct past simple and past perfect ('had reached'), concessive clauses ('although this roughly doubled') and error-free punctuation."
    }
  },

  "W2:T1": {
    words: 190,
    plan: [
      "Intro: paraphrase (average number of hours per week -> how many hours each week; unpaid housework -> unpaid household tasks).",
      "Overview: women do more everywhere; gap widest in Turkey and Japan, narrowest in Sweden.",
      "Details 1: the three countries with the biggest gaps (Turkey, Japan, Italy).",
      "Details 2: the two more balanced countries (Sweden, Canada)."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The bar chart compares how many hours each week men and women in five countries spent on unpaid household tasks in 2021.",
        note: "One sentence. 'Compares' suits a chart with two groups side by side. The year is kept and nothing is added.",
        steal: ["The bar chart compares how many", "spent on unpaid household tasks"]
      },
      {
        label: "Overview",
        text: "Overall, women did considerably more housework than men in every country. The gender gap was widest in Turkey and Japan and narrowest in Sweden, where men contributed the most.",
        note: "Two sentences, three features, no numbers. The overview names the pattern (women do more) and the extremes (Turkey and Japan versus Sweden), which then decide how the two details paragraphs are grouped.",
        steal: ["The gender gap was widest in", "contributed the most"]
      },
      {
        label: "Details 1",
        text: "Turkish women spent the most time on housework, at around 31 hours a week, compared with only about 7 hours for Turkish men. The pattern in Japan was similar: women there did roughly 24 hours a week, while Japanese men did the least of any group, at around 5 hours. Italian women also did a great deal, at approximately 29 hours, whereas Italian men averaged just under 10.",
        note: "Three sentences, one country each, always giving the woman's figure and then the man's so the gap is visible. Bar values are approximated with 'around', 'roughly', 'approximately', 'just under'.",
        steal: ["compared with only about", "did the least of any group, at around"]
      },
      {
        label: "Details 2",
        text: "The two remaining countries showed a more balanced division of labour. Swedish men did the most housework of any men, at around 15 hours a week, while Swedish women did the least of any women, at about 20 hours. Canada was close behind, with men spending roughly 14 hours and women 22 hours on unpaid work. Even so, in no country did men's contribution come close to matching that of women.",
        note: "The first sentence introduces the group, the next two give the data, and the last sentence makes the final comparison the question asks for without repeating the overview word for word.",
        steal: ["a more balanced division of labour", "in no country did men's contribution come close to"]
      }
    ],
    why: {
      TA: "All ten bars are covered through sensible grouping, the overview states the main pattern and the extremes, and every figure is a fair reading of the chart.",
      CC: "Grouping by size of gap gives each paragraph a clear purpose; reference words ('there', 'the two remaining countries') and contrast links ('while', 'whereas', 'Even so') hold it together.",
      LR: "Collocations such as 'division of labour', 'contributed the most', 'close behind', plus varied approximation language, with no repetition of 'spent' in every sentence.",
      GRA: "Comparative structures ('the most of any men', 'the least of any women'), inversion for emphasis ('in no country did'), and accurate past simple throughout."
    }
  },

  "W3:T1": {
    words: 194,
    plan: [
      "Intro: paraphrase (shows -> illustrates; how recycled paper is produced -> how recycled paper is made).",
      "Overview: man-made, linear, ten stages, start = collection, end = delivery, water reused.",
      "Details 1: stages 1-5 (collection, sorting, pulping, screening, de-inking).",
      "Details 2: stages 6-10 (bleaching and new fibre, paper machine and water loop, rollers, cutting and packaging, delivery)."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The diagram illustrates how recycled paper is made.",
        note: "One short sentence is enough for a process. 'Produced' becomes 'made'; nothing else needs changing.",
        steal: ["The diagram illustrates how"]
      },
      {
        label: "Overview",
        text: "Overall, this is a man-made, linear process consisting of ten main stages. It begins with the collection of waste paper and ends with finished paper being delivered to shops and printers, while water from the paper machine is cleaned and reused at the pulping stage.",
        note: "For a process the overview gives the number of stages, whether it is natural or man-made, linear or cyclical, where it starts and ends, and any loop. No step details here.",
        steal: ["a man-made, linear process consisting of", "It begins with ... and ends with"]
      },
      {
        label: "Details 1",
        text: "In the first stage, waste paper is collected from homes and offices and sorted by type, with any plastic and metal removed. The sorted paper is placed in a pulper, where it is mixed with water and shredded into pulp. Next, the pulp is screened so that staples and glue are filtered out. Following this, it is de-inked: air bubbles are passed through the pulp and lift the ink to the surface.",
        note: "Five stages in four sentences, each in the passive because the process is man-made. Sequencers ('In the first stage', 'Next', 'Following this') mark the order, and the box labels are expanded into full clauses.",
        steal: ["is placed in a pulper, where it is", "so that ... are filtered out"]
      },
      {
        label: "Details 2",
        text: "The clean pulp may then be bleached, although this step is optional, before it is mixed with 10% new fibre. At the paper machine, the pulp is spread on a mesh and the water is drained away, cleaned and returned to the pulper. The wet sheet is then dried and pressed by heated rollers. Finally, the large rolls are cut into sheets, packaged and delivered to shops and printers.",
        note: "The optional bleaching step and the water loop are both mentioned, because leaving out a labelled feature costs Task Achievement. The paragraph ends where the diagram ends.",
        steal: ["although this step is optional", "is drained away"]
      }
    ],
    why: {
      TA: "Every stage on the diagram, the optional step and the water-recycling loop are reported, and the overview gives the number of stages, start, end and the loop.",
      CC: "Strict chronological order, clear sequencing language, two balanced halves (preparation and cleaning, then forming and finishing).",
      LR: "Process vocabulary used accurately ('shredded into pulp', 'filtered out', 'drained away', 'pressed by heated rollers') and the labels are rephrased rather than copied as fragments.",
      GRA: "Consistent present simple passive, relative clauses ('where it is mixed'), a concessive clause ('although this step is optional') and accurate punctuation around the colon and lists."
    }
  },

  "W4:T1": {
    words: 197,
    plan: [
      "Intro: paraphrase (show -> show how ... has changed; 1995 and today -> between 1995 and the present day).",
      "Overview: farming village -> tourist destination; farmland replaced, housing grown, seafront developed; sea, beach, road, river, woodland unchanged.",
      "Details 1: west of the road and the seafront (farmland -> hotel and car park; woodland kept; pier extended; marina).",
      "Details 2: east of the road (4 -> 6 houses; shop -> restaurants and shops; new bridge over the river)."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The two maps show how the village of Seaview has changed between 1995 and the present day.",
        note: "One sentence. 'Today' becomes 'the present day' and the two dates give you the tense for the whole answer: present perfect for past-to-now changes.",
        steal: ["show how ... has changed between ... and the present day"]
      },
      {
        label: "Overview",
        text: "Overall, Seaview has been transformed from a small farming village into a tourist destination. Although the sea, beach, main road, river and woodland remain, the farmland has given way to visitor facilities, more houses have been built and the seafront has been developed.",
        note: "For a map the overview says what the place has become, which big things have changed and what has stayed the same. Specific buildings are saved for the details paragraphs.",
        steal: ["has been transformed from ... into", "has given way to"]
      },
      {
        label: "Details 1",
        text: "In 1995, the land to the west of the main road was farmland, but this has since been replaced by a hotel in the north and a car park to the south of it. The woodland in the south-west corner, however, has been left untouched. Along the seafront, the small pier has been extended further into the sea, and a marina has been built beside it, close to the beach.",
        note: "Everything on the western side and the coast in one paragraph. Each sentence names a location (to the west of, in the north, south-west corner, along the seafront) and the change, using passive verbs for man-made changes.",
        steal: ["have since been replaced by", "has been left untouched"]
      },
      {
        label: "Details 2",
        text: "On the opposite side of the road, the number of houses has risen from four to six. To the south of these, the single shop of 1995 has been converted into a larger row of restaurants and shops. The river, along the eastern edge of the village, is now crossed by a new bridge in the south-east, while the road itself follows the same route as before.",
        note: "The eastern side is treated in the same order as the west: buildings from north to south, then the river. The final clause reminds the examiner of something that has not changed.",
        steal: ["On the opposite side of the road", "has been converted into"]
      }
    ],
    why: {
      TA: "Every change on the map (hotel, car park, extra houses, restaurants and shops, extended pier, marina, bridge) is reported, and the unchanged features are named in the overview and details.",
      CC: "Organised by area (west and coast, then east), with each sentence anchored by a location phrase, so the reader can follow the map without looking at it.",
      LR: "A good range of map verbs ('transformed', 'replaced', 'extended', 'converted', 'left untouched') and compass and position language ('to the south of', 'along the seafront', 'on the opposite side').",
      GRA: "Present perfect passive used consistently and correctly, contrasted with past simple for 1995 ('was farmland'), plus concessive and contrast clauses ('Although', 'however', 'while')."
    }
  },

  "W5:T1": {
    words: 199,
    plan: [
      "Intro: paraphrase (percentage -> proportion; population aged 65 and over -> people aged 65 or older; projection -> forecast).",
      "Overview: rose in four of five countries and expected to keep rising; Japan and Italy oldest; Nigeria almost unchanged.",
      "Details 1: the fast-ageing pair (Japan, Italy) with exact table figures.",
      "Details 2: the United States, Brazil (catching up) and Nigeria (the exception)."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The table shows the proportion of people aged 65 or older in five countries in 1990 and 2020, with a forecast for 2050.",
        note: "One sentence. The three years are all kept, and 'projection' becomes 'forecast' so that you can use 'projected' later without repeating the question.",
        steal: ["with a forecast for"]
      },
      {
        label: "Overview",
        text: "Overall, the share of older people rose in four of the five countries and is expected to keep rising to 2050. Japan and Italy have the oldest populations by a clear margin, whereas Nigeria's figure is forecast to stay almost unchanged.",
        note: "The overview groups the countries into fast-ageing, moderate and young without quoting a number. 'Is expected to' signals that 2050 is a projection, not a fact.",
        steal: ["is expected to keep rising", "by a clear margin"]
      },
      {
        label: "Details 1",
        text: "Japan saw the largest increase: 12% of its population was aged 65 and over in 1990, but this had more than doubled to 29% by 2020 and is projected to reach 38% in 2050. Italy began with the highest figure, 15%, and rose to 23% in 2020; by 2050, over a third of Italians (35%) are expected to be in this age group.",
        note: "Table figures are quoted exactly, never approximated. Each country gets one long sentence covering all three years, with the 2050 figure always marked as a projection.",
        steal: ["had more than doubled to", "is projected to reach"]
      },
      {
        label: "Details 2",
        text: "The United States also started at 12%, but grew far more slowly, reaching 17% in 2020 and a projected 22% in 2050. Brazil was much younger in 1990, at only 4%, yet this rose to 10% by 2020 and is forecast to hit 23% in 2050, just above the American figure. Nigeria is the exception: its figure stayed at 3% in both years and is expected to be just 4% in 2050.",
        note: "The three remaining countries are compared with each other and with Japan ('also started at 12%') and the United States ('just above the American figure'). Nigeria is kept for last as the exception.",
        steal: ["grew far more slowly", "is the exception"]
      }
    ],
    why: {
      TA: "All fifteen cells are used or grouped, the overview identifies the trend and the exception, and projections are consistently labelled as such.",
      CC: "Countries are grouped by speed of ageing rather than listed in table order, and comparisons across groups ('also started at 12%', 'just above the American figure') link the two paragraphs.",
      LR: "Varied verbs for change ('saw', 'more than doubled', 'reaching', 'hit', 'stayed at') and precise future language ('projected', 'forecast', 'expected').",
      GRA: "Correct past simple, past perfect ('had more than doubled') and future passive forms for projections; colons and semicolons used accurately."
    }
  },

  "W6:T1": {
    words: 177,
    plan: [
      "Intro: paraphrase (percentage of average household spending -> proportion of the average household budget; categories -> types of spending).",
      "Overview: housing replaced food as the biggest category; leisure grew; food, clothing, other fell; transport unchanged.",
      "Details 1: the categories that rose or held (housing, leisure, transport).",
      "Details 2: the categories that fell (food, clothing, other) plus a combined comparison."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The pie charts compare the proportion of the average household budget that went on six types of spending in one country in 1995 and 2020.",
        note: "One sentence. 'Budget' and 'went on' are natural ways to paraphrase 'spending' without repeating it twice.",
        steal: ["the proportion of the average household budget that went on"]
      },
      {
        label: "Overview",
        text: "Overall, housing replaced food as the largest category of spending over the period, and the share devoted to leisure also grew. By contrast, the proportions going on food, clothing and other items fell, while transport was almost unchanged.",
        note: "The overview names the change in rank (housing overtook food) and sorts the six categories into risers, fallers and stable, with no figures.",
        steal: ["replaced ... as the largest category", "the share devoted to"]
      },
      {
        label: "Details 1",
        text: "In 1995, housing accounted for 22% of household spending, but by 2020 this had risen to 34%, making it by far the biggest item. Leisure spending almost doubled over the same period, from 10% to 18%. Transport, meanwhile, took a very similar share in both years, at 14% and then 15%.",
        note: "Three sentences, three categories, with the two figures for each. Pie slices are labelled on the chart, so exact figures are fine here.",
        steal: ["accounted for", "took a very similar share in both years"]
      },
      {
        label: "Details 2",
        text: "Food was the largest category in 1995, at 28% of the budget, yet by 2020 its share had dropped to 17%, which was half that of housing. The proportion spent on clothing halved from 12% to 6%, and the 'other' category also declined, from 14% to 10%. Together, food and clothing made up 40% of spending in 1995 but only 23% in 2020.",
        note: "The falling categories. The last sentence adds up two slices to make a comparison the examiner cannot read straight off the chart, which shows you are analysing rather than listing.",
        steal: ["its share had dropped to", "made up ... of spending"]
      }
    ],
    why: {
      TA: "All six categories in both years are covered, the overview gives the main shift (from food to housing and leisure) and the figures match the charts exactly.",
      CC: "Clear split between categories that rose and those that fell, with a combined comparison to finish; linking is varied ('By contrast', 'meanwhile', 'yet', 'Together').",
      LR: "Proportion language is varied ('accounted for', 'took a share', 'made up', 'devoted to') and change verbs are precise ('almost doubled', 'halved', 'declined').",
      GRA: "Past simple and past perfect used correctly for a 1995-to-2020 comparison, a participle clause ('making it by far the biggest item') and a relative clause ('which was half that of housing')."
    }
  },

  "W7:T1": {
    words: 187,
    plan: [
      "Intro: paraphrase (number of cars per 1,000 people -> car ownership per 1,000 residents; percentage of journeys -> proportion of trips).",
      "Overview: car ownership almost doubled then levelled off; public transport fell to a low in 2010 then partly recovered.",
      "Details 1: the bars (cars) decade by decade.",
      "Details 2: the line (public transport) decade by decade, linked to the cars."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The chart gives information about car ownership per 1,000 residents and the proportion of trips made on public transport in a European city from 1990 to 2020.",
        note: "One sentence covering both data sets. Because they have different units, the introduction names each one separately rather than merging them.",
        steal: ["gives information about ... and ..."]
      },
      {
        label: "Overview",
        text: "Overall, car ownership almost doubled over the thirty years, although it levelled off after 2010. Use of public transport moved in the opposite direction for the first twenty years, falling to its lowest point in 2010 before partially recovering by 2020.",
        note: "One sentence per data set, then the relationship between them ('moved in the opposite direction'). 'Almost doubled' describes the trend without quoting a figure.",
        steal: ["levelled off after", "moved in the opposite direction"]
      },
      {
        label: "Details 1",
        text: "In 1990, there were 180 cars for every 1,000 people in the city. This figure rose steadily, by roughly 80 each decade, to 260 in 2000 and 340 in 2010. Between 2010 and 2020, however, growth almost stopped, and the number of cars reached only 350 per 1,000 people at the end of the period.",
        note: "The bars are labelled with their values, so exact figures are safe. The second sentence states the rate of change, not just the end points.",
        steal: ["rose steadily, by roughly ... each decade", "growth almost stopped"]
      },
      {
        label: "Details 2",
        text: "Public transport was used for 38% of journeys in 1990, but as car ownership increased, this share fell to 29% in 2000 and then to 24% in 2010. Over the final decade the trend reversed: despite the number of cars barely changing, the proportion of journeys by public transport climbed to 31% in 2020. This was still seven percentage points below the 1990 level.",
        note: "The line is described in the same decade order and tied back to the bars ('as car ownership increased', 'despite the number of cars barely changing'), which is the comparison the question wants.",
        steal: ["the trend reversed", "seven percentage points below"]
      }
    ],
    why: {
      TA: "Both data sets are fully reported with correct figures, the overview captures the inverse relationship and the partial recovery, and the final comparison with 1990 adds insight.",
      CC: "Each paragraph follows the same chronological route, and the second explicitly links public transport to car ownership, so the two halves read as one description.",
      LR: "Appropriate terms for each unit ('cars for every 1,000 people', 'share of journeys', 'percentage points') and natural trend verbs ('levelled off', 'reversed', 'climbed').",
      GRA: "Complex sentences with 'as', 'despite' and 'although', correct past simple, and accurate punctuation including a colon to introduce the reversal."
    }
  },

  "W8:T1": {
    words: 197,
    plan: [
      "Intro: paraphrase (how electricity is generated at a hydroelectric power station -> the way in which a hydroelectric power station produces electricity).",
      "Overview: man-made, seven stages, starts with water filling the reservoir, two outcomes: electricity to users, water back to the river.",
      "Details 1: water side (reservoir, dam, intake gate, penstock, turbine).",
      "Details 2: electricity side (shaft, generator, transformer, pylons) and the water returned downstream."
    ],
    paras: [
      {
        label: "Introduction",
        text: "The diagram illustrates the way in which a hydroelectric power station produces electricity.",
        note: "One sentence. 'How ... is generated' becomes 'the way in which ... produces'; the technical name of the station is kept because it has no synonym.",
        steal: ["illustrates the way in which"]
      },
      {
        label: "Overview",
        text: "Overall, this is a man-made process with seven main stages, in which water stored behind a dam is used to drive a turbine and a generator. It begins with river water and rain collecting in a reservoir and has two end products: electricity delivered to homes and factories, and water that is returned to the river.",
        note: "Number of stages, man-made, the start point and the two end points. Mentioning the returned water here shows you have read the whole diagram.",
        steal: ["is used to drive", "has two end products"]
      },
      {
        label: "Details 1",
        text: "At the start of the process, water from the river, together with rainfall, fills a large reservoir, which is held back by a dam. An intake gate in the dam is opened to release this water into the penstock, a wide pipe that carries it steeply downwards. At the bottom of the penstock, the flow of water turns a turbine.",
        note: "The water's journey from reservoir to turbine. The natural steps (rain filling the reservoir, water turning the turbine) are in the active voice; the man-made control step (the gate is opened) is in the passive.",
        steal: ["is held back by", "is opened to release"]
      },
      {
        label: "Details 2",
        text: "The turbine is connected by a shaft to a generator, so as the turbine spins, electricity is produced. This electricity is then passed to a transformer, where its voltage is raised, before being carried by pylons to homes and factories. Meanwhile, the water that has passed through the turbine is not wasted: it flows out of the station and is returned to the river downstream of the dam.",
        note: "The electrical side in order, then the water loop. Each label on the diagram (shaft, generator, transformer, voltage raised, pylons, downstream) appears once in a full clause.",
        steal: ["is connected by ... to", "is returned to the river downstream"]
      }
    ],
    why: {
      TA: "Every labelled component and both outputs are described in sequence, the overview counts the stages and names start and end points, and nothing is claimed that the diagram does not show.",
      CC: "Water first, then electricity, then the water return; sequencers ('At the start', 'then', 'before', 'Meanwhile') and reference ('this water', 'This electricity') keep the chain clear.",
      LR: "Accurate technical nouns taken from the diagram ('intake gate', 'penstock', 'transformer', 'pylons') combined with the right verbs ('held back', 'release', 'spins', 'raised').",
      GRA: "Appropriate mix of passive for man-made steps and active for natural ones, relative clauses ('which is held back', 'where its voltage is raised') and a correctly used colon."
    }
  }
});
