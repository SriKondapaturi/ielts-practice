// Task 1 question bank: ten original Academic Task 1 questions, one or two per chart type.
// Figures are drawn with the helpers exported by data/writing.js (window.T1).
(function () {
  const { lineGraph, barChart, pieChart, box, arrow, arrowDef, F } = window.T1;
  const SUMMARISE = "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.";

  // ---------- 1 Line graph ----------
  const internet = lineGraph({
    title: "Households with four types of internet connection in one country, 2000–2020 (%)",
    w: 680, h: 400, pad: { l: 60, r: 150, t: 30, b: 50 },
    xs: ["2000", "2005", "2010", "2015", "2020"], yMax: 70, yStep: 10, yLabel: "% of households",
    series: [
      { name: "Dial-up", values: [32, 28, 9, 2, 0] },
      { name: "Broadband (cable)", values: [2, 25, 58, 64, 55] },
      { name: "Fibre", values: [0, 1, 6, 20, 41] },
      { name: "Mobile only", values: [0, 0, 3, 8, 15] }
    ]
  });

  // ---------- 2 Bar chart ----------
  const leisure = barChart({
    title: "Average hours per week spent on five leisure activities, by age group, 2023",
    w: 680, h: 400, pad: { l: 60, r: 30, t: 40, b: 70 },
    groups: ["Watching TV", "Social media", "Sport", "Reading", "Socialising"], yMax: 25, yStep: 5, yLabel: "hours per week",
    series: [
      { name: "Aged 16–24", values: [8, 15, 6, 2, 10] },
      { name: "Aged 25–54", values: [12, 8, 4, 3, 5] },
      { name: "Aged 55 and over", values: [20, 3, 3, 7, 6] }
    ]
  });

  // ---------- 3 Pie charts ----------
  const council = pieChart({
    title: "How one city council spent its budget, 2005 and 2025 (%)",
    pies: [
      { title: "2005", slices: [{ label: "Education", value: 30 }, { label: "Transport", value: 20 }, { label: "Housing", value: 12 }, { label: "Social care", value: 18 }, { label: "Parks and leisure", value: 10 }, { label: "Other", value: 10 }] },
      { title: "2025", slices: [{ label: "Education", value: 24 }, { label: "Transport", value: 14 }, { label: "Housing", value: 18 }, { label: "Social care", value: 32 }, { label: "Parks and leisure", value: 5 }, { label: "Other", value: 7 }] }
    ]
  });

  // ---------- 4 Table ----------
  const tourism = `<table class='t1table'><caption>International tourism in four countries, 2024</caption>
<thead><tr><th>Country</th><th>Tourist arrivals (millions)</th><th>Hotel beds (thousands)</th><th>Average length of stay (nights)</th><th>Average spend per visitor (US$)</th></tr></thead>
<tbody><tr><td>France</td><td>95</td><td>1,300</td><td>5.2</td><td>620</td></tr>
<tr><td>Thailand</td><td>36</td><td>900</td><td>9.1</td><td>1,450</td></tr>
<tr><td>Portugal</td><td>27</td><td>420</td><td>4.5</td><td>540</td></tr>
<tr><td>New Zealand</td><td>3.5</td><td>110</td><td>18.0</td><td>3,100</td></tr></tbody></table>`;

  // ---------- 5 Mixed: rainfall bars + temperature line ----------
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const climate = "<div class='t1-two'><div>" + barChart({
    title: "Average monthly rainfall in Port Marlow (mm)", w: 440, h: 330, pad: { l: 55, r: 15, t: 30, b: 40 },
    groups: months, yMax: 250, yStep: 50, yLabel: "mm",
    series: [{ name: "", values: [15, 20, 35, 60, 95, 150, 210, 190, 120, 55, 25, 12] }]
  }).replace("<rect x='55' y='302' width='14' height='12' fill='#333' stroke='#222'/><text x='75' y='312'></text>", "")
    + "</div><div>" + lineGraph({
      title: "Average monthly temperature in Port Marlow (°C)", w: 440, h: 330, pad: { l: 55, r: 15, t: 30, b: 40 },
      xs: months, yMax: 35, yStep: 5, yLabel: "°C",
      series: [{ name: "", values: [12, 14, 18, 23, 27, 30, 31, 31, 29, 25, 19, 14] }]
    }) + "</div></div>";

  // ---------- 6 Mixed: table + pie ----------
  const universities = "<div class='t1-two'><div>" + `<table class='t1table'><caption>Students at three universities in one city, 2024</caption>
<thead><tr><th>University</th><th>Total students</th><th>International students (%)</th><th>Postgraduates (%)</th></tr></thead>
<tbody><tr><td>Northgate</td><td>32,000</td><td>25</td><td>30</td></tr>
<tr><td>Westbrook</td><td>18,500</td><td>12</td><td>18</td></tr>
<tr><td>Kingsmere</td><td>9,000</td><td>40</td><td>55</td></tr></tbody></table>`
    + "</div><div>" + pieChart({
      title: "Subjects studied at Northgate University, 2024", w: 620, h: 360,
      pies: [{ title: "Northgate, 2024", slices: [{ label: "Business", value: 28 }, { label: "Engineering", value: 22 }, { label: "Arts and humanities", value: 18 }, { label: "Medicine and health", value: 15 }, { label: "Sciences", value: 12 }, { label: "Other", value: 5 }] }]
    }) + "</div></div>";

  // ---------- 7 Process: instant coffee ----------
  const coffee = (() => {
    let s = `<svg viewBox='0 0 680 340' xmlns='http://www.w3.org/2000/svg' ${F} font-size='12'><rect width='680' height='340' fill='#fff'/>${arrowDef}`;
    s += `<text x='20' y='22' font-size='13' font-weight='bold'>How instant coffee is produced</text>`;
    const row1 = ["1  Coffee cherries\npicked", "2  Beans dried in\nthe sun and hulled", "3  Beans roasted\nat 200°C", "4  Roasted beans\nground"];
    const row2 = ["5  Brewed with hot\nwater in large tanks", "6  Liquid coffee\nfiltered", "7  Freeze-dried at\n–40°C into granules", "8  Granules packed\nin jars"];
    row1.forEach((b, i) => { s += box(20 + i * 165, 50, 140, 64, b); if (i < 3) s += arrow(160 + i * 165, 82, 185 + i * 165, 82); });
    s += arrow(585, 114, 585, 160);
    row2.slice().reverse().forEach((b, i) => { s += box(20 + i * 165, 160, 140, 64, b); if (i < 3) s += arrow(185 + i * 165, 192, 160 + i * 165, 192); });
    // by-product from stage 6 (box at x=350..490)
    s += `<path d='M420 224 L420 254' stroke='#777' stroke-width='1.5' stroke-dasharray='4 3' marker-end='url(#ah)'/>`;
    s += `<rect x='355' y='254' width='130' height='56' rx='4' fill='#fff' stroke='#777' stroke-dasharray='4 3'/><text x='420' y='276' text-anchor='middle' font-size='11'>Used coffee grounds</text><text x='420' y='292' text-anchor='middle' font-size='11'>→ garden fertiliser</text>`;
    // output label
    s += arrow(90, 224, 90, 252) + `<text x='90' y='270' text-anchor='middle' font-size='11'>to shops</text>`;
    return s + "</svg>";
  })();

  // ---------- 8 Process: the water cycle ----------
  const waterCycle = (() => {
    let s = `<svg viewBox='0 0 680 400' xmlns='http://www.w3.org/2000/svg' ${F} font-size='12'><rect width='680' height='400' fill='#fff'/>${arrowDef}`;
    s += `<text x='20' y='22' font-size='13' font-weight='bold'>The water cycle</text>`;
    const cx = 330, cy = 210, R = 115;
    const stages = ["1  Evaporation: the sun\nheats seas and lakes", "2  Condensation:\nvapour forms clouds", "3  Precipitation:\nrain and snow fall", "4  Surface run-off\ninto rivers", "5  Infiltration: water\nsoaks into the ground", "6  Groundwater flows\nback to the sea"];
    const n = stages.length;
    const pos = stages.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    pos.forEach(([x, y], i) => { const nx = pos[(i + 1) % n]; const dx = nx[0] - x, dy = nx[1] - y, L = Math.hypot(dx, dy); s += arrow(x + dx / L * 42, y + dy / L * 42, nx[0] - dx / L * 46, nx[1] - dy / L * 46); });
    // sun near evaporation
    s += `<circle cx='560' cy='70' r='18' fill='#fff' stroke='#222'/>${[0,1,2,3,4,5,6,7].map(k => { const a = k * Math.PI / 4; return `<line x1='${560 + 23 * Math.cos(a)}' y1='${70 + 23 * Math.sin(a)}' x2='${560 + 30 * Math.cos(a)}' y2='${70 + 30 * Math.sin(a)}' stroke='#222'/>`; }).join("")}<text x='560' y='116' text-anchor='middle' font-size='11'>sun</text>`;
    pos.forEach(([x, y], i) => {
      s += `<circle cx='${x}' cy='${y}' r='34' fill='#eef4fa' stroke='#222' stroke-width='1.5'/><text x='${x}' y='${y + 5}' text-anchor='middle' font-weight='bold' font-size='14'>${i + 1}</text>`;
      const lines = stages[i].split("\n");
      let lx, anchor, ly;
      if (Math.abs(x - cx) < 10) { lx = x; anchor = "middle"; ly = y < cy ? y - 56 : y + 58; }
      else { lx = x < cx ? x - 44 : x + 44; anchor = x < cx ? "end" : "start"; ly = y; }
      lines.forEach((ln, k) => { s += `<text x='${lx}' y='${ly + (k - (lines.length - 1) / 2) * 15 + 4}' text-anchor='${anchor}' font-size='11'>${ln}</text>`; });
    });
    return s + "</svg>";
  })();

  // ---------- 9 Map: school site ----------
  const school = (() => {
    let s = `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg' ${F} font-size='11'><rect width='680' height='420' fill='#fff'/>`;
    const tree = (x, y) => `<circle cx='${x}' cy='${y}' r='10' fill='#5fa352' stroke='#2f6b2a'/>`;
    const panel = (ox, title, after) => {
      s += `<text x='${ox + 150}' y='22' font-size='13' font-weight='bold' text-anchor='middle'>${title}</text>`;
      s += `<rect x='${ox}' y='32' width='320' height='370' fill='#f3f6ee' stroke='#333'/>`;
      // river on the right, main road along the bottom, entrance from the road
      s += `<path d='M${ox + 290} 32 C ${ox + 275} 120, ${ox + 300} 230, ${ox + 284} 364' stroke='#9cc0dd' stroke-width='16' fill='none'/><text x='${ox + 268}' y='210' fill='#357' font-style='italic' text-anchor='end'>River</text>`;
      s += `<rect x='${ox}' y='364' width='320' height='38' fill='#bbb'/><text x='${ox + 60}' y='387' font-size='10'>Main road</text>`;
      s += `<rect x='${ox + 140}' y='330' width='22' height='34' fill='#ddd' stroke='#333'/><text x='${ox + 151}' y='325' text-anchor='middle' font-size='9'>Entrance</text>`;
      s += `<text x='${ox + 14}' y='50' font-size='10'>N ↑</text>`;
      // main building (unchanged)
      s += `<rect x='${ox + 110}' y='220' width='120' height='70' fill='#e4d5b8' stroke='#333'/><text x='${ox + 170}' y='250' text-anchor='middle'>Main</text><text x='${ox + 170}' y='264' text-anchor='middle'>building</text>`;
      if (!after) {
        s += `<rect x='${ox + 20}' y='60' width='120' height='130' fill='#cfe3c0' stroke='#5a7a3a'/><text x='${ox + 80}' y='122' text-anchor='middle'>Playing</text><text x='${ox + 80}' y='136' text-anchor='middle'>field</text>`;
        s += `<rect x='${ox + 160}' y='150' width='60' height='40' fill='#fff' stroke='#333'/><text x='${ox + 190}' y='174' text-anchor='middle'>Library</text>`;
        for (let i = 0; i < 9; i++) s += tree(ox + 190 + (i % 3) * 26, 70 + Math.floor(i / 3) * 26);
        s += `<text x='${ox + 216}' y='140' text-anchor='middle'>Trees</text>`;
        s += `<rect x='${ox + 30}' y='230' width='60' height='40' fill='#fff' stroke='#333'/><text x='${ox + 60}' y='254' text-anchor='middle' font-size='10'>Hall</text>`;
      } else {
        s += `<rect x='${ox + 20}' y='60' width='120' height='60' fill='#cfe3c0' stroke='#5a7a3a'/><text x='${ox + 80}' y='86' text-anchor='middle' font-size='10'>Playing field</text><text x='${ox + 80}' y='99' text-anchor='middle' font-size='10'>(reduced)</text>`;
        s += `<rect x='${ox + 20}' y='124' width='120' height='66' fill='#ccc' stroke='#333'/><text x='${ox + 80}' y='161' text-anchor='middle'>Car park</text>`;
        s += `<rect x='${ox + 160}' y='150' width='100' height='40' fill='#fff' stroke='#333'/><text x='${ox + 210}' y='168' text-anchor='middle' font-size='10'>Library</text><text x='${ox + 210}' y='181' text-anchor='middle' font-size='10'>(extended)</text>`;
        s += `<rect x='${ox + 185}' y='60' width='80' height='70' fill='#d9c7ec' stroke='#333'/><text x='${ox + 225}' y='90' text-anchor='middle' font-size='10'>Science</text><text x='${ox + 225}' y='103' text-anchor='middle' font-size='10'>block</text>`;
        s += `<rect x='${ox + 30}' y='230' width='60' height='40' fill='#fff' stroke='#333'/><text x='${ox + 60}' y='254' text-anchor='middle' font-size='10'>Hall</text>`;
        s += `<path d='M${ox + 162} 345 L${ox + 240} 345 L${ox + 240} 300 L${ox + 274} 300' fill='none' stroke='#8a6d3b' stroke-width='3' stroke-dasharray='5 3'/><text x='${ox + 205}' y='358' text-anchor='middle' font-size='9' font-style='italic'>Footpath</text>`;
      }
    };
    panel(10, "Hillside School in 1990", false);
    panel(350, "Hillside School today", true);
    return s + "</svg>";
  })();

  // ---------- 10 Map: town square now and planned ----------
  const square = (() => {
    let s = `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg' ${F} font-size='11'><rect width='680' height='420' fill='#fff'/>`;
    const tree = (x, y) => `<circle cx='${x}' cy='${y}' r='9' fill='#5fa352' stroke='#2f6b2a'/>`;
    const panel = (ox, title, plan) => {
      s += `<text x='${ox + 150}' y='22' font-size='13' font-weight='bold' text-anchor='middle'>${title}</text>`;
      s += `<rect x='${ox}' y='32' width='320' height='370' fill='#f6f6f2' stroke='#333'/>`;
      s += `<text x='${ox + 300}' y='50' text-anchor='end' font-size='10'>N ↑</text>`;
      // High Street along the north (unchanged)
      s += `<rect x='${ox}' y='56' width='320' height='26' fill='#bbb'/><text x='${ox + 14}' y='73' font-size='10'>High Street</text>`;
      // Town hall north of the square, below the street
      s += `<rect x='${ox + 100}' y='92' width='120' height='40' fill='#e4d5b8' stroke='#333'/><text x='${ox + 160}' y='116' text-anchor='middle'>Town hall</text>`;
      // shops on the west (unchanged)
      s += `<rect x='${ox + 14}' y='150' width='40' height='170' fill='#9bbbe0' stroke='#333'/><text x='${ox + 34}' y='240' text-anchor='middle' font-size='9' transform='rotate(-90 ${ox + 34} 240)'>Shops</text>`;
      if (!plan) {
        // roads around the square on three sides
        s += `<rect x='${ox + 60}' y='140' width='18' height='200' fill='#bbb'/><rect x='${ox + 242}' y='140' width='18' height='200' fill='#bbb'/><rect x='${ox + 60}' y='322' width='200' height='18' fill='#bbb'/>`;
        s += `<text x='${ox + 69}' y='230' font-size='9' text-anchor='middle' transform='rotate(-90 ${ox + 69} 230)'>Road</text><text x='${ox + 251}' y='230' font-size='9' text-anchor='middle' transform='rotate(-90 ${ox + 251} 230)'>Road</text>`;
        // paved square with statue
        s += `<rect x='${ox + 78}' y='140' width='164' height='182' fill='#e9e4d6' stroke='#999'/><text x='${ox + 160}' y='160' text-anchor='middle' font-size='10'>Paved square</text>`;
        s += `<rect x='${ox + 150}' y='222' width='20' height='20' fill='#777' stroke='#333'/><text x='${ox + 160}' y='258' text-anchor='middle' font-size='9'>Statue</text>`;
        // car park south of the square
        s += `<rect x='${ox + 60}' y='346' width='200' height='46' fill='#ccc' stroke='#333'/><text x='${ox + 160}' y='373' text-anchor='middle'>Car park</text>`;
        // café east
        s += `<rect x='${ox + 268}' y='200' width='40' height='40' fill='#f3c9a0' stroke='#333'/><text x='${ox + 288}' y='224' text-anchor='middle' font-size='9'>Café</text>`;
        // bus stop on the east road
        s += `<rect x='${ox + 262}' y='290' width='8' height='16' fill='#333'/><text x='${ox + 288}' y='305' font-size='9' text-anchor='middle'>Bus</text><text x='${ox + 288}' y='316' font-size='9' text-anchor='middle'>stop</text>`;
      } else {
        // road on the west only (one-way), east and south pedestrianised
        s += `<rect x='${ox + 60}' y='140' width='18' height='252' fill='#bbb'/><text x='${ox + 69}' y='230' font-size='9' text-anchor='middle' transform='rotate(-90 ${ox + 69} 230)'>Road (one way)</text>`;
        // enlarged pedestrian square
        s += `<rect x='${ox + 78}' y='140' width='182' height='200' fill='#e9e4d6' stroke='#999'/><text x='${ox + 169}' y='160' text-anchor='middle' font-size='10'>Pedestrian square</text>`;
        // fountain replaces the statue
        s += `<circle cx='${ox + 160}' cy='232' r='16' fill='#cfe0f0' stroke='#357'/><text x='${ox + 160}' y='262' text-anchor='middle' font-size='9'>Fountain</text>`;
        // market stalls on the west side of the square
        for (let i = 0; i < 4; i++) s += `<rect x='${ox + 88}' y='${176 + i * 34}' width='22' height='22' fill='#fff' stroke='#333'/>`;
        s += `<text x='${ox + 99}' y='318' text-anchor='middle' font-size='9'>Market</text><text x='${ox + 99}' y='329' text-anchor='middle' font-size='9'>stalls</text>`;
        // car park becomes a garden with a playground
        s += `<rect x='${ox + 60}' y='346' width='200' height='46' fill='#cfe3c0' stroke='#5a7a3a'/>`;
        [80, 104, 128, 152].forEach(x => { s += tree(ox + x, 362); });
        s += `<rect x='${ox + 176}' y='352' width='74' height='34' fill='#fff' stroke='#333' stroke-dasharray='3 2'/><text x='${ox + 213}' y='366' text-anchor='middle' font-size='9'>Children's</text><text x='${ox + 213}' y='377' text-anchor='middle' font-size='9'>playground</text>`;
        s += `<text x='${ox + 116}' y='386' text-anchor='middle' font-size='9'>Garden</text>`;
        // café extended with outdoor seating
        s += `<rect x='${ox + 268}' y='180' width='40' height='80' fill='#f3c9a0' stroke='#333'/><text x='${ox + 288}' y='216' text-anchor='middle' font-size='9'>Café</text><text x='${ox + 288}' y='227' text-anchor='middle' font-size='8'>(extended)</text>`;
        for (let i = 0; i < 3; i++) s += `<circle cx='${ox + 248}' cy='${195 + i * 26}' r='5' fill='#fff' stroke='#333'/>`;
        s += `<text x='${ox + 242}' y='280' text-anchor='middle' font-size='8'>outdoor</text><text x='${ox + 242}' y='290' text-anchor='middle' font-size='8'>seating</text>`;
        // bus stop moved to the High Street; cycle parking by the town hall
        s += `<rect x='${ox + 262}' y='82' width='8' height='12' fill='#333'/><text x='${ox + 290}' y='96' font-size='9' text-anchor='middle'>Bus</text><text x='${ox + 290}' y='107' font-size='9' text-anchor='middle'>stop</text>`;
        s += `<rect x='${ox + 226}' y='98' width='36' height='26' fill='#fff' stroke='#333'/><text x='${ox + 244}' y='109' text-anchor='middle' font-size='8'>Cycle</text><text x='${ox + 244}' y='119' text-anchor='middle' font-size='8'>parking</text>`;
      }
    };
    panel(10, "Market Square now", false);
    panel(350, "Market Square: proposed plan", true);
    return s + "</svg>";
  })();

  // ---------- The bank ----------
  window.TASK1_BANK = [
    {
      id: "T1B1", kind: "line", difficulty: "standard", title: "Internet connections 2000–2020",
      prompt: "The graph below shows the percentage of households in one country with four different types of internet connection between 2000 and 2020.\n\n" + SUMMARISE,
      svg: internet,
      keyFeatures: [
        "Dial-up was the only common connection in 2000 (32%) but had almost disappeared by 2015 and reached zero in 2020.",
        "Cable broadband rose steeply to overtake dial-up between 2005 and 2010, peaked at 64% in 2015 and then fell back to 55% in 2020.",
        "Fibre grew slowly at first and then rapidly after 2010, reaching 41% in 2020, the fastest-growing type in the final decade.",
        "Mobile-only connections appeared in 2010 and rose to 15% by 2020, still the smallest category.",
        "Overview: a shift from dial-up to broadband and then towards fibre, with broadband dominant from 2010."
      ]
    },
    {
      id: "T1B2", kind: "bar", difficulty: "standard", title: "Leisure time by age group",
      prompt: "The chart below shows the average number of hours per week that people in three age groups spent on five leisure activities in 2023.\n\n" + SUMMARISE,
      svg: leisure,
      keyFeatures: [
        "Watching TV was the main activity of the two older groups and rose with age (8, 12 and 20 hours); social media was the main activity of 16–24s (15 hours) and fell sharply with age (8, then 3).",
        "Socialising was the second most common activity for 16–24s (10 hours), about twice the figure for the older groups (5 and 6).",
        "Time spent on sport fell with age (6, 4, 3 hours), while reading rose (2, 3, 7).",
        "Overall, the youngest group's week was dominated by social media and socialising, and the oldest group's by television; the 25–54 group spent fewer hours on every activity except TV.",
        "Good answers group by activity or by age rather than quoting all fifteen figures."
      ]
    },
    {
      id: "T1B3", kind: "pie", difficulty: "standard", title: "City council budget 2005 and 2025",
      prompt: "The charts below show how a city council spent its budget in 2005 and 2025.\n\n" + SUMMARISE,
      svg: council,
      keyFeatures: [
        "Education was the largest item in 2005 (30%) but was overtaken by social care, which rose from 18% to 32% and became the largest in 2025.",
        "Housing was the only other category to grow (12% to 18%).",
        "Transport fell from a fifth to 14%; parks and leisure halved (10% to 5%); 'other' fell slightly (10% to 7%).",
        "Overview: a shift from education and transport towards social care and housing; social care and education together made up over half of spending in both years.",
        "Expected language: proportion, share, accounted for, whereas, almost doubled, halved."
      ]
    },
    {
      id: "T1B4", kind: "table", difficulty: "harder", title: "Tourism in four countries",
      prompt: "The table below gives information about international tourism in four countries in 2024.\n\n" + SUMMARISE,
      tableHtml: tourism,
      keyFeatures: [
        "France received by far the most tourists (95 million) and had the most hotel beds (1.3 million), but its visitors stayed a relatively short time (5.2 nights) and spent the least per head apart from Portugal.",
        "New Zealand was the opposite: the fewest visitors (3.5 million) and beds (110,000) but the longest stays (18 nights) and the highest spend per visitor ($3,100), five times the French figure.",
        "Thailand was in between: the second most visitors (36 million) with fairly long stays (9.1 nights) and the second highest spend ($1,450).",
        "Portugal had shorter stays (4.5 nights) and the lowest spend per visitor ($540).",
        "Overview: the more distant destinations had fewer visitors who stayed longer and spent more; the number of beds broadly followed the number of arrivals."
      ]
    },
    {
      id: "T1B5", kind: "mixed", difficulty: "harder", title: "Rainfall and temperature in one city",
      prompt: "The bar chart below shows the average monthly rainfall in the city of Port Marlow, and the line graph shows its average monthly temperature.\n\n" + SUMMARISE,
      svg: climate,
      keyFeatures: [
        "Rainfall is highly seasonal: very low from November to February (12–25 mm), rising from spring to a peak of 210 mm in July, then falling again.",
        "June to September account for the great majority of the year's rain (over 650 mm of roughly 990 mm).",
        "Temperature follows a similar but smoother curve, from a low of 12°C in January to a plateau of 31°C in July and August, then falling to 14°C in December.",
        "The wettest months are also the hottest: the two peaks coincide in July and August.",
        "No dates, so the present simple is correct throughout; group months into seasons rather than listing all twelve."
      ]
    },
    {
      id: "T1B6", kind: "mixed", difficulty: "harder", title: "Three universities and one subject mix",
      prompt: "The table below shows the number of students at three universities in one city in 2024, and the pie chart shows the subjects studied by students at Northgate University in the same year.\n\n" + SUMMARISE,
      svg: universities,
      keyFeatures: [
        "Northgate was by far the largest university (32,000 students), more than Westbrook (18,500) and Kingsmere (9,000) combined.",
        "Kingsmere, the smallest, had the highest proportions of international students (40%) and postgraduates (55%); Westbrook had the lowest of both (12% and 18%).",
        "At Northgate, business (28%) and engineering (22%) together made up half of all students; arts and humanities (18%) and medicine and health (15%) followed, with sciences at 12% and other subjects at only 5%.",
        "Overview: one sentence for each figure, with size in the table contrasted against the make-up of the student body, and business dominant at Northgate.",
        "Do not calculate numbers the data does not give (for example, how many business students there were)."
      ]
    },
    {
      id: "T1B7", kind: "process", difficulty: "standard", title: "Producing instant coffee",
      prompt: "The diagram below shows how instant coffee is produced.\n\n" + SUMMARISE,
      svg: coffee,
      keyFeatures: [
        "Eight stages, man-made, linear: it begins with coffee cherries being picked and ends with jars of granules packed for shops.",
        "Preparation stages: the beans are dried in the sun and hulled, roasted at 200°C and then ground.",
        "Production stages: the ground coffee is brewed with hot water in large tanks, the liquid is filtered, freeze-dried at –40°C into granules and packed in jars.",
        "By-product: the used grounds removed at the filtering stage are made into garden fertiliser.",
        "Use the passive voice and sequencing words (first, then, after that, once, finally); mention the temperatures shown."
      ]
    },
    {
      id: "T1B8", kind: "process", difficulty: "standard", title: "The water cycle",
      prompt: "The diagram below shows the water cycle, which is the continuous movement of water on, above and below the surface of the Earth.\n\n" + SUMMARISE,
      svg: waterCycle,
      keyFeatures: [
        "Six stages, natural, cyclical: there is no start or end product, so the description can begin with evaporation and return to it.",
        "Heat from the sun evaporates water from seas and lakes; the vapour rises, cools and condenses into clouds.",
        "Water falls as rain or snow; some runs over the surface into rivers and some soaks into the ground.",
        "Groundwater and rivers carry the water back to the sea, where the cycle begins again.",
        "Natural process, so mostly the active voice and the present simple; link the stages with 'then', 'as a result', 'from there'."
      ]
    },
    {
      id: "T1B9", kind: "map", difficulty: "standard", title: "A school site, 1990 and today",
      prompt: "The maps below show the site of Hillside School in 1990 and today.\n\n" + SUMMARISE,
      svg: school,
      keyFeatures: [
        "Unchanged: the main road to the south, the entrance, the river to the east, the main building and the hall.",
        "The playing field in the north-west has been halved to make room for a car park.",
        "The trees in the north-east have been cut down and a new science block has been built in their place.",
        "The library, south of the trees and north of the main building, has been extended eastwards towards the river.",
        "A footpath has been added from the entrance to the river bank. Overview: the site has become more built-up, with less green space; use the present perfect passive."
      ]
    },
    {
      id: "T1B10", kind: "map", difficulty: "harder", title: "Town square redevelopment plan",
      prompt: "The first map below shows Market Square in a town as it is now, and the second shows plans for its redevelopment.\n\n" + SUMMARISE,
      svg: square,
      keyFeatures: [
        "Unchanged: the High Street to the north, the town hall, the shops on the west side and the road along the western edge of the square.",
        "The roads on the east and south sides of the square will be removed and the square will be enlarged and pedestrianised; a fountain will replace the statue, and market stalls will be set up along the west side.",
        "The car park to the south will be turned into a garden with trees and a children's playground.",
        "The café on the east side will be extended, with outdoor seating in the square; the bus stop will move from the east road to the High Street, and cycle parking will be added beside the town hall.",
        "Future forms are needed ('will be', 'is to be', 'is planned'); overview: traffic removed from the square in favour of pedestrians and green space."
      ]
    }
  ];
})();
