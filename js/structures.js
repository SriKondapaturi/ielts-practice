/* Writing structures: the five Task 2 essay types, built from the IELTS Advantage Writing Structures Guide
   (blank structure, worked example, planning flow, checklist) plus a planner that fills the structure before writing. */
(function () {
  const { $, $$, esc, el, toast, modal, topbar, route, go, state, copyText } = IELTS;
  const homeBtn = () => { const b = el(`<button class="tbtn">Home</button>`); b.onclick = () => go("home"); return b; };

  // Each slot: key, label, hint, colour group (intro | a | b | neutral | concl)
  const STRUCTURES = {
    opinion: {
      name: "Opinion essay", cue: "To what extent do you agree or disagree? / Do you agree or disagree? / What is your opinion?",
      recognise: "The question asks for YOUR view on one statement. You take one clear side and defend it with two ideas; you do not need to present the other side.",
      paragraphs: [
        { name: "Introduction", slots: [["paraphrase", "Paraphrase the question", "Same meaning as the question statement, your words.", "intro"], ["opinion", "Clear opinion", "\"I completely agree that…\" or \"I disagree with this view because…\" (one sentence)", "neutral"], ["idea1", "Main idea 1", "Your first reason, in a few words.", "a"], ["idea2", "Main idea 2", "Your second reason.", "b"]] },
        { name: "1st supporting paragraph", slots: [["ts1", "Topic sentence (1)", "Main idea 1 as a full sentence.", "a"], ["ex1", "Explanation", "Why is this true? What does it lead to?", "neutral"], ["ex1b", "Explain further", "One more step of the reasoning.", "neutral"], ["eg1", "Example", "A specific case: a country, a company, a study (invented is fine if plausible), or your own experience.", "neutral"]] },
        { name: "2nd supporting paragraph", slots: [["ts2", "Topic sentence (2)", "Main idea 2 as a full sentence.", "b"], ["ex2", "Explanation", "Why?", "neutral"], ["ex2b", "Further explanation", "And so?", "neutral"], ["eg2", "Example", "Specific case.", "neutral"]] },
        { name: "Conclusion", slots: [["restate", "Restate opinion", "\"In conclusion, I believe that…\"", "intro"], ["sum1", "Summary of main idea 1", "", "a"], ["sum2", "Summary of main idea 2", "", "b"]] }
      ],
      example: { prompt: "Some people say that music is a good way of bringing people of different cultures and ages together. Do you agree or disagree?", fills: { paraphrase: "It is often claimed that music is an effective means of uniting those of varying backgrounds and age ranges.", opinion: "I agree.", idea1: "Shared interests.", idea2: "Can teach other people about your culture.", ts1: "People from many different countries are fans of the same artists.", ex1: "This gives people something in common.", ex1b: "Despite differences, they will have something they both love and will bond over this.", eg1: "K-Pop being popular in many different countries.", ts2: "When you meet someone new, you can teach them about your culture through music.", ex2: "Each country has a unique musical heritage.", ex2b: "It is very interesting to learn about different types of music and this brings people together.", eg2: "Ireland has a unique style of music, instruments and language.", restate: "I agree with this because…", sum1: "Commonalities.", sum2: "Teaching about unique musical culture." } },
      checklist: { planning: ["Did I read and understand the question?", "Did I decide on one clear opinion?", "Did I think of 2 main ideas that support it?", "Did I think of an explanation and an example for each?", "Did I follow the exact structure?"], writing: ["Does the first sentence mean the same as the question statement?", "Is my opinion stated clearly in the introduction?", "Are both main ideas named in the introduction?", "Do my topic sentences match the main ideas in the introduction?", "Have I explained each main idea and given one example?", "Does the conclusion restate my opinion and summarise both ideas?"], checking: ["Have I checked grammar (articles, agreement, tenses)?", "Have I varied vocabulary and replaced simple words where a precise higher-level word exists?", "Have I checked spelling and meaning errors?"] }
    },
    discussion: {
      name: "Discuss both views essay", cue: "Discuss both views and give your own opinion.",
      recognise: "Two opposing views are given. You present each one fairly, with an example, say which you disagree with and which you agree with, and give your opinion in the introduction and the conclusion.",
      paragraphs: [
        { name: "Introduction", slots: [["paraphrase", "Paraphrase", "Both views in one sentence, your words.", "intro"], ["view1", "Briefly outline viewpoint 1 (the one you disagree with)", "A few words.", "a"], ["view2", "Briefly outline viewpoint 2 (the one you agree with)", "A few words.", "b"], ["opinion", "State your opinion", "\"I agree that… because…\"", "neutral"]] },
        { name: "1st supporting paragraph (the view you disagree with)", slots: [["ts1", "Topic sentence (1)", "Viewpoint 1 as a full sentence (\"Those who favour… argue that…\").", "a"], ["ex1", "Explanation", "Why do people hold this view?", "neutral"], ["eg1", "Example", "A specific case.", "neutral"], ["dis1", "State that you disagree", "\"However, I do not share this view because…\"", "neutral"]] },
        { name: "2nd supporting paragraph (the view you agree with)", slots: [["ts2", "Topic sentence (2)", "Viewpoint 2 as a full sentence.", "b"], ["ex2", "Explanation", "", "neutral"], ["eg2", "Example", "", "neutral"], ["agr2", "State that you agree", "\"I agree with this because…\"", "neutral"]] },
        { name: "Conclusion", slots: [["concl1", "In conclusion, although + viewpoint 1 + your opinion about it", "", "a"], ["concl2", "+ why you agree with viewpoint 2", "", "b"]] }
      ],
      example: { prompt: "Some think individuals should support themselves after retirement, while others believe the government should be responsible for providing them with financial assistance. Discuss both views and give your own opinion.", fills: { paraphrase: "While some believe governments should provide retired citizens with financial aid, others are of the opinion that retirees should make provisions for themselves.", view1: "Promotes a culture of hard work in society.", view2: "More equal.", opinion: "I agree that the government should do it because it is fairer.", ts1: "Promotes a culture of hard work in society.", ex1: "If people know they have no help, they will have to work harder.", eg1: "United States.", dis1: "Disagree because hard work does not always lead to more money.", ts2: "More equal.", ex2: "The majority of people do not have high-paying jobs.", eg2: "UK.", agr2: "Agree because it's fair.", concl1: "In conclusion, although it may make some people work harder, hard work doesn't ensure wealth", concl2: "it's fairer that the government provides a retirement income for everyone." } },
      checklist: { planning: ["Did I identify both views correctly?", "Did I decide which view I agree with?", "Did I think of one explanation and one example for each view?", "Did I follow the exact structure?"], writing: ["Does the paraphrase cover both views?", "Is my opinion in the introduction?", "Does paragraph 1 present the view I disagree with, then say that I disagree and why?", "Does paragraph 2 present the view I agree with, then say that I agree and why?", "Does the conclusion mention both views and restate my opinion?"], checking: ["Grammar checked?", "Vocabulary varied?", "Spelling and meaning errors checked?"] }
    },
    advantages: {
      name: "Advantages and disadvantages essay", cue: "What are the advantages and disadvantages of…? / Do the advantages outweigh the disadvantages?",
      recognise: "Two advantages and two disadvantages, each explained; one example in each body paragraph. If the question asks whether the advantages outweigh the disadvantages, say which side wins in the introduction and conclusion.",
      paragraphs: [
        { name: "Introduction", slots: [["paraphrase", "Paraphrase", "", "intro"], ["advs", "Briefly state 2 advantages", "A few words each.", "a"], ["disadvs", "Briefly state 2 disadvantages", "", "b"]] },
        { name: "1st supporting paragraph (advantages)", slots: [["ts1", "Topic sentence 1: state advantage 1", "", "a"], ["ex1", "Explain advantage 1", "", "neutral"], ["ts1b", "Topic sentence 2: state advantage 2", "", "a"], ["ex1b", "Explain advantage 2 + give an example", "", "neutral"]] },
        { name: "2nd supporting paragraph (disadvantages)", slots: [["ts2", "Topic sentence 1: state disadvantage 1", "", "b"], ["ex2", "Explain disadvantage 1", "", "neutral"], ["ts2b", "Topic sentence 2: state disadvantage 2", "", "b"], ["ex2b", "Explain disadvantage 2 + give an example", "", "neutral"]] },
        { name: "Conclusion", slots: [["concl1", "In conclusion, summarise both advantages", "", "a"], ["concl2", "Summarise both disadvantages (and, if asked, which outweighs)", "", "b"]] }
      ],
      example: { prompt: "In many countries, it is now possible to buy food that has been imported from all over the world. What are the advantages and disadvantages of this development?", fills: { paraphrase: "Shoppers in much of the world can now choose produce grown on other continents.", advs: "The availability of products + more markets open for producers.", disadvs: "Carbon emissions + higher prices.", ts1: "The availability of products.", ex1: "Can eat fruit all year round because not dependent on climate.", ts1b: "More markets open for producers.", ex1b: "Can sell all over the world e.g. corn in USA.", ts2: "Carbon emissions.", ex2: "Long distance shipping requires burning of fossil fuels.", ts2b: "Higher prices.", ex2b: "Shipping costs increase prices e.g. dragon fruit from Vietnam.", concl1: "The availability of products + more markets open for producers.", concl2: "Carbon emissions + higher prices." } },
      checklist: { planning: ["Did I think of 2 advantages?", "Did I pick 2 disadvantages?", "Did I think of explanations and examples?", "Do these make sense?", "Did I follow the exact structure?"], writing: ["Does the first sentence mean the same as the question statement?", "Are the advantages clearly outlined in the introduction?", "Are the disadvantages clearly outlined in the introduction?", "Do my topic sentences match the ideas in my introduction?", "Have I explained each idea and given one example per body paragraph?", "Have I clearly summarised advantages and disadvantages in the conclusion?"], checking: ["Grammar checked?", "Vocabulary varied, simple words upgraded where precise?", "Spelling and meaning errors checked?"] }
    },
    "problem-solution": {
      name: "Problem and solution essay", cue: "What problems does this cause, and what are some possible solutions? / What are the causes of this and how can it be tackled?",
      recognise: "Two problems (or causes) and two solutions. Each solution should answer one of the problems. One example in each body paragraph.",
      paragraphs: [
        { name: "Introduction", slots: [["paraphrase", "Paraphrase", "", "intro"], ["probs", "Briefly state 2 problems", "", "a"], ["sols", "Briefly state 2 solutions", "", "b"]] },
        { name: "1st supporting paragraph (problems)", slots: [["ts1", "Topic sentence 1: state problem 1", "", "a"], ["ex1", "Explain problem 1", "", "neutral"], ["ts1b", "Topic sentence 2: state problem 2", "", "a"], ["ex1b", "Explain problem 2 + give an example", "", "neutral"]] },
        { name: "2nd supporting paragraph (solutions)", slots: [["ts2", "Topic sentence 1: state solution 1", "", "b"], ["ex2", "Explain solution 1", "", "neutral"], ["ts2b", "Topic sentence 2: state solution 2", "", "b"], ["ex2b", "Explain solution 2 + give an example", "", "neutral"]] },
        { name: "Conclusion", slots: [["concl1", "In conclusion, summarise both problems", "", "a"], ["concl2", "Summarise both solutions", "", "b"]] }
      ],
      example: { prompt: "More and more people are buying products online. What problems are associated with this, and what are some possible solutions?", fills: { paraphrase: "A growing share of shopping now happens on the internet rather than in shops.", probs: "Increase in credit card fraud and low-quality products.", sols: "Improve online security and transparent customer complaints.", ts1: "Increase in credit card fraud.", ex1: "Online shopping requires the use of credit cards which can be targeted by criminals.", ts1b: "Some online shops sell fake products.", ex1b: "Easy to trick people online by showing fake items e.g. luxury handbags.", ts2: "Improve cyber security.", ex2: "Third party verification.", ts2b: "Publish real customer complaints on website.", ex2b: "This will alert new customers to problems e.g. 5 star rating system.", concl1: "Increase in credit card fraud and low-quality products.", concl2: "Improve online security and transparent customer complaints." } },
      checklist: { planning: ["Did I identify 2 problems (or causes) the question actually asks about?", "Does each solution address one of the problems?", "Explanations and examples ready?", "Did I follow the exact structure?"], writing: ["Does the paraphrase keep the meaning?", "Are both problems and both solutions in the introduction?", "Do topic sentences match the introduction?", "One example in each body paragraph?", "Conclusion summarises problems then solutions?"], checking: ["Grammar checked?", "Vocabulary varied?", "Spelling and meaning errors checked?"] }
    },
    "two-part": {
      name: "Two-part (double question) essay", cue: "Why is this happening? Is this a positive or negative development? / What are the reasons for this? What effects does it have?",
      recognise: "Two separate questions. Answer the first directly in the introduction and paragraph 1, the second in the introduction and paragraph 2. Missing one question caps Task Response at 5.",
      paragraphs: [
        { name: "Introduction", slots: [["paraphrase", "Paraphrase", "", "intro"], ["ans1", "Directly answer the 1st question", "One short clause.", "a"], ["ans2", "Directly answer the 2nd question", "", "b"]] },
        { name: "1st supporting paragraph (1st question)", slots: [["ts1", "Topic sentence 1: answer question 1", "", "a"], ["ex1", "Explain", "", "neutral"], ["ex1b", "Explain further", "", "neutral"], ["eg1", "Example", "", "neutral"]] },
        { name: "2nd supporting paragraph (2nd question)", slots: [["ts2", "Topic sentence 2: answer question 2", "", "b"], ["ex2", "Explain", "", "neutral"], ["ex2b", "Explain further", "", "neutral"], ["eg2", "Example", "", "neutral"]] },
        { name: "Conclusion", slots: [["concl1", "In conclusion, summarise the answer to question 1", "", "a"], ["concl2", "Summarise the answer to question 2", "", "b"]] }
      ],
      example: { prompt: "In some countries, an increasing number of people are choosing not to have children. Why do you think this is happening? Is this a positive or negative development?", fills: { paraphrase: "A rising number of adults in certain nations are deciding to remain childless.", ans1: "Prepare for retirement.", ans2: "Positive because do not feel guilt.", ts1: "Topic sentence 1: Prepare for retirement.", ex1: "In the past it was financially viable to have children and prepare for retirement.", ex1b: "Living expenses have now increased.", eg1: "UK increased retirement age.", ts2: "Topic sentence 2: Positive: do not feel guilt.", ex2: "Many people feel pressure from family and society.", ex2b: "Now people accept this as a pragmatic decision.", eg2: "Single mothers in western countries.", concl1: "Prepare for retirement.", concl2: "Positive: do not feel guilty." } },
      checklist: { planning: ["Did I find BOTH questions?", "One direct answer to each?", "Explanation, further explanation and example for each?", "Did I follow the exact structure?"], writing: ["Paraphrase keeps the meaning?", "Both answers in the introduction?", "Paragraph 1 answers question 1 only; paragraph 2 answers question 2 only?", "One example per paragraph?", "Conclusion summarises both answers?"], checking: ["Grammar checked?", "Vocabulary varied?", "Spelling and meaning errors checked?"] }
    }
  };
  STRUCTURES["positive-negative"] = Object.assign({}, STRUCTURES.opinion, { name: "Positive or negative development (opinion structure)", cue: "Is this a positive or negative development?", recognise: "Decide: positive, negative, or mostly one with a small concession. Then it is an opinion essay: clear view in the introduction, two reasons, each explained with an example." });
  const FLOW = [["Prewriting", ["Read the question twice; identify the essay type", "Generate the ideas the structure needs (two per side, or two per question)", "Populate the structure in note form: this is your plan"]], ["Drafting", ["Write the introduction from the plan", "Write the two main body paragraphs: topic sentence, explanation, example"]], ["Concluding", ["Look at your introduction and write the conclusion from it: same ideas, new words"]], ["Vocabulary", ["Vary any repeated words", "Replace lower-level words with precise higher-level ones where you are sure of them"]], ["Grammar", ["Correct articles, agreement, tenses and sentence boundaries", "Then move to Task 1"]]];
  const COLOUR = { intro: "s-intro", a: "s-a", b: "s-b", neutral: "s-n" };
  const PLAN_PROMPTS = [
    ["opinion", "Some people think that governments should spend money on public services rather than on the arts. To what extent do you agree or disagree?"],
    ["opinion", "Children today spend too much time on screens and not enough time outdoors. Do you agree or disagree?"],
    ["discussion", "Some people believe that unpaid community service should be a compulsory part of high school programmes. Others think students should focus only on their studies. Discuss both views and give your own opinion."],
    ["discussion", "Some say that international tourism benefits the countries visited, while others believe it harms them. Discuss both views and give your opinion."],
    ["advantages", "More and more people are working from home rather than in an office. What are the advantages and disadvantages of this trend?"],
    ["advantages", "In many cities, car use is being restricted in the centre. Do the advantages of this outweigh the disadvantages?"],
    ["problem-solution", "In many countries, the number of people living alone is rising. What problems does this cause, and what measures could be taken?"],
    ["problem-solution", "Many university graduates cannot find work in the field they studied. What are the causes of this, and what solutions can you suggest?"],
    ["two-part", "Fewer young people are choosing to learn traditional crafts and skills. Why is this happening? Is this a positive or negative development?"],
    ["two-part", "People are buying more goods than they need. What are the reasons for this? What effects does it have on society?"]
  ];
  IELTS.STRUCTURES = STRUCTURES; IELTS.PLAN_PROMPTS = PLAN_PROMPTS;
  IELTS.structureFor = type => STRUCTURES[type] || STRUCTURES.opinion;
  IELTS.structureSummary = type => { const s = IELTS.structureFor(type); return s.paragraphs.map(p => p.name + ": " + p.slots.map(x => x[1]).join("; ")).join(" | "); };

  function slotBox(slot, value, editable) {
    const [key, label, hint, group] = slot;
    return `<div class="slot ${COLOUR[group]}"><div class="sl">${esc(label)}</div>${editable ? `<textarea data-slot="${key}" placeholder="${esc(hint || "")}">${esc(value || "")}</textarea>` : `<div class="sv">${value ? esc(value) : `<span class="muted">${esc(hint || "")}</span>`}</div>`}</div>`;
  }

  route("writing-structures", (app, p) => {
    app.appendChild(topbar({ title: "Writing structures", buttons: [homeBtn()] }));
    const type = p && p.type && STRUCTURES[p.type] ? p.type : "opinion";
    const S = STRUCTURES[type];
    const tab = (p && p.tab) || "structure";
    const types = ["opinion", "discussion", "advantages", "problem-solution", "two-part"];
    const wrap = el(`<div class="home structures"><div class="breadcrumb"><a href="#home">Home</a> › <a href="#writing">Writing</a> › Structures</div>
      <h1>Task 2 structures</h1>
      <p class="muted" style="max-width:70ch">Five essay types, five structures. Identify the type from the question wording, plan by filling the structure in note form, then write from the plan. These follow the IELTS Advantage Writing Structures Guide you were given; the examples are kept short on purpose, a plan is notes, not sentences.</p>
      <div class="typepick">${types.map(t => `<button class="pp ${t === type ? "on" : ""}" data-t="${t}"><b>${esc(STRUCTURES[t].name.replace(" essay", ""))}</b><span>${esc(STRUCTURES[t].cue.split(" / ")[0])}</span></button>`).join("")}</div>
      <div class="card recog"><b>How to recognise it:</b> ${esc(S.cue)}<br><span class="muted">${esc(S.recognise)}</span></div>
      <div class="viewswitch">${[["structure", "Blank structure"], ["example", "Worked example"], ["flow", "Flowchart"], ["checklist", "Checklist"], ["plan", "Plan an essay"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}">${l}</button>`).join("")}</div>
      <div id="pane"></div>
    </div>`);
    $$(".typepick .pp", wrap).forEach(b => b.onclick = () => go("writing-structures", { type: b.dataset.t, tab }));
    $$(".viewswitch button", wrap).forEach(b => b.onclick = () => go("writing-structures", { type, tab: b.dataset.tab }));
    const pane = $("#pane", wrap);
    const paragraphsHtml = (fills, editable) => S.paragraphs.map((pg, i) => `<div class="para-row"><div class="pname p${i}">${IELTS.paraIcon(pg.name)}${esc(pg.name)}</div><div class="slots">${pg.slots.map(sl => slotBox(sl, fills ? fills[sl[0]] : "", editable)).join("")}</div></div>`).join("");
    if (tab === "structure") pane.innerHTML = `<div class="legend"><span class="s-intro">Paraphrase / conclusion opener</span><span class="s-a">Side or idea 1</span><span class="s-b">Side or idea 2</span><span class="s-n">Explanation, example, opinion</span></div>${paragraphsHtml(null, false)}<p class="muted" style="margin-top:12px">Every element has its place; the examiner finds your ideas where they expect them. Two developed ideas beat four thin ones.</p>`;
    if (tab === "example") pane.innerHTML = `<div class="card qbox">${esc(S.example.prompt)}</div>${paragraphsHtml(S.example.fills, false)}<p class="muted" style="margin-top:12px">Notice how short the notes are. The plan takes 5 minutes; the sentences come when you write.</p>`;
    if (tab === "flow") pane.innerHTML = `<div class="flow">${FLOW.map(([stage, steps]) => `<div class="stage"><div class="sname">${stage}</div><ol>${steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>`).join("")}</div><p class="muted">Use the populated structure to write; use the introduction to write the conclusion; vocabulary and grammar passes come last, then Task 1 if you are in a full test.</p>`;
    if (tab === "checklist") {
      const key = "chk_" + type; const saved = JSON.parse(sessionStorage.getItem(key) || "{}");
      pane.innerHTML = `<div class="checks">${[["Planning", S.checklist.planning], ["Writing", S.checklist.writing], ["Checking", S.checklist.checking]].map(([h, items], gi) => `<div class="card"><h3>${h}</h3>${items.map((it, i) => `<label class="ck"><input type="checkbox" data-k="${gi}-${i}" ${saved[gi + "-" + i] ? "checked" : ""}> ${esc(it)}</label>`).join("")}</div>`).join("")}</div><div class="row" style="margin-top:10px"><button class="btn" id="reset">Clear ticks</button><span class="muted">Run through this after every practice essay, before you read the marking.</span></div>`;
      $$("input", pane).forEach(c => c.onchange = () => { saved[c.dataset.k] = c.checked; sessionStorage.setItem(key, JSON.stringify(saved)); });
      $("#reset", pane).onclick = () => { sessionStorage.removeItem(key); go("writing-structures", { type, tab }); };
    }
    if (tab === "plan") {
      const tests = (window.WRITING_TESTS || []).filter(t => (t.task2.type === type) || (type === "opinion" && t.task2.type === "positive-negative"));
      const bank = PLAN_PROMPTS.filter(x => x[0] === type).map(x => x[1]);
      const saved = JSON.parse(localStorage.getItem("ielts_plan_" + type) || "null") || {};
      pane.innerHTML = `<div class="card"><h3>1. The question</h3><div class="row"><select id="src" style="max-width:100%">${tests.map(t => `<option value="t:${t.id}">${esc(t.title)}: ${esc(t.task2.prompt.split("\n")[0].slice(0, 90))}…</option>`).join("")}${bank.map((q, i) => `<option value="b:${i}">Practice question ${i + 1}: ${esc(q.slice(0, 90))}…</option>`).join("")}<option value="own">Type my own question</option></select></div><textarea id="q" style="width:100%;height:80px;margin-top:8px" placeholder="The full question">${esc(saved.q || "")}</textarea><p class="muted" style="margin:6px 0 0">Plan for 10 minutes at most. Notes, not sentences. Then press "Write this essay".</p></div>
        <h3 style="margin-top:16px">2. Fill the structure</h3>${paragraphsHtml(saved.fills || {}, true)}
        <div class="row" style="margin-top:14px"><button class="btn primary" id="write">Write this essay (40 min, timed)</button><button class="btn" id="copy">Copy the plan</button><button class="btn" id="clear">Clear</button><span class="muted" id="st"></span></div>`;
      const src = $("#src", pane), q = $("#q", pane);
      const mrow = el(`<div class="row" style="margin-top:8px"></div>`); q.after(mrow);
      const paintModel = () => { mrow.innerHTML = ""; if (!IELTS.models) return; const v = src.value; const key = v.startsWith("t:") ? v.slice(2) + ":T2" : v.startsWith("b:") ? "PLAN:" + (IELTS.PLAN_PROMPTS.findIndex(x => x[1] === bank[+v.slice(2)])) : null; const b = key && IELTS.models.button(key, {}, "See a Band 8 model answer for this question"); if (b) mrow.appendChild(b); };
      const setQ = () => { const v = src.value; if (v.startsWith("t:")) q.value = tests.find(t => t.id === v.slice(2)).task2.prompt; else if (v.startsWith("b:")) q.value = bank[+v.slice(2)]; };
      if (p && p.prompt) { const ti = tests.find(t => t.task2.prompt === p.prompt), bi = bank.indexOf(p.prompt); src.value = ti ? "t:" + ti.id : bi >= 0 ? "b:" + bi : "own"; q.value = p.prompt; $$("textarea[data-slot]", pane).forEach(t => { if (saved.q && saved.q !== p.prompt) t.value = ""; }); }
      else if (!saved.q) setQ(); src.onchange = () => { setQ(); paintModel(); }; paintModel();
      const collect = () => { const fills = {}; $$("textarea[data-slot]", pane).forEach(t => fills[t.dataset.slot] = t.value); const o = { type, q: q.value, fills, src: src.value, savedAt: Date.now() }; localStorage.setItem("ielts_plan_" + type, JSON.stringify(o)); return o; };
      pane.addEventListener("input", () => { collect(); $("#st", pane).textContent = "Saved"; });
      $("#clear", pane).onclick = () => { localStorage.removeItem("ielts_plan_" + type); go("writing-structures", { type, tab }); };
      $("#copy", pane).onclick = () => { const o = collect(); copyText(planText(o)); };
      $("#write", pane).onclick = () => { const o = collect(); if (!o.q.trim()) return toast("Choose or type a question first"); sessionStorage.setItem("ielts_active_plan", JSON.stringify(o)); if (o.src && o.src.startsWith("t:")) go("writing-instr", { testId: o.src.slice(2), scope: "T2", planned: 1 }); else { const bk = (window.TASK2_BANK || []).find(b => b.prompt === o.q); if (bk) go("writing-instr", { testId: bk.id, scope: "T2", planned: 1 }); else go("writing-instr", { testId: "CUSTOM", scope: "T2", planned: 1, prompt: o.q, type }); } };
    }
    app.appendChild(wrap);
  });
  function planText(o) { const S = STRUCTURES[o.type]; return `QUESTION: ${o.q}\nESSAY TYPE: ${S.name}\n\n` + S.paragraphs.map(pg => pg.name.toUpperCase() + "\n" + pg.slots.map(sl => `- ${sl[1]}: ${o.fills[sl[0]] || ""}`).join("\n")).join("\n\n"); }
  IELTS.planText = planText;
  IELTS.activePlan = () => { try { return JSON.parse(sessionStorage.getItem("ielts_active_plan") || "null"); } catch (e) { return null; } };
})();
