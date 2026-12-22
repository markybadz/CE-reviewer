// Print view: pick questions (or let the app pick) and print them, or save them as a PDF, on a clean black-on-white page.
// app.js picks this up through window.EXTRA_VIEWS (nav button data-go="print").
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const app = () => document.getElementById("app");
  const LETTERS = "ABCDEFGH";
  const DIFFS = { easy: "Easy", medium: "Medium", hard: "Hard" };
  const diffOf = (q) => (DIFFS[q.difficulty] ? q.difficulty : "medium");
  const IS_APK = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  // Android app: the WebView ignores window.print(), so use the app's native WebPrint plugin
  // (android-native/MainActivity.java), which opens the system print dialog with "Save as PDF".
  const NATIVE_PRINT = IS_APK && window.Capacitor.isPluginAvailable && window.Capacitor.isPluginAvailable("WebPrint")
    ? (window.Capacitor.registerPlugin ? window.Capacitor.registerPlugin("WebPrint") : window.Capacitor.Plugins.WebPrint) : null;
  const LIST_MAX = 150;

  const S = { subjects: null, diff: "any", source: "all", query: "", picked: new Set(), randomN: 20, title: "CE Board Practice Set", key: true, solutions: false, tags: true, shown: LIST_MAX };
  const SOURCES = {
    all: ["All questions", () => true],
    recent: ["Recent board types (2018–2025)", (q) => /20(1[89]|2\d)/.test(q.source || "")],
    boards: ["All board-type problems", (q) => !!q.source],
    fixed: ["Fixed questions (no random numbers)", (q) => !q.generated],
    random: ["Random numbers (new every time)", (q) => !!q.generated],
  };
  // Random-number questions are rebuilt on every load, so a picked one is kept by id only for this visit.
  const byId = () => new Map((window.QUESTIONS || []).map((q) => [q.id, q]));

  function pool() {
    const subs = S.subjects || Object.keys(window.SUBJECTS || {});
    const text = S.query.trim().toLowerCase();
    return (window.QUESTIONS || []).filter((q) => subs.includes(q.subject) && SOURCES[S.source][1](q)
      && (S.diff === "any" || diffOf(q) === S.diff)
      && (!text || (q.topic + " " + q.q + " " + (q.source || "")).toLowerCase().includes(text)));
  }

  function render() {
    const subjects = window.SUBJECTS || {};
    if (!S.subjects) S.subjects = Object.keys(subjects);
    const list = pool();
    const shown = list.slice(0, S.shown);
    app().innerHTML = `
      <h2>Print questions</h2>
      <p class="sub">Pick the questions you want, then print them or save as PDF. Pages print black on white whatever theme you use.</p>
      <div class="card">
        <div class="chips">${Object.keys(subjects).map((s) => `<button class="chip ${S.subjects.includes(s) ? "on" : ""}" data-ps="${s}" aria-pressed="${S.subjects.includes(s)}">${s}</button>`).join("")}</div>
        <label class="row">Questions from
          <select id="pSource">${Object.entries(SOURCES).map(([k, [l]]) => `<option value="${k}" ${S.source === k ? "selected" : ""}>${l}</option>`).join("")}</select>
        </label>
        <label class="row">Difficulty
          <select id="pDiff"><option value="any">Any</option>${Object.entries(DIFFS).map(([d, l]) => `<option value="${d}" ${S.diff === d ? "selected" : ""}>${l}</option>`).join("")}</select>
        </label>
        <input id="pSearch" class="nsearch" type="search" placeholder="Search topic or words (e.g. Manning, beam, curve)" value="${esc(S.query)}" />
        <div class="muted small">${list.length} questions match</div>
        <div class="actions tight">
          <label class="row" style="margin:0">Pick at random <input id="pN" type="number" inputmode="numeric" min="1" value="${S.randomN}" style="width:5em" /></label>
          <button class="btn ghost" id="pRand">Pick random</button>
          <button class="btn ghost" id="pAll">Select all shown</button>
          <button class="btn ghost" id="pClear">Clear</button>
        </div>
      </div>
      <div class="card">
        <label class="row">Title <input id="pTitle" type="text" value="${esc(S.title)}" style="flex:1" /></label>
        <label class="row"><input id="pKey" type="checkbox" ${S.key ? "checked" : ""} /> Answer key on a separate last page</label>
        <label class="row"><input id="pSol" type="checkbox" ${S.solutions ? "checked" : ""} /> Include solutions in the answer key</label>
        <label class="row"><input id="pTags" type="checkbox" ${S.tags ? "checked" : ""} /> Show subject, topic and difficulty on each item</label>
        <div class="actions">
          <button class="btn" id="pPrint" ${S.picked.size ? "" : "disabled"}>Print / Save as PDF (${S.picked.size})</button>
          ${IS_APK && !NATIVE_PRINT ? `<button class="btn ghost" id="pFile" ${S.picked.size ? "" : "disabled"}>Save as file to print</button>` : ""}
        </div>
        <p class="muted small">${NATIVE_PRINT ? "In the print window, choose “Save as PDF” as the printer to get a PDF file, or pick your printer." : IS_APK ? "In the Android app, if Print does nothing, use “Save as file to print”, then open the saved file in your phone's browser and choose Print, then Save as PDF." : "In the print window, choose “Save as PDF” as the printer to get a PDF file."}</p>
      </div>
      <div id="pList">${shown.map((q) => `
        <label class="card pickrow">
          <input type="checkbox" data-pq="${esc(q.id)}" ${S.picked.has(q.id) ? "checked" : ""} />
          <span><span class="tag">${q.subject}</span> <span class="tag diff-${diffOf(q)}">${DIFFS[diffOf(q)]}</span> <span class="muted small">${esc(q.topic)}${q.source ? " · " + esc(q.source) : ""}</span><br>${esc(String(q.q).slice(0, 160))}${q.q.length > 160 ? "…" : ""}</span>
        </label>`).join("")}
        ${list.length > shown.length ? `<button class="btn ghost" id="pMore">Show more (${list.length - shown.length} left)</button>` : ""}
      </div>`;
    wire(list);
  }

  function wire(list) {
    const $ = (s) => app().querySelector(s);
    app().querySelectorAll("[data-ps]").forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.ps;
      S.subjects = S.subjects.includes(c) ? S.subjects.filter((x) => x !== c) : [...S.subjects, c];
      S.shown = LIST_MAX; render();
    }));
    $("#pSource").addEventListener("change", (e) => { S.source = e.target.value; S.shown = LIST_MAX; render(); });
    $("#pDiff").addEventListener("change", (e) => { S.diff = e.target.value; S.shown = LIST_MAX; render(); });
    $("#pSearch").addEventListener("change", (e) => { S.query = e.target.value; S.shown = LIST_MAX; render(); });
    $("#pN").addEventListener("change", (e) => { S.randomN = Math.max(1, parseInt(e.target.value, 10) || 1); });
    $("#pRand").addEventListener("click", () => {
      const a = list.slice();
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      S.picked = new Set(a.slice(0, S.randomN).map((q) => q.id)); render();
    });
    $("#pAll").addEventListener("click", () => { list.slice(0, S.shown).forEach((q) => S.picked.add(q.id)); render(); });
    $("#pClear").addEventListener("click", () => { S.picked.clear(); render(); });
    $("#pTitle").addEventListener("input", (e) => { S.title = e.target.value; });
    $("#pKey").addEventListener("change", (e) => { S.key = e.target.checked; });
    $("#pSol").addEventListener("change", (e) => { S.solutions = e.target.checked; if (e.target.checked) { S.key = true; $("#pKey").checked = true; } });
    $("#pTags").addEventListener("change", (e) => { S.tags = e.target.checked; });
    app().querySelectorAll("[data-pq]").forEach((c) => c.addEventListener("change", () => {
      if (c.checked) S.picked.add(c.dataset.pq); else S.picked.delete(c.dataset.pq);
      const n = S.picked.size, b = $("#pPrint"), f = $("#pFile");
      b.disabled = !n; b.textContent = `Print / Save as PDF (${n})`; if (f) f.disabled = !n;
    }));
    const more = $("#pMore"); if (more) more.addEventListener("click", () => { S.shown += LIST_MAX; render(); });
    $("#pPrint").addEventListener("click", doPrint);
    const f = $("#pFile"); if (f) f.addEventListener("click", saveFile);
  }

  function chosen() { const m = byId(); return [...S.picked].map((id) => m.get(id)).filter(Boolean); }

  // The printable sheet: questions in the order picked in the list, choices in their stored order (the key refers to these letters).
  function sheetHtml(qs) {
    const date = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    const items = qs.map((q, i) => `
      <section class="pq">
        ${S.tags ? `<div class="pmeta">${esc(q.subject)} · ${esc(q.topic)} · ${DIFFS[diffOf(q)]}${q.source ? " · " + esc(q.source) : ""}</div>` : ""}
        <p class="pstem"><b>${i + 1}.</b> ${esc(q.q)}</p>
        ${q.fig ? `<div class="pfig">${q.fig}</div>` : ""}
        <ol class="pch">${q.choices.map((c, k) => `<li><b>${LETTERS[k]}.</b> ${esc(c)}</li>`).join("")}</ol>
      </section>`).join("");
    const key = S.key ? `
      <section class="pkey">
        <h2>Answer key</h2>
        ${S.solutions ? qs.map((q, i) => `<div class="psol"><b>${i + 1}. ${LETTERS[q.answer]}.</b> ${esc(q.choices[q.answer])}<div>${esc(q.solution || "")}</div></div>`).join("")
          : `<table class="pkt">${qs.map((q, i) => `<tr><td>${i + 1}</td><td>${LETTERS[q.answer]}</td></tr>`).join("")}</table>`}
      </section>` : "";
    return `<header class="ptitle"><h1>${esc(S.title || "CE Board Practice Set")}</h1><div>${qs.length} items · ${esc(date)} · Inhinyero: CE Board Reviewer</div><div class="pname">Name: ____________________ &nbsp; Score: ______ / ${qs.length}</div></header>${items}${key}`;
  }

  const PRINT_CSS = `
    @page { margin: 16mm 14mm; }
    body { margin: 0; background: #fff; color: #000; font: 11.5pt/1.4 Georgia, "Times New Roman", serif; }
    .ptitle { border-bottom: 2px solid #000; margin-bottom: 12pt; padding-bottom: 6pt; }
    .ptitle h1 { margin: 0 0 4pt; font-size: 18pt; }
    .pname { margin-top: 8pt; }
    .pq { break-inside: avoid; page-break-inside: avoid; margin: 0 0 14pt; }
    .pmeta { font: 8.5pt Arial, sans-serif; color: #444; margin-bottom: 2pt; }
    .pstem { margin: 0 0 4pt; }
    .pch { list-style: none; margin: 0; padding-left: 16pt; }
    .pch li { margin: 1pt 0; }
    .pfig { text-align: center; margin: 4pt 0; }
    .pfig svg { max-width: 70%; max-height: 60mm; height: auto; color: #000; }
    .pkey { break-before: page; page-break-before: always; }
    .pkt { border-collapse: collapse; columns: 2; }
    .pkt td { border: 1px solid #000; padding: 2pt 10pt; text-align: center; }
    .psol { break-inside: avoid; margin: 0 0 8pt; }`;

  function doPrint() {
    const qs = chosen(); if (!qs.length) return;
    const el = document.createElement("div");
    el.id = "printSheet"; el.innerHTML = sheetHtml(qs);
    document.body.appendChild(el);
    document.body.classList.add("printing");
    const done = () => { document.body.classList.remove("printing"); el.remove(); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    if (NATIVE_PRINT) {
      // The print dialog lays the page out while it is open, so keep the sheet until the user comes back.
      const back = () => { if (!document.hidden) { document.removeEventListener("visibilitychange", back); setTimeout(done, 500); } };
      setTimeout(() => document.addEventListener("visibilitychange", back), 300);
      NATIVE_PRINT.print({ name: S.title || "Inhinyero practice set" }).catch(() => done());
      setTimeout(() => { if (document.body.contains(el)) done(); }, 10 * 60000);
      return;
    }
    try { window.print(); } catch (_) { done(); }
    // Some webviews never fire afterprint, so clean up after a while anyway.
    setTimeout(() => { if (document.body.contains(el)) done(); }, 60000);
  }

  function saveFile() {
    const qs = chosen(); if (!qs.length) return;
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(S.title)}</title><style>${PRINT_CSS} body{padding:12px;max-width:800px;margin:auto}</style></head><body>${sheetHtml(qs)}<script>window.addEventListener("load",function(){setTimeout(function(){window.print()},400)})<\/script></body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const a = document.createElement("a");
    a.href = url; a.download = (S.title || "practice-set").replace(/[^\w-]+/g, "-") + ".html";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  // Print rules live in the page so the sheet prints even when the app theme is dark or night.
  const st = document.createElement("style");
  st.textContent = `
    #printSheet { display: none; }
    .pickrow { display: flex; gap: 10px; align-items: flex-start; cursor: pointer; margin: 6px 0; }
    .pickrow input { margin-top: 4px; width: 20px; height: 20px; flex: none; }
    @media print {
      body.printing > *:not(#printSheet) { display: none !important; }
      body.printing { background: #fff !important; color: #000 !important; }
      body.printing #printSheet { display: block; }
      ${PRINT_CSS}
    }`;
  document.head.appendChild(st);

  window.EXTRA_VIEWS = Object.assign(window.EXTRA_VIEWS || {}, { print: render });
})();
