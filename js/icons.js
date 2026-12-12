// Small line illustrations for paragraph labels (introduction, supporting paragraphs, conclusion, overview, details).
(function () {
  const S = (inner) => `<svg class="pico" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    // a door opening: the way in
    intro: S(`<path d="M8 27V6a1 1 0 0 1 1-1h11v22"/><path d="M20 5l5 2.5v19L20 24"/><circle cx="17" cy="16" r="1" fill="currentColor"/><path d="M4 27h24"/>`),
    // one pillar, numbered I
    body1: S(`<path d="M8 8h16M9 8v16M23 8v16M7 24h18M6 27h20M12 8v16M20 8v16"/><path d="M16 5v3"/>`),
    // two pillars, numbered II
    body2: S(`<path d="M4 8h10M5 8v16M13 8v16M3 24h12M18 8h10M19 8v16M27 8v16M17 24h12M2 27h28"/>`),
    // a tied ribbon: everything brought together
    conclusion: S(`<path d="M16 15c-3-5-9-6-11-2 2 4 8 4 11 2z"/><path d="M16 15c3-5 9-6 11-2-2 4-8 4-11 2z"/><path d="M16 15l-4 11M16 15l4 11"/><circle cx="16" cy="15" r="1.6" fill="currentColor"/>`),
    // a magnifying glass over a chart: the big picture
    overview: S(`<circle cx="13" cy="13" r="8"/><path d="M19 19l8 8"/><path d="M8 15l3-3 2 2 4-5"/>`),
    // detail 1: a bar chart with a tag
    details1: S(`<path d="M5 27h22M8 24V14M14 24V9M20 24V17M26 24V12"/><path d="M22 4h6v6l-3-2-3 2z"/>`),
    details2: S(`<path d="M5 27h22M8 24V18M14 24V12M20 24V7M26 24V15"/><path d="M4 4h6v6l-3-2-3 2z"/><path d="M12 4h6v6l-3-2-3 2z"/>`)
  };
  function pick(label) {
    const l = String(label || "").toLowerCase();
    if (l.startsWith("intro")) return "intro";
    if (l.startsWith("overview")) return "overview";
    if (l.startsWith("details 1") || l.startsWith("detail 1")) return "details1";
    if (l.startsWith("details 2") || l.startsWith("detail 2")) return "details2";
    if (l.startsWith("1st") || l.startsWith("first") || l.startsWith("body 1")) return "body1";
    if (l.startsWith("2nd") || l.startsWith("second") || l.startsWith("body 2")) return "body2";
    if (l.startsWith("conclusion")) return "conclusion";
    return null;
  }
  IELTS.paraIcon = (label) => { const k = pick(label); return k ? ICONS[k] : ""; };
})();
