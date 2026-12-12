// Task 1 workbook: the IELTS Advantage "Writing Task 1 Academic Workbook" (Chris Pell), licensed copy, rebuilt for the page.
// Method, word list and eight practices with their guided tasks, answer keys and model answers. Figures redrawn from the workbook data.
(function () {
  const { lineGraph, barChart, pieChart, box, arrow, arrowDef, F } = window.T1;

  // ---------- The method ----------
  const METHOD = {
    paragraphs: [
      ["Introduction", "1 sentence", "Paraphrases the question statement"],
      ["Overview", "2 sentences", "Starts with \"Overall,\" and gives 2–4 key features, with no figures (dates are fine)"],
      ["Details 1", "3–4 sentences", "Describes key features in detail, with data in every sentence"],
      ["Details 2", "3–4 sentences", "Describes the remaining key features in detail, with data in every sentence"]
    ],
    paragraphsNote: "Leave a blank line between paragraphs, write 150–200 words, and never write a conclusion. For a process or a map, the details describe the stages or the changes instead of data.",
    steps: ["Analyse the question", "Find the key features", "Write the introduction", "Write the overview", "Write the details"],
    minutes: [["5 min", "Understand and plan"], ["12 min", "Write"], ["3 min", "Check"]],
    minutesNote: "Spend 5 minutes understanding and planning, 12 minutes writing and 3 minutes checking. On test day, do Task 2 first: it is worth twice as much.",
    killers: [
      ["A conclusion", "Task 1 needs an overview, not a conclusion."],
      ["Opinions and reasons", "Say what you see, not why it happened."],
      ["Describing everything", "Select the main features."],
      ["Data in the overview", "Figures go in the details."],
      ["Words you don't 100% know", "Simple and correct beats fancy and wrong."],
      ["Under 150 words", "Aim for 150–200."]
    ],
    types: ["Line graph", "Bar chart", "Pie chart", "Table", "Two or more charts", "Process", "Map"],
    checklist: ["Introduction: one sentence that paraphrases the question, with the dates", "Overview: starts with \"Overall,\" and has no figures", "Only the key features", "Data accurate, with data in every details sentence", "Four clear paragraphs, with a blank line between them", "150–200 words", "Grammar and spelling checked"],
    habits: ["Practise slowly first, then in 20 minutes.", "Do the overview drill: write only overviews and compare them with official model answers.", "Build your paraphrase bank: the same words come up again and again.", "Check each answer the next day, with fresh eyes.", "Use official practice tests only: Cambridge, British Council and IDP."]
  };

  // ---------- The Task 1 word list ----------
  const WORDS = {
    intro: "You need about 20 words, not 200. Pick 2–3 from each list, learn them 100%, and use them accurately.",
    updown: { head: ["Direction", "Verbs", "Nouns"], rows: [["Going up", "rise, increase, grow, climb, jump, rocket", "a rise, an increase, growth, a surge, a jump"], ["Going down", "fall, decrease, decline, drop, go down, plummet, plunge", "a fall, a decrease, a decline, a drop, a dip, a slump"], ["Up and down", "fluctuate", "a fluctuation, a variation"]], note: "No change: remain stable · stay the same · hover between 50% and 55%. Highest point: reach a peak · peak at. Verbs change with the tense: rise → rose → risen, grow → grew → grown, fall → fell → fallen." },
    size: { head: ["Size or speed", "Adjectives", "Adverbs"], rows: [["Big or fast", "sharp, dramatic, steep, considerable, rapid", "sharply, dramatically, steeply, considerably, rapidly"], ["Small or slow", "slight, gradual, modest", "slightly, gradually, modestly"]], note: "Be careful with two words. \"Significant\" means important, not always big. \"Steady\" means at an even rate, and a steady change can be big or small." },
    approx: { words: ["around", "about", "approximately", "roughly", "just over", "just under", "nearly", "almost"], note: "When you read a value off a graph, approximate: write \"just over 70%\", not \"72.3%\". When a table prints the exact figure, use it." },
    trends: { title: "Two structures for trends (overview)", head: ["Structure", "Example"], rows: [["There + be + adjective + noun + in + noun phrase", "There was a dramatic rise in the use of streaming."], ["Noun phrase + verb + adverb", "The use of streaming rose dramatically."]] },
    change: { title: "Three ways to describe change (details)", head: ["Way", "Example"], rows: [["Noun phrase + verb + adverb", "Average spending on rent rose sharply."], ["There + be + noun + in + noun phrase", "There was a fall in spending on books."], ["Fractions and multipliers", "Transport costs more than doubled."]] },
    compare: { title: "Comparisons", head: ["Structure", "Example"], rows: [["more / fewer / less + noun + than", "More adults used streaming than CDs in 2020."], ["short adjective + -er + than", "Spending on rent was higher than on any other item."], ["more / less + longer adjective + than", "Radio was more popular than CDs in 2010."], ["the + short adjective + -est", "The Coastal Line had the highest average fare."], ["the most / the least + longer adjective", "Hiking was the most popular activity."]], note: "Short adjectives have one syllable, or two ending in -y: busy → busier → the busiest. Also useful: more than twice as much as · triple · respectively." },
    tenses: { title: "Tenses follow the dates", head: ["The dates", "Tense", "Example"], rows: [["In the past", "Past simple", "Spending on rent rose to $700."], ["From the past to today", "Present perfect", "A footbridge has been built."], ["No date", "Present simple", "The juice is heated to 90°C."], ["In the future", "will, is expected to, is predicted to, is set to", "Coal's share is expected to fall."]] },
    fractions: { title: "Fractions and proportions", note: "Fractions count as data, so keep them out of the overview.", rows: [["77%", "approximately three quarters"], ["73%", "nearly three quarters"], ["51–54%", "just over half"], ["50%", "exactly half"], ["46–49%", "just under half"], ["32%", "nearly a third"], ["26%", "roughly a quarter"], ["25%", "a quarter"], ["24%", "almost a quarter"], ["20%", "a fifth"], ["11–12%", "just over a tenth"], ["10%", "a tenth"], ["5%", "one twentieth"], ["3%", "a tiny fraction"]], note2: "Proportions: around 70% is a large proportion, well over half is a clear majority, around 15% is a small minority, and 1–4% is a tiny minority." },
    process: { title: "Processes", questions: ["How many stages are there?", "Is it man-made or natural?", "Is it linear or cyclical?", "What happens at the start and the end?", "Are there any raw materials?", "What is produced?"], note: "Answer these 6 questions for your overview. The number of stages is not data, so it can go in the overview.", bullets: [["Sequencing", "first of all · then · after that · next · following this · subsequently · finally"], ["Purpose, only when the diagram shows it", "in order to · to · so that"], ["Voice", "man-made processes usually take the passive (\"The oranges are washed.\"), natural ones usually the active (\"Tadpoles hatch.\")"]] },
    maps: { title: "Maps", bullets: [["Big changes for the overview", "countryside → housing · industrial areas → shops or homes · large new additions, such as a sports centre or a shopping centre"], ["General change", "completely transformed · totally redeveloped · modernised · far more residential"], ["Specific changes", "replaced by · converted into · demolished · built · constructed · extended · relocated · added · set up · cleared · cut down · planted"], ["Directions", "north · south · east · west · north-east · north-west · south-east · south-west"], ["Where", "in the north-west · to the east of the main road · south of the river · next to · beside"], ["Tense", "from the past to today, use the present perfect passive (\"has been demolished\", \"have been built\")"]] }
  };

  // ---------- Figures ----------
  const music = lineGraph({
    title: "Methods used to listen to music in one country, 2000–2020", w: 680, h: 400, pad: { l: 60, r: 120, t: 30, b: 50 },
    xs: ["2000", "2002", "2004", "2006", "2008", "2010", "2012", "2014", "2016", "2018", "2020"], yMax: 90, yStep: 10, yLabel: "% of adults",
    series: [
      { name: "Streaming", values: [0, 0, 1, 2, 5, 13, 27, 43, 58, 70, 79] },
      { name: "CDs", values: [72, 71, 68, 63, 56, 47, 38, 30, 22, 15, 11] },
      { name: "Radio", values: [55, 53, 56, 54, 53, 55, 51, 52, 50, 52, 51] },
      { name: "Vinyl", values: [6, 5, 4, 3, 2, 3, 4, 4, 5, 6, 8] }
    ]
  });
  const spending = barChart({
    title: "Average monthly spending by university students in one city (US dollars per month)",
    groups: ["Rent", "Food", "Transport", "Entertainment", "Books"], yMax: 800, yStep: 100, yLabel: "US dollars per month",
    series: [{ name: "2010", values: [450, 200, 50, 80, 60] }, { name: "2020", values: [700, 260, 110, 90, 25] }]
  });
  const electricity = pieChart({
    title: "Sources of electricity in one country (%)",
    pies: [
      { title: "2010", slices: [{ label: "Coal", value: 45 }, { label: "Gas", value: 25 }, { label: "Nuclear", value: 15 }, { label: "Hydro", value: 10 }, { label: "Wind and solar", value: 5 }] },
      { title: "2040 (predicted)", slices: [{ label: "Coal", value: 10 }, { label: "Gas", value: 20 }, { label: "Nuclear", value: 15 }, { label: "Hydro", value: 10 }, { label: "Wind and solar", value: 45 }] }
    ]
  });
  const railways = `<table class='t1table'><caption>Five railway lines in one country, 2024</caption>
<thead><tr><th>Railway line</th><th>Passengers per year (millions)</th><th>Average journey length (km)</th><th>Average ticket price (US$)</th></tr></thead>
<tbody><tr><td>Northern Line</td><td>48</td><td>22</td><td>4.50</td></tr>
<tr><td>Coastal Line</td><td>6</td><td>180</td><td>38.00</td></tr>
<tr><td>City Loop</td><td>30</td><td>8</td><td>3.00</td></tr>
<tr><td>Valley Line</td><td>4</td><td>95</td><td>22.00</td></tr>
<tr><td>Airport Line</td><td>15</td><td>30</td><td>18.00</td></tr></tbody></table>`;
  const park = "<div class='t1-two'><div>" + lineGraph({ title: "Visitors to the national park, 2005–2025", w: 420, h: 320, pad: { l: 60, r: 20, t: 30, b: 50 }, xs: ["2005", "2010", "2015", "2020", "2025"], yMax: 350, yStep: 50, yLabel: "Visitors (thousands)", series: [{ name: "Visitors", values: [120, 160, 205, 140, 310] }] })
    + "</div><div>" + pieChart({ title: "Main activities of visitors, 2025", w: 620, h: 360, pies: [{ title: "2025", slices: [{ label: "Hiking", value: 52 }, { label: "Cycling", value: 18 }, { label: "Camping", value: 14 }, { label: "Wildlife watching", value: 11 }, { label: "Other", value: 5 }] }] }) + "</div></div>";
  const juice = (() => {
    let s = `<svg viewBox='0 0 680 330' xmlns='http://www.w3.org/2000/svg' ${F} font-size='12'><rect width='680' height='330' fill='#fff'/>${arrowDef}`;
    s += `<text x='20' y='22' font-size='13' font-weight='bold'>The production of orange juice</text>`;
    const row1 = ["1  Picking", "2  Transport\nto factory", "3  Washing", "4  Squeezing"];
    const row2 = ["5  Filtering", "6  Heating to 90°C\n(kills bacteria)", "7  Packaging\nin cartons", "8  Delivery to\nsupermarkets"];
    row1.forEach((b, i) => { s += box(20 + i * 165, 50, 140, 64, b); if (i < 3) s += arrow(160 + i * 165, 82, 185 + i * 165, 82); });
    s += arrow(585, 114, 585, 160);
    row2.slice().reverse().forEach((b, i) => { s += box(20 + i * 165, 160, 140, 64, b); if (i < 3) s += arrow(185 + i * 165, 192, 160 + i * 165, 192); });
    s += `<rect x='560' y='250' width='110' height='56' rx='4' fill='#fff' stroke='#777' stroke-dasharray='4 3'/><text x='615' y='272' text-anchor='middle' font-size='11'>Pulp and skins</text><text x='615' y='288' text-anchor='middle' font-size='11'>→ animal feed</text>`;
    s += `<path d='M585 224 L585 250' stroke='#777' stroke-width='1.5' stroke-dasharray='4 3' marker-end='url(#ah)'/>`;
    return s + "</svg>";
  })();
  const frog = (() => {
    let s = `<svg viewBox='0 0 680 400' xmlns='http://www.w3.org/2000/svg' ${F} font-size='12'><rect width='680' height='400' fill='#fff'/>${arrowDef}`;
    s += `<text x='20' y='22' font-size='13' font-weight='bold'>The life cycle of a frog</text>`;
    const cx = 340, cy = 200, R = 112;
    const stages = ["1  Eggs (frogspawn)\nlaid in water", "2  Tadpoles hatch\n(about 10 days)", "3  Back legs grow\n(about 6 weeks)", "4  Froglet: front legs,\nshorter tail (about 12 weeks)", "5  Adult frog\n(2–3 years)"];
    const pos = stages.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / 5; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    pos.forEach(([x, y], i) => { const n = pos[(i + 1) % 5]; const dx = n[0] - x, dy = n[1] - y, L = Math.hypot(dx, dy); s += arrow(x + dx / L * 48, y + dy / L * 48, n[0] - dx / L * 52, n[1] - dy / L * 52); });
    pos.forEach(([x, y], i) => { s += `<circle cx='${x}' cy='${y}' r='40' fill='#f4f8f1' stroke='#222' stroke-width='1.5'/>`; const lines = stages[i].split("\n"); const lx = x < cx - 10 ? x - 50 : x > cx + 10 ? x + 50 : x; const anchor = x < cx - 10 ? "end" : x > cx + 10 ? "start" : "middle"; const ly = y < cy - 60 ? y - 54 : y > cy + 60 ? y + 58 : y; lines.forEach((ln, k) => { s += `<text x='${lx}' y='${ly + (k - (lines.length - 1) / 2) * 15 + 4}' text-anchor='${anchor}' font-size='11'>${ln}</text>`; }); });
    return s + "</svg>";
  })();
  const riverton = (() => {
    let s = `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg' ${F} font-size='11'><rect width='680' height='420' fill='#fff'/>`;
    const panel = (ox, title, after) => {
      s += `<text x='${ox + 150}' y='22' font-size='13' font-weight='bold' text-anchor='middle'>${title}</text>`;
      s += `<rect x='${ox}' y='32' width='320' height='370' fill='#f6f6f2' stroke='#333'/>`;
      s += `<path d='M${ox} 170 C ${ox + 80} 160, ${ox + 160} 185, ${ox + 320} 172 L ${ox + 320} 196 C ${ox + 160} 209, ${ox + 80} 184, ${ox} 194 Z' fill='#cfe0f0' stroke='#7a9ab8'/><text x='${ox + 14}' y='186' fill='#357' font-style='italic'>River</text>`;
      s += `<rect x='${ox + 148}' y='32' width='20' height='370' fill='#bbb'/><text x='${ox + 158}' y='100' font-size='9' text-anchor='middle' transform='rotate(-90 ${ox + 158} 100)'>Main road</text>`;
      s += `<rect x='${ox + 144}' y='164' width='28' height='40' fill='#999' stroke='#333'/><text x='${ox + 124}' y='164' font-size='9' text-anchor='end' font-style='italic'>Bridge</text>`;
      s += `<text x='${ox + 300}' y='50' text-anchor='end' font-size='10'>N ↑</text>`;
      if (!after) {
        s += `<rect x='${ox + 14}' y='44' width='120' height='110' fill='#dfeccb' stroke='#5a7a3a'/><text x='${ox + 74}' y='120' text-anchor='middle'>Farmland</text><rect x='${ox + 84}' y='58' width='22' height='18' fill='#999' stroke='#333'/><text x='${ox + 66}' y='70' font-size='9' text-anchor='end'>Farmhouse</text>`;
        for (let i = 0; i < 12; i++) s += `<circle cx='${ox + 190 + (i % 4) * 30}' cy='${62 + Math.floor(i / 4) * 30}' r='11' fill='#5fa352' stroke='#2f6b2a'/>`;
        s += `<text x='${ox + 235}' y='150' text-anchor='middle'>Woodland</text>`;
        s += `<rect x='${ox + 22}' y='216' width='90' height='46' fill='#bbb' stroke='#333'/><text x='${ox + 67}' y='243' text-anchor='middle'>Factory</text>`;
        s += `<rect x='${ox + 14}' y='300' width='120' height='8' fill='#ccc'/>`;
        for (let i = 0; i < 5; i++) s += `<rect x='${ox + 18 + i * 24}' y='322' width='16' height='16' fill='#f3c9a0' stroke='#333'/>`;
        s += `<text x='${ox + 66}' y='358' text-anchor='middle'>Houses</text>`;
        for (let i = 0; i < 4; i++) s += `<rect x='${ox + 186 + i * 24}' y='214' width='18' height='24' fill='#9bbbe0' stroke='#333'/>`;
        s += `<text x='${ox + 230}' y='258' text-anchor='middle'>Shops</text>`;
        s += `<rect x='${ox + 236}' y='320' width='56' height='40' fill='#bbb' stroke='#333'/><text x='${ox + 264}' y='344' text-anchor='middle'>School</text>`;
      } else {
        for (let i = 0; i < 18; i++) s += `<rect x='${ox + 18 + (i % 6) * 20}' y='${52 + Math.floor(i / 6) * 34}' width='14' height='14' fill='#f3c9a0' stroke='#333'/>`;
        s += `<rect x='${ox + 14}' y='70' width='124' height='5' fill='#ccc'/><rect x='${ox + 14}' y='104' width='124' height='5' fill='#ccc'/><text x='${ox + 75}' y='46' text-anchor='middle' font-size='10'>Housing estate</text>`;
        s += `<rect x='${ox + 182}' y='70' width='62' height='60' fill='#d9c7ec' stroke='#333'/><text x='${ox + 213}' y='96' text-anchor='middle' font-size='10'>Sports</text><text x='${ox + 213}' y='110' text-anchor='middle' font-size='10'>centre</text>`;
        for (let i = 0; i < 6; i++) s += `<circle cx='${ox + 262 + (i % 2) * 28}' cy='${62 + Math.floor(i / 2) * 30}' r='11' fill='#5fa352' stroke='#2f6b2a'/>`;
        s += `<text x='${ox + 276}' y='150' text-anchor='middle' font-size='10'>Woodland</text>`;
        s += `<rect x='${ox + 280}' y='158' width='10' height='50' fill='#b08a5a' stroke='#333'/><text x='${ox + 274}' y='236' text-anchor='end' font-size='9' font-style='italic'>Footbridge</text>`;
        s += `<rect x='${ox + 22}' y='216' width='90' height='46' fill='#f3c9a0' stroke='#333'/><text x='${ox + 67}' y='243' text-anchor='middle' font-size='10'>Apartments</text>`;
        s += `<rect x='${ox + 14}' y='300' width='120' height='8' fill='#ccc'/>`;
        for (let i = 0; i < 5; i++) s += `<rect x='${ox + 18 + i * 24}' y='322' width='16' height='16' fill='#f3c9a0' stroke='#333'/>`;
        s += `<text x='${ox + 66}' y='358' text-anchor='middle'>Houses</text>`;
        s += `<rect x='${ox + 184}' y='240' width='100' height='24' fill='#9bbbe0' stroke='#333'/><text x='${ox + 234}' y='256' text-anchor='middle' font-size='10'>Supermarket</text>`;
        s += `<rect x='${ox + 184}' y='272' width='70' height='22' fill='#eee' stroke='#333'/><text x='${ox + 219}' y='287' text-anchor='middle' font-size='9'>Car park</text>`;
        s += `<rect x='${ox + 182}' y='316' width='42' height='46' fill='#cfe8c3' stroke='#333'/><text x='${ox + 203}' y='336' text-anchor='middle' font-size='9'>Playing</text><text x='${ox + 203}' y='348' text-anchor='middle' font-size='9'>field</text>`;
        s += `<rect x='${ox + 230}' y='320' width='66' height='40' fill='#bbb' stroke='#333'/><text x='${ox + 263}' y='344' text-anchor='middle'>School</text>`;
      }
    };
    panel(10, "2000", false); panel(350, "Today", true);
    return s + "</svg>";
  })();

  const SUMMARISE = "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.";
  const P = (label, text) => ({ label, text });

  // ---------- Practices ----------
  window.TASK1_WORKBOOK = {
    method: METHOD, words: WORDS,
    practices: [
      {
        id: "WB1", n: 1, kind: "line", title: "Line graph", lead: "This is the question we answer together in the video. Pause at each Workbook Task and write your answer on the page for that task.",
        prompt: "The graph below shows the percentage of adults in one country who used four different methods to listen to music between 2000 and 2020.\n\n" + SUMMARISE, svg: music,
        keyFeatures: ["Streaming rose dramatically and became the most popular method.", "CD use fell sharply.", "Radio use stayed relatively stable.", "Vinyl use stayed low throughout."],
        steps: [
          { title: "Analyse the question", lead: "Don't look at the numbers yet.", fields: ["What type is it?", "Is it over time?", "What does the title say?", "What are the axes and units?", "What are the categories?", "Which tenses will you use?", "What is the purpose?"],
            answers: ["A line graph", "Yes, from 2000 to 2020, so look for trends", "Methods used to listen to music in one country", "Years, and the percentage of adults", "Streaming, CDs, radio and vinyl", "The past simple: all the dates are in the past", "To show the changes over time and compare the four methods"] },
          { title: "Find 2–4 key features", lead: "Trace each line from start to end: up, down or stable? Then ask yourself what the headline would be if this were a news story.", fields: ["Key feature 1", "Key feature 2", "Key feature 3", "Key feature 4"],
            answers: ["Streaming rose dramatically and became the most popular method.", "CD use fell sharply.", "Radio use stayed relatively stable.", "Vinyl use stayed low throughout."], note: "Each line traced from start to end. Over time? The key features are the overall trends, not every rise and fall." },
          { title: "Write your introduction", lead: "Paraphrase the question statement in one sentence. Use direct synonyms only, and keep any word that has no direct synonym.", fields: ["Your introduction (1 sentence)"], long: true,
            answers: ["The line graph illustrates the proportion of adults in one country who listened to music in four different ways from 2000 to 2020."] },
          { title: "Write your overview", lead: "Start with \"Overall,\" and write 2 sentences with 2–4 key features and no figures.", fields: ["Your overview (2 sentences)"], long: true,
            answers: ["Overall, the use of streaming rose dramatically, and it became the most popular method by the end of the period, while CD use fell sharply. In contrast, the figures for radio remained relatively stable, and vinyl use stayed at a low level throughout."] },
          { title: "Write your details paragraphs", lead: "Details 1 covers CDs and streaming, the big changes. Details 2 covers radio and vinyl, whose use changed little. Break each line into chunks (CDs: a gradual fall from just over 70% to around 63% by 2006, then a steep fall to just over a tenth by 2020; streaming: very low, only 5% in 2008, then it soared, overtaking CDs around 2013, to nearly 80% by 2020), put data in every sentence, and say what was measured: \"CD use fell\", not \"CDs fell\".", fields: ["Details 1: CDs and streaming (3–4 sentences)", "Details 2: radio and vinyl (3–4 sentences)"], long: true,
            answers: ["In 2000, CDs were the most common way to listen to music, used by just over 70% of adults. This figure fell gradually to around 63% in 2006 and then far more steeply, to just over a tenth by 2020. Streaming use, on the other hand, rose from zero in 2000 to only 5% in 2008, but it then soared, overtaking CDs in around 2013 and reaching nearly 80% by 2020.", "Radio use hovered between about 50% and 55% throughout the period. In around 2009, radio overtook CDs as the most popular method, but it was then overtaken by streaming in about 2015. Vinyl use remained below 10% in every year, falling from about 6% in 2000 to around 2% in 2008 before recovering slightly to approximately 8% in 2020."] },
          { title: "Check your answer", checklist: true }
        ],
        model: { words: 196, paras: [P("Introduction", "The line graph illustrates the proportion of adults in one country who listened to music in four different ways from 2000 to 2020."), P("Overview", "Overall, the use of streaming rose dramatically, and it became the most popular method by the end of the period, while CD use fell sharply. In contrast, the figures for radio remained relatively stable, and vinyl use stayed at a low level throughout."), P("Details 1", "In 2000, CDs were the most common way to listen to music, used by just over 70% of adults. This figure fell gradually to around 63% in 2006 and then far more steeply, to just over a tenth by 2020. Streaming use, on the other hand, rose from zero in 2000 to only 5% in 2008, but it then soared, overtaking CDs in around 2013 and reaching nearly 80% by 2020."), P("Details 2", "Radio use hovered between about 50% and 55% throughout the period. In around 2009, radio overtook CDs as the most popular method, but it was then overtaken by streaming in about 2015. Vinyl use remained below 10% in every year, falling from about 6% in 2000 to around 2% in 2008 before recovering slightly to approximately 8% in 2020.")] }
      },
      {
        id: "WB2", n: 2, kind: "bar", title: "Bar chart", lead: "A bar chart compares categories. This one compares five items in two separate years.",
        prompt: "The chart below shows the average amount of money that university students in one city spent each month on five items in 2010 and 2020.\n\n" + SUMMARISE, svg: spending,
        keyFeatures: ["Rent was by far the biggest cost in both years.", "Average spending rose on every item except books, where it fell."],
        steps: [
          { title: "Find the key features in 60 seconds", lead: "This chart is not over time: there are just two dates. Compare the items in each year, then compare the two years.", fields: ["Key feature 1", "Key feature 2", "Key feature 3"],
            answers: ["Rent was by far the biggest cost in both years.", "Average spending rose on every item except books, where it fell."], note: "Two key features are enough for this chart." },
          { title: "Write the full answer in 20 minutes", write: true, lead: "Then compare it with the model answer." }
        ],
        model: { words: 158, paras: [P("Introduction", "The bar chart compares how much money university students in one city spent each month, on average, on five different items in 2010 and in 2020."), P("Overview", "Overall, rent was by far the largest expense in both years. Average spending rose on every item apart from books, where it fell."), P("Details 1", "In 2010, rent was by far the biggest expense, at an average of around $450 a month. This was more than twice the $200 spent on food, the second-highest figure. Entertainment and books were much smaller costs, at $80 and $60 respectively, while transport was the lowest of all, at just $50."), P("Details 2", "By 2020, average spending on rent had risen sharply to $700, and spending on food had increased to $260. Transport costs more than doubled to $110, overtaking spending on entertainment, which rose only slightly to $90. Spending on books was the only exception, falling by more than half to just $25, the lowest figure on the chart.")] }
      },
      {
        id: "WB3", n: 3, kind: "pie", title: "Pie charts", lead: "Pie charts show proportions, and these two also make a prediction about the future.",
        prompt: "The pie charts below show the sources of electricity in one country in 2010 and the predicted sources in 2040.\n\n" + SUMMARISE, svg: electricity,
        keyFeatures: ["Coal was the main source in 2010, but its share is set to shrink.", "Wind and solar power are set to become the largest source by 2040.", "The shares of nuclear and hydroelectric power are expected to stay the same."],
        steps: [
          { title: "Find the key features", lead: "Check the dates first. 2010 is in the past, and 2040 is a prediction, so you will need future forms such as \"is expected to\".", fields: ["Key feature 1", "Key feature 2", "Key feature 3"],
            answers: ["Coal was the main source in 2010, but its share is set to shrink.", "Wind and solar power are set to become the largest source by 2040.", "The shares of nuclear and hydroelectric power are expected to stay the same."] },
          { title: "Write the full answer in 20 minutes", write: true }
        ],
        model: { words: 162, paras: [P("Introduction", "The pie charts illustrate how electricity was generated in one country in 2010 and how it is expected to be generated in 2040."), P("Overview", "Overall, coal was the main source of electricity in 2010, but wind and solar power are expected to replace it as the largest source by 2040. The shares of nuclear and hydroelectric power are predicted to remain the same."), P("Details 1", "In 2010, coal produced 45% of the country's electricity, while wind and solar power generated only one twentieth. By 2040, these positions are predicted to be largely reversed, with coal's share falling to just a tenth. Wind and solar power, meanwhile, are expected to generate 45% of the total, making them the largest source."), P("Details 2", "Gas provided a quarter of the country's electricity in 2010, and this share is expected to fall slightly to a fifth by 2040. Nuclear power's share is forecast to remain unchanged at 15%. Hydroelectric power, similarly, is set to keep providing a tenth of the total.")] }
      },
      {
        id: "WB4", n: 4, kind: "table", title: "Table", lead: "A table has lots of numbers, but you only report the important ones.",
        prompt: "The table below shows the number of passengers, the average journey length and the average ticket price for five railway lines in one country in 2024.\n\n" + SUMMARISE, tableHtml: railways,
        keyFeatures: ["The Northern Line was by far the busiest.", "The Coastal Line had the longest average journey and the highest average fare.", "The City Loop had the shortest and cheapest trips on average.", "The two long-distance lines carried the fewest passengers."],
        steps: [
          { title: "Write your headlines", lead: "Read the rows, columns and units before the numbers, and spot the word \"average\". Then write 3–4 headlines, as a journalist would.", fields: ["Headline 1", "Headline 2", "Headline 3", "Headline 4"],
            answers: ["The Northern Line was by far the busiest.", "The Coastal Line had the longest average journey and the highest average fare.", "The City Loop had the shortest and cheapest trips on average.", "The two long-distance lines carried the fewest passengers."], note: "In your details, mention every line but only its important numbers. Don't calculate new figures, such as a cost of $0.60 per kilometre. Simple comparisons, such as \"more than twice as much\", are fine." },
          { title: "Write the full answer in 20 minutes", write: true }
        ],
        model: { words: 196, paras: [P("Introduction", "The table gives information about the number of passengers, the average length of journeys and the average ticket price on five railway lines in one country in 2024."), P("Overview", "Overall, the Northern Line was by far the busiest, while the Coastal Line had the longest average journey and the highest average fare. The City Loop offered the shortest and cheapest trips on average."), P("Details 1", "The Northern Line carried 48 million passengers, far more than any other line, and its average fare was only $4.50. The City Loop was the second busiest, with 30 million passengers, and it had both the shortest average journey, at 8 km, and the cheapest average fare, at $3. The Airport Line carried 15 million people on journeys averaging 30 km, but its average fare was $18, far higher than on the other two shorter lines."), P("Details 2", "The two long-distance lines carried the fewest passengers, with 6 million on the Coastal Line and just 4 million on the Valley Line. However, the Coastal Line had the longest average journey, at 180 km, compared with 95 km on the Valley Line. Its average fare was also the highest, at $38, against $22 on the Valley Line.")] }
      },
      {
        id: "WB5", n: 5, kind: "mixed", title: "Two charts", lead: "Two charts in one question are simpler than they look: treat each one as its own chart.",
        prompt: "The line graph below shows the number of visitors to a national park between 2005 and 2025. The pie chart shows the main activities of visitors to the park in 2025.\n\n" + SUMMARISE, svg: park,
        keyFeatures: ["Visitor numbers rose considerably over the period, despite a dip in 2020.", "Hiking was by far the most popular activity in 2025."],
        steps: [
          { title: "Find one key feature in each chart", lead: "Your introduction is one sentence joined with \"and\". Your overview takes 1–2 features from each chart, never more than 4 in total. Then group the details by chart: the line graph in Details 1, the pie chart in Details 2.", fields: ["Line graph", "Pie chart"],
            answers: ["Visitor numbers rose considerably over the period, despite a dip in 2020.", "Hiking was by far the most popular activity in 2025."] },
          { title: "Write the full answer in 20 minutes", write: true }
        ],
        model: { words: 164, paras: [P("Introduction", "The line graph illustrates how many people visited a national park from 2005 to 2025, and the pie chart shows what visitors did there in 2025."), P("Overview", "Overall, the number of visitors to the park rose considerably over the period, despite a temporary fall in 2020. In 2025, hiking was by far the most popular activity."), P("Details 1", "In 2005, the park received around 120,000 visitors, and this figure climbed steadily over the next decade to just over 200,000 in 2015. Visitor numbers then fell back to about 140,000 in 2020. However, they rose dramatically over the final five years to reach approximately 310,000 in 2025, more than two and a half times the original figure."), P("Details 2", "Hiking was the main activity of just over half of all visitors in 2025, far more popular than any other. Cycling was the second most popular, at 18%, followed by camping at 14%. Wildlife watching made up just over a tenth of the total, while other activities accounted for only 5%.")] }
      },
      {
        id: "WB6", n: 6, kind: "process", title: "Process diagrams", lead: "A process has no data to compare: you describe the stages in order.",
        prompt: "The diagram below shows the stages in the production of orange juice.\n\n" + SUMMARISE, svg: juice,
        keyFeatures: ["Eight stages, man-made, linear.", "Starts with oranges being picked; ends with cartons delivered to supermarkets.", "Raw material: oranges. Products: orange juice in cartons, with animal feed as a by-product."],
        steps: [
          { title: "Answer the 6 overview questions", lead: "Find the start and the end first, then work out what each stage does.", fields: ["How many stages are there?", "Is it man-made or natural?", "Is it linear or cyclical?", "What happens at the start and the end?", "Are there any raw materials?", "What is produced?"],
            answers: ["8", "Man-made", "Linear", "Oranges are picked; cartons of juice are delivered to supermarkets", "Oranges", "Orange juice in cartons, with animal feed as a by-product"], note: "Split the details into two halves: stages 1–4, then stages 5–8. Use sequencing words, show purpose only when the diagram shows it, and use the passive for a man-made process." },
          { title: "Write the full answer in 20 minutes", write: true }
        ],
        model: { words: 153, paras: [P("Introduction", "The diagram illustrates the different stages involved in the production of orange juice."), P("Overview", "Overall, juice production is an eight-stage, man-made, linear process. It begins with oranges being picked and ends with cartons of juice being delivered to supermarkets, with animal feed produced as a by-product."), P("Details 1", "To begin with, the oranges are picked from the trees. They are then loaded onto a truck and transported to a factory for processing. On arrival, the fruit is washed with water, after which it is squeezed by a machine to extract the juice, which is collected in a container below the machine."), P("Details 2", "Next, the juice is passed through a filter in order to remove the pulp and skins, which are not thrown away but used to make animal feed. Following this, the juice is heated to 90°C to kill any bacteria, and it is then packaged in cartons. Finally, the cartons of juice are delivered to supermarkets.")] }
      },
      {
        id: "WB7", n: 7, kind: "process", title: "Bonus · A natural process", lead: "A natural process usually takes the active voice: \"Tadpoles hatch\", not \"Tadpoles are hatched\".",
        prompt: "The diagram below shows the life cycle of a frog.\n\n" + SUMMARISE, svg: frog,
        keyFeatures: ["Five stages, natural, cyclical.", "Begins with eggs laid in water; ends with an adult frog that lays eggs again.", "As it develops it grows four legs and its tail becomes shorter; weeks to froglet, years to adult."],
        steps: [
          { title: "Answer the 6 questions for the frog", lead: "Then write the full answer in the active voice.", fields: ["How many stages are there?", "Is it man-made or natural?", "Is it linear or cyclical?", "What happens at the start and the end?", "Are there any raw materials?", "What is produced?"],
            answers: ["5", "Natural", "Cyclical", "Eggs (frogspawn) are laid in water; an adult frog develops and lays eggs again", "None: it is a natural process", "An adult frog"] },
          { title: "Write the full answer in 20 minutes", write: true }
        ],
        model: { words: 161, paras: [P("Introduction", "The diagram illustrates the different stages in the life cycle of a frog."), P("Overview", "Overall, this is a natural, cyclical process with five main stages, beginning with eggs and ending with an adult frog. As the young frog develops, it grows four legs and its tail becomes shorter."), P("Details 1", "At the first stage, an adult frog lays its eggs, known as frogspawn, in water. After about 10 days, tadpoles hatch from these eggs. They then begin to grow back legs, which appear when they are around six weeks old."), P("Details 2", "By about 12 weeks, each tadpole has become a froglet, with front legs as well as back legs and a shorter tail. The froglet then continues to develop until it becomes an adult frog at two to three years old. In other words, it takes only about 12 weeks to go from egg to froglet, but years to reach adulthood. The adult frog lays its own eggs in water, and the cycle begins again.")] }
      },
      {
        id: "WB8", n: 8, kind: "map", title: "Maps", lead: "The most common map question shows one place on two dates and asks what has changed.",
        prompt: "The maps below show the village of Riverton in 2000 and today.\n\n" + SUMMARISE, svg: riverton,
        keyFeatures: ["The village is far more residential: farmland has become housing.", "Most of the south has been redeveloped.", "What has not changed: the main road and the bridge.", "A big new addition: the sports centre."],
        steps: [
          { title: "Divide the map into sections and list the changes", lead: "Divide the map into sections using the river and the main road, then compare each section, 2000 → today. Details 1: north of the river. Details 2: south of the river.", fields: ["North-west: 2000 → today", "North-east: 2000 → today", "South-west: 2000 → today", "South-east: 2000 → today"],
            answers: ["Farmland and a farmhouse → a housing estate with two new streets", "Woodland → a sports centre and some of the trees", "A factory and houses on the side road → apartments in the old factory; the houses are unchanged", "A row of shops and a school → a supermarket and a car park; the school extended, with a playing field"], note: "The river, the main road and the bridge have not changed. A footbridge has been built across the river in the east: because it crosses the river, it can go in either details paragraph." },
          { title: "Pick 3 main points for your overview", lead: "From the past to today, use the present perfect passive: \"has been replaced\", \"have been built\".", fields: ["Main point 1", "Main point 2", "Main point 3"],
            answers: ["The village is far more residential: farmland has become housing", "Most of the south has been redeveloped", "What has not changed: the main road and the bridge"], note: "Also correct: a big new addition, such as the sports centre." },
          { title: "Write the full answer in 20 minutes", write: true }
        ],
        model: { words: 159, paras: [P("Introduction", "The maps show how the village of Riverton has changed since 2000."), P("Overview", "Overall, Riverton has become far more residential, with farmland in the north-west replaced by housing. Most of the south has also been redeveloped, although the main road and the bridge remain unchanged."), P("Details 1", "In the north-west, the farmland and the farmhouse have been replaced by a large housing estate with two new streets. To the east of the main road, part of the woodland has been cleared to make way for a sports centre, although some trees remain. Further east, a footbridge has been built across the river."), P("Details 2", "South of the river, the old factory has been converted into apartments, and the row of shops east of the main road has been demolished and replaced with a supermarket and a car park. In the south-east, the school has been extended, and a playing field has been added beside it. The houses along the side road, however, remain unchanged.")] }
      }
    ]
  };
})();
