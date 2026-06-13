/* ============================================================
   Unreal C++ Roadmap - shared renderer + interactive features
   ============================================================ */
(function () {
  "use strict";
  const R = window.ROADMAP;
  const PAGE = document.body.getAttribute("data-page") || "index";
  const LS_KEY = "ue_roadmap_progress_v1";

  /* ---------- tiny helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const norm = (s) => String(s).replace(/[^A-Za-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function md(s) {
    if (!s) return "";
    s = escapeHtml(s);
    s = s.replace(/\\\*/g, "\u0001"); // protect literal asterisks
    s = s.replace(/`([^`]+)`/g, (m, c) => "<code>" + c + "</code>");
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    s = s.replace(/\u0001/g, "*");
    return s;
  }
  function plain(s) {
    // strip md to plain text for search/snippets
    return String(s || "")
      .replace(/\\\*/g, "*")
      .replace(/[`*]/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  }

  /* ---------- progress (with safe storage fallback) ---------- */
  function safeRead() {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || "[]"); }
    catch (_) { return []; }
  }
  function safeWrite(arr) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(arr)); } catch (_) {}
  }
  function safeRemove() {
    try { localStorage.removeItem(LS_KEY); } catch (_) {}
  }
  const Progress = {
    set: new Set(safeRead()),
    has(k) { return this.set.has(k); },
    toggle(k) {
      if (this.set.has(k)) this.set.delete(k); else this.set.add(k);
      safeWrite([...this.set]);
    },
    clear() { this.set.clear(); safeRemove(); },
  };
  function topicKey(page, num) { return page + ":t:" + norm(num); }
  function msKey(page, i) { return page + ":m:" + i; }
  function phaseUnitKeys(p) {
    const keys = p.topics.map((t) => topicKey(p.page, t.num));
    if (p.milestone && p.milestone.items) p.milestone.items.forEach((_, i) => keys.push(msKey(p.page, i)));
    return keys;
  }
  function phasePct(p) {
    const keys = phaseUnitKeys(p);
    if (!keys.length) return 0;
    const done = keys.filter((k) => Progress.has(k)).length;
    return Math.round((done / keys.length) * 100);
  }
  function overall() {
    let total = 0, done = 0;
    R.phases.forEach((p) => {
      const keys = phaseUnitKeys(p);
      total += keys.length;
      done += keys.filter((k) => Progress.has(k)).length;
    });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  /* ---------- chrome: topbar + sidebar ---------- */
  function buildChrome() {
    const root = document.getElementById("app");
    const checkSvg = '<svg viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    // sidebar links
    let navHtml = '<div class="nav-group-title">Roadmap</div>';
    navHtml += navLink("index.html", "★", "Overview", PAGE === "index", null);
    R.phases.forEach((p) => {
      const active = PAGE === p.page;
      navHtml += navLink(p.page + ".html", p.id, "Phase " + p.id + " — " + p.title, active, phasePct(p));
      if (active) navHtml += subnav(p);
    });
    navHtml += '<div class="nav-group-title">Reference</div>';
    navHtml += navLink("schedules.html", "◷", "Learning Schedules", PAGE === "schedules", null);
    navHtml += navLink("resources.html", "❏", "Resources", PAGE === "resources", null);
    navHtml += navLink("deliverables.html", "✦", "Final Deliverables", PAGE === "deliverables", null);

    root.insertAdjacentHTML("beforebegin",
      '<header class="topbar">' +
        '<button class="menu-toggle" aria-label="Menu">☰</button>' +
        '<a class="brand" href="index.html">' +
          '<span class="logo">UE</span>' +
          '<span>Unreal C++ Roadmap<small>Blueprint → Architect</small></span>' +
        '</a>' +
        '<div class="search-wrap">' +
          '<span class="search-icon">⌕</span>' +
          '<input type="search" id="search" placeholder="Search topics, tables, milestones..." autocomplete="off" />' +
          '<div class="search-results" id="searchResults"></div>' +
        '</div>' +
      '</header>' +
      '<div class="layout">' +
        '<aside class="sidebar">' + navHtml + '</aside>' +
        '<div class="scrim"></div>' +
        '<main class="main"><div class="content" id="content"></div></main>' +
      '</div>'
    );

    // store check svg for reuse
    document.__checkSvg = checkSvg;
  }
  function navLink(href, num, label, active, pct) {
    let inner = '<span class="num">' + num + "</span>";
    if (pct != null) {
      const done = pct === 100;
      inner = '<span class="num">' + (done ? "✓" : num) + "</span>" +
        '<span class="mini-prog"><span>' + label + '</span><span class="bar"><span style="width:' + pct + '%"></span></span></span>';
      return '<a class="nav-link' + (active ? " active" : "") + (done ? " done" : "") + '" href="' + href + '">' + inner + "</a>";
    }
    return '<a class="nav-link' + (active ? " active" : "") + '" href="' + href + '">' + inner + '<span>' + label + "</span></a>";
  }
  function subnav(p) {
    let h = '<div class="subnav">';
    p.topics.forEach((t) => {
      h += '<a href="#topic-' + norm(t.num) + '" data-sub="' + norm(t.num) + '">' + escapeHtml(t.num + "  " + t.title) + "</a>";
    });
    if (p.milestone) h += '<a href="#milestone">✅ Milestone</a>';
    h += "</div>";
    return h;
  }

  /* ---------- block renderer ---------- */
  function renderBlocks(blocks) {
    return (blocks || []).map(renderBlock).join("");
  }
  function renderBlock(b) {
    switch (b.kind) {
      case "field": {
        let body = "";
        if (b.text) body = "<p>" + md(b.text) + "</p>";
        else if (b.list) body = "<ul>" + b.list.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>";
        else if (b.ol) body = "<ol>" + b.ol.map((x) => "<li>" + md(x) + "</li>").join("") + "</ol>";
        const labelHtml = b.label ? '<span class="label ' + (b.cls || "") + '">' + escapeHtml(b.label) + "</span>" : "";
        return '<div class="field">' + labelHtml + body + "</div>";
      }
      case "text": return "<p>" + md(b.html) + "</p>";
      case "list": return "<ul>" + b.items.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>";
      case "ol": return "<ol>" + b.items.map((x) => "<li>" + md(x) + "</li>").join("") + "</ol>";
      case "heading": return "<h3>" + md(b.text) + "</h3>";
      case "code": {
        const lang = b.lang === "cpp" ? "language-cpp" : "language-plaintext";
        return "<pre><code class=\"" + lang + "\">" + escapeHtml(b.code) + "</code></pre>";
      }
      case "ascii": return '<pre class="ascii">' + escapeHtml(b.code) + "</pre>";
      case "codeExample": return renderCodeExample(b);
      case "learnResources": return renderLearnResources(b);
      case "table": return renderTable(b.head, b.rows);
      case "note": return '<div class="callout ' + (b.variant || "") + '">' + md(b.html) + "</div>";
      default: return "";
    }
  }
  function renderTable(head, rows) {
    let h = '<div class="table-wrap"><table><thead><tr>';
    head.forEach((c) => (h += "<th>" + md(c) + "</th>"));
    h += "</tr></thead><tbody>";
    rows.forEach((r) => {
      h += "<tr>" + r.map((c) => "<td>" + md(c) + "</td>").join("") + "</tr>";
    });
    h += "</tbody></table></div>";
    return h;
  }
  function renderCodeExample(b) {
    const lang = !b.lang || b.lang === "cpp" ? "language-cpp"
      : b.lang === "text" ? "language-plaintext" : "language-" + b.lang;
    let h = '<div class="code-example">';
    h += '<div class="code-example-head">';
    if (b.title) h += "<h4 class=\"ce-title\">" + md(b.title) + "</h4>";
    else h += '<span class="label example">CODE EXAMPLE</span>';
    h += "</div>";
    h += '<div class="code-example-body">';
    if (b.intro) h += '<p class="ce-intro">' + md(b.intro) + "</p>";
    h += '<p class="ce-section-label">Example</p>';
    h += "<pre><code class=\"" + lang + "\">" + escapeHtml(b.code) + "</code></pre>";
    if (b.output) {
      h += '<p class="ce-section-label">Example Output</p>';
      h += '<pre class="ce-output">' + escapeHtml(b.output) + "</pre>";
    }
    if (b.steps && b.steps.length) {
      h += '<p class="ce-section-label">How it works</p><ol class="ce-steps">';
      b.steps.forEach((st) => { h += "<li>" + md(st) + "</li>"; });
      h += "</ol>";
    }
    if (b.explanation) h += '<p class="ce-explain"><strong>Explanation:</strong> ' + md(b.explanation) + "</p>";
    if (b.useCases && b.useCases.length) {
      h += '<p class="ce-use-title">Use cases</p><ul class="ce-use-cases">';
      b.useCases.forEach((uc) => { h += "<li>" + md(uc) + "</li>"; });
      h += "</ul>";
    }
    h += "</div></div>";
    return h;
  }
  function renderLearnResources(b) {
    const vids = b.videos || [];
    const arts = b.articles || [];
    if (!vids.length && !arts.length) return "";
    let h = '<div class="learn-resources">';
    h += '<span class="label resources">LEARN MORE</span>';
    if (vids.length) {
      h += '<p class="lr-group-title">Videos</p><ul class="lr-list">';
      vids.forEach((r) => {
        h += '<li><a href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener">' +
          '<span class="lr-icon lr-video">▶</span>' + md(r.title) +
          (r.source ? ' <span class="lr-source">' + escapeHtml(r.source) + "</span>" : "") + "</a></li>";
      });
      h += "</ul>";
    }
    if (arts.length) {
      h += '<p class="lr-group-title">Articles &amp; Tutorials</p><ul class="lr-list">';
      arts.forEach((r) => {
        h += '<li><a href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener">' +
          '<span class="lr-icon lr-article">❏</span>' + md(r.title) +
          (r.source ? ' <span class="lr-source">' + escapeHtml(r.source) + "</span>" : "") + "</a></li>";
      });
      h += "</ul>";
    }
    h += "</div>";
    return h;
  }
  function renderPhaseShowcase(ex, phaseId) {
    let h = '<section class="phase-code-showcase">';
    h += "<h2>Phase " + phaseId + " Code Showcase</h2>";
    if (ex.lead) h += '<p class="lead">' + md(ex.lead) + "</p>";
    h += renderCodeExample(ex);
    h += "</section>";
    return h;
  }
  function codeExampleBlock(ex) {
    return {
      kind: "codeExample",
      lang: ex.lang || "cpp",
      title: ex.title || "",
      intro: ex.intro || "",
      code: ex.code,
      output: ex.output || "",
      steps: ex.steps || [],
      explanation: ex.explanation,
      useCases: ex.useCases || [],
    };
  }
  function learnResourcesBlock(res) {
    return { kind: "learnResources", videos: res.videos || [], articles: res.articles || [] };
  }
  function mergeLearningResources() {
    const LR = window.LEARNING_RESOURCES;
    if (!LR) return;
    R.phases.forEach((p) => {
      const pmap = LR[p.page];
      if (!pmap) return;
      p.topics.forEach((t) => {
        const res = pmap[t.num];
        if (!res) return;
        const block = learnResourcesBlock(res);
        const idx = t.blocks.findIndex((b) => b.kind === "field" && b.label === "MISTAKES");
        t.blocks.splice(idx >= 0 ? idx + 1 : t.blocks.length, 0, block);
      });
    });
  }
  function mergeCodeExamples() {
    const CE = window.CODE_EXAMPLES;
    if (!CE) return;
    R.phases.forEach((p) => {
      const pmap = CE[p.page];
      if (!pmap) return;
      if (pmap._phase) p.phaseExample = pmap._phase;
      p.topics.forEach((t) => {
        const ex = pmap[t.num];
        if (!ex) return;
        const block = codeExampleBlock(ex);
        const idx = t.blocks.findIndex((b) => b.kind === "field" && (b.label === "EXERCISES" || b.label === "MISTAKES"));
        t.blocks.splice(idx >= 0 ? idx : t.blocks.length, 0, block);
      });
    });
  }

  /* ---------- page: phase ---------- */
  function renderPhase(p) {
    const svg = document.__checkSvg;
    let h = "";
    h += '<div class="page-head">' +
      '<div class="eyebrow">Phase ' + p.id + (p.sub ? " · " + escapeHtml(p.sub) : "") + "</div>" +
      "<h1>" + escapeHtml(p.title) + "</h1>" +
      '<p class="lede">' + md(p.desc) + "</p></div>";

    h += '<div class="meta-row"><span class="pill accent">◷ <b>' + escapeHtml(p.hours) + "</b></span>";
    (p.facts || []).forEach((f) => {
      h += '<span class="pill">' + escapeHtml(f[0]) + ": <b>" + md(f[1]) + "</b></span>";
    });
    h += '<span class="pill" id="phaseProgPill">Progress: <b><span id="phaseProgVal">' + phasePct(p) + "%</span></b></span></div>";

    if (p.why) h += '<div class="callout ' + (p.why.variant || "") + '">' + md(p.why.html) + "</div>";

    if (p.phaseExample) h += renderPhaseShowcase(p.phaseExample, p.id);

    // tools
    h += '<div class="phase-tools"><h2>Topics</h2>' +
      '<div class="btn-group"><button class="btn" data-expand="all">Expand all</button>' +
      '<button class="btn" data-expand="none">Collapse all</button></div></div>';

    // topics (with group headers)
    let lastGroup = null;
    p.topics.forEach((t) => {
      if (t.group && t.group !== lastGroup) {
        h += '<h2 class="section-title">' + escapeHtml(t.group) + "</h2>";
        lastGroup = t.group;
      }
      const key = topicKey(p.page, t.num);
      const done = Progress.has(key);
      const id = "topic-" + norm(t.num);
      h += '<section class="topic' + (done ? " done" : "") + '" id="' + id + '" data-key="' + key + '">' +
        '<div class="topic-head">' +
          '<button class="topic-check" data-check="' + key + '" aria-label="Mark done">' + svg + "</button>" +
          '<span class="topic-num">' + escapeHtml(t.num) + "</span>" +
          '<span class="topic-title">' + escapeHtml(t.title) + "</span>" +
          '<span class="topic-chevron">▶</span>' +
        "</div>" +
        '<div class="topic-body">' + renderBlocks(t.blocks) + "</div>" +
      "</section>";
    });

    // extra blocks
    if (p.extraBlocks && p.extraBlocks.length) {
      h += '<div class="card">' + renderBlocks(p.extraBlocks) + "</div>";
    }

    // milestone
    if (p.milestone) h += renderMilestone(p);

    h += pageNav(p.page);
    $("#content").innerHTML = h;
  }
  function renderMilestone(p) {
    const svg = document.__checkSvg;
    let h = '<div class="milestone" id="milestone"><h3>✅ Phase ' + p.id + " Milestone Assessment</h3>";
    if (p.milestone.intro) h += '<p class="intro">' + md(p.milestone.intro) + "</p>";
    p.milestone.items.forEach((it, i) => {
      const key = msKey(p.page, i);
      const done = Progress.has(key);
      h += '<div class="check-item' + (done ? " done" : "") + '" data-key="' + key + '">' +
        '<button class="topic-check" data-check="' + key + '" aria-label="Mark done">' + svg + "</button>" +
        '<span class="ci-text">' + md(it) + "</span></div>";
    });
    h += "</div>";
    if (p.milestone.outro) h += '<div class="callout ' + (p.milestone.outro.variant || "") + '">' + md(p.milestone.outro.html) + "</div>";
    return h;
  }

  /* ---------- page: index ---------- */
  function renderIndex() {
    const ov = overall();
    let h = '<section class="hero">' +
      "<h1>The Complete <span class=\"grad\">Unreal Engine C++</span> & Software Engineering Mastery Roadmap</h1>" +
      "<p>From Blueprint Developer → Expert Unreal Engineer → Senior Software Engineer → Technical Lead → Solution Architect. " +
      "A complete, ordered learning journey that trains <strong>judgment</strong>, not just syntax.</p></section>";

    // overall progress
    h += '<div class="overall-card"><div class="ring" style="--p:' + ov.pct + '"><span>' + ov.pct + '%</span></div>' +
      '<div class="ov-text"><h3>Your Progress</h3><p>' + ov.done + " of " + ov.total + " topics & milestones complete. Progress saves automatically in this browser.</p></div>" +
      '<div class="ov-actions"><button class="btn" id="resetProgress">Reset progress</button></div></div>';

    // how to read
    h += '<div class="callout key"><strong>How to read this roadmap.</strong> Each <em>phase</em> is a block of capability; each <em>topic</em> explains WHAT it is, WHY it exists, how it links to UNREAL and to professional SWE, plus tutorial-style code examples (with output and step-by-step breakdown), exercises, mini-projects, common mistakes, and <strong>Learn More</strong> links to videos and articles. Do not skip Phases 1–4 because you "already make games in Blueprint" — Blueprint hides exactly the things (memory, types, pointers, lifetime) that make you weak.</div>';

    // phase cards
    h += '<h2 class="section-title">The 10 Phases</h2><div class="grid cards">';
    R.phases.forEach((p) => {
      const pct = phasePct(p);
      h += '<a class="phase-card" href="' + p.page + '.html">' +
        '<div class="pc-top"><span class="pc-num">' + p.id + "</span><h3>" + escapeHtml(p.title) + "</h3></div>" +
        '<p class="pc-desc">' + md(p.desc) + "</p>" +
        '<div class="pc-foot"><span>◷ ' + escapeHtml(p.hours) + "</span><span>" + pct + "%</span></div>" +
        '<div class="bar"><span style="width:' + pct + '%"></span></div></a>';
    });
    h += "</div>";

    // reference cards
    h += '<h2 class="section-title">Reference & Deliverables</h2><div class="grid cards">' +
      refCard("schedules.html", "◷", "Learning Schedules", "3 / 6 / 12 / 24-month plans with weekly goals, milestones & expected skill levels.") +
      refCard("resources.html", "❏", "Resources", "Books, courses, docs, YouTube, practice sites & repos — ranked beginner → advanced.") +
      refCard("deliverables.html", "✦", "Final Deliverables", "Visual roadmap, dependency graph, skills matrix, top-20 mistakes & habits, employable & architect paths.") +
      "</div>";

    $("#content").innerHTML = h;
  }
  function refCard(href, icon, title, desc) {
    return '<a class="phase-card" href="' + href + '">' +
      '<div class="pc-top"><span class="pc-num">' + icon + "</span><h3>" + title + "</h3></div>" +
      '<p class="pc-desc">' + desc + "</p></a>";
  }

  /* ---------- page: schedules ---------- */
  function renderSchedules() {
    const s = R.schedules;
    let h = '<div class="page-head"><div class="eyebrow">Reference</div><h1>Learning Schedules</h1>' +
      '<p class="lede">' + md(s.intro) + "</p></div>";
    s.plans.forEach((pl) => {
      h += '<h2 class="section-title">' + escapeHtml(pl.title) + (pl.note ? ' <span style="color:var(--text-faint);font-size:14px;font-weight:400">— ' + escapeHtml(pl.note) + "</span>" : "") + "</h2>";
      h += renderTable(pl.head, pl.rows);
      h += '<div class="callout">' + md(pl.outcome) + "</div>";
    });
    h += pageNav("schedules");
    $("#content").innerHTML = h;
  }

  /* ---------- page: resources ---------- */
  function renderResources() {
    const r = R.resources;
    let h = '<div class="page-head"><div class="eyebrow">Reference</div><h1>Resource Recommendations</h1>' +
      '<p class="lede">' + md(r.intro) + "</p></div>";
    r.groups.forEach((g) => {
      h += '<h2 class="section-title">' + escapeHtml(g.title) + "</h2><div class=\"card\">";
      g.subgroups.forEach((sg) => {
        if (sg.label) h += "<h3>" + escapeHtml(sg.label) + "</h3>";
        h += "<ul>" + sg.items.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>";
      });
      h += "</div>";
    });
    h += pageNav("resources");
    $("#content").innerHTML = h;
  }

  /* ---------- page: deliverables ---------- */
  function renderDeliverables() {
    const d = R.deliverables;
    let h = '<div class="page-head"><div class="eyebrow">Reference</div><h1>Final Deliverables</h1>' +
      '<p class="lede">The capstone artifacts: visual maps, the skills matrix, and the two optimized routes (fast-to-employed and long-term architect).</p></div>';

    h += '<h2 class="section-title">1. Visual Roadmap</h2><pre class="ascii">' + escapeHtml(d.visualRoadmap) + "</pre>";
    h += '<h2 class="section-title">2. Prerequisite Dependency Graph</h2><pre class="ascii">' + escapeHtml(d.depGraph) + "</pre>";
    h += '<h2 class="section-title">3. Skills Matrix (Beginner → Architect)</h2>' + renderTable(d.skillsMatrix.head, d.skillsMatrix.rows);
    h += '<h2 class="section-title">4. Realistic Timeline</h2><pre class="ascii">' + escapeHtml(d.timeline) + "</pre>" +
      '<ul>' + d.timelineNotes.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>";

    h += '<h2 class="section-title">5. Top 20 Mistakes Blueprint Devs Make Learning C++</h2>' +
      '<ol class="numbered-list">' + d.mistakes.map((x) => "<li>" + md(x) + "</li>").join("") + "</ol>";
    h += '<h2 class="section-title">6. Top 20 Habits That Accelerate Mastery</h2>' +
      '<ol class="numbered-list habits">' + d.habits.map((x) => "<li>" + md(x) + "</li>").join("") + "</ol>";

    h += '<h2 class="section-title">7. Fastest-Path-to-Employable Roadmap</h2>' +
      '<div class="callout">' + md(d.employablePath.goal) + "</div>" +
      '<pre class="ascii">' + escapeHtml(d.employablePath.plan) + "</pre>" +
      "<p>" + md(d.employablePath.note) + "</p>";

    h += '<h2 class="section-title">8. World-Class Architect Roadmap (Long-Term)</h2>' +
      '<div class="callout key">' + md(d.architectPath.goal) + "</div>" +
      '<pre class="ascii">' + escapeHtml(d.architectPath.plan) + "</pre>" +
      "<p>" + md(d.architectPath.note) + "</p>" +
      "<ul>" + d.architectPath.pillars.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>";

    h += '<h2 class="section-title">Final Word</h2><div class="card">' +
      d.finalWord.map((x) => "<p>" + md(x) + "</p>").join("") +
      '<div class="callout">' + md(d.quote) + "</div></div>";

    h += pageNav("deliverables");
    $("#content").innerHTML = h;
  }

  /* ---------- prev / next ---------- */
  function pageNav(page) {
    const idx = R.order.findIndex((o) => o.page === page);
    if (idx < 0) return "";
    const prev = R.order[idx - 1], next = R.order[idx + 1];
    let h = '<div class="page-nav">';
    h += prev ? '<a href="' + prev.page + '.html"><div class="pn-label">← Previous</div><div class="pn-title">' + escapeHtml(prev.title) + "</div></a>" : "<span></span>";
    h += next ? '<a class="next" href="' + next.page + '.html"><div class="pn-label">Next →</div><div class="pn-title">' + escapeHtml(next.title) + "</div></a>" : "";
    h += "</div>";
    return h;
  }

  /* ---------- search ---------- */
  let SEARCH_INDEX = null;
  function buildSearchIndex() {
    const idx = [];
    R.phases.forEach((p) => {
      p.topics.forEach((t) => {
        const text = (t.blocks || []).map((b) =>
          plain(b.text || b.html || b.code || b.explanation || b.title || b.intro || b.output || "") + " " +
          (b.useCases || []).map(plain).join(" ") + " " +
          (b.steps || []).map(plain).join(" ") + " " +
          (b.videos || []).map((r) => plain(r.title + " " + r.source)).join(" ") + " " +
          (b.articles || []).map((r) => plain(r.title + " " + r.source)).join(" ") + " " +
          (b.list || b.ol || b.items || []).map(plain).join(" ")
        ).join(" ");
        idx.push({
          page: p.page, anchor: "topic-" + norm(t.num),
          phase: "Phase " + p.id + " · " + p.title,
          title: t.num + " " + t.title,
          text: text,
        });
      });
      if (p.milestone) {
        idx.push({ page: p.page, anchor: "milestone", phase: "Phase " + p.id + " · " + p.title, title: "Milestone Assessment", text: p.milestone.items.map(plain).join(" ") });
      }
    });
    R.schedules.plans.forEach((pl) => idx.push({ page: "schedules", anchor: "", phase: "Schedules", title: pl.title, text: plain(pl.outcome) + " " + pl.rows.flat().map(plain).join(" ") }));
    R.resources.groups.forEach((g) => idx.push({ page: "resources", anchor: "", phase: "Resources", title: g.title, text: g.subgroups.flatMap((s) => s.items).map(plain).join(" ") }));
    [["Visual Roadmap", R.deliverables.visualRoadmap], ["Dependency Graph", R.deliverables.depGraph], ["Skills Matrix", R.deliverables.skillsMatrix.rows.flat().join(" ")], ["Top 20 Mistakes", R.deliverables.mistakes.map(plain).join(" ")], ["Top 20 Habits", R.deliverables.habits.map(plain).join(" ")], ["Employable Path", R.deliverables.employablePath.plan], ["Architect Path", R.deliverables.architectPath.plan]].forEach((d) =>
      idx.push({ page: "deliverables", anchor: "", phase: "Deliverables", title: d[0], text: plain(d[1]) }));
    return idx;
  }
  function doSearch(q) {
    if (!SEARCH_INDEX) SEARCH_INDEX = buildSearchIndex();
    const box = $("#searchResults");
    q = q.trim().toLowerCase();
    if (q.length < 2) { box.classList.remove("open"); box.innerHTML = ""; return; }
    const terms = q.split(/\s+/);
    const scored = [];
    SEARCH_INDEX.forEach((it) => {
      const hay = (it.title + " " + it.phase + " " + it.text).toLowerCase();
      let score = 0, ok = true;
      terms.forEach((t) => {
        if (!hay.includes(t)) ok = false;
        if (it.title.toLowerCase().includes(t)) score += 5;
        if (it.text.toLowerCase().includes(t)) score += 1;
      });
      if (ok) scored.push({ it, score });
    });
    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 25);
    if (!top.length) { box.innerHTML = '<div class="sr-empty">No results for "' + escapeHtml(q) + '"</div>'; box.classList.add("open"); return; }
    box.innerHTML = top.map(({ it }) => {
      const href = it.page + ".html" + (it.anchor ? "#" + it.anchor : "");
      const snip = makeSnippet(it.text, terms);
      return '<a class="sr-item" href="' + href + '"><div class="sr-phase">' + escapeHtml(it.phase) + "</div>" +
        '<div class="sr-title">' + highlight(it.title, terms) + "</div>" +
        (snip ? '<div class="sr-snippet">' + snip + "</div>" : "") + "</a>";
    }).join("");
    box.classList.add("open");
  }
  function makeSnippet(text, terms) {
    if (!text) return "";
    const low = text.toLowerCase();
    let pos = -1;
    for (const t of terms) { const i = low.indexOf(t); if (i >= 0) { pos = i; break; } }
    if (pos < 0) return "";
    const start = Math.max(0, pos - 30);
    let s = (start > 0 ? "…" : "") + text.slice(start, start + 120);
    return highlight(s, terms);
  }
  function highlight(s, terms) {
    s = escapeHtml(s);
    terms.forEach((t) => {
      if (t.length < 2) return;
      const re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      s = s.replace(re, "<mark>$1</mark>");
    });
    return s;
  }

  /* ---------- interactions ---------- */
  function wireEvents() {
    // delegated clicks
    document.addEventListener("click", (e) => {
      // checkbox toggle
      const chk = e.target.closest("[data-check]");
      if (chk) {
        e.preventDefault(); e.stopPropagation();
        const key = chk.getAttribute("data-check");
        Progress.toggle(key);
        refreshProgressUI(key);
        return;
      }
      // accordion toggle
      const head = e.target.closest(".topic-head");
      if (head) {
        head.parentElement.classList.toggle("open");
        highlightCodeWithin(head.parentElement);
        return;
      }
      // expand/collapse all
      const exp = e.target.closest("[data-expand]");
      if (exp) {
        const mode = exp.getAttribute("data-expand");
        document.querySelectorAll(".topic").forEach((t) => {
          t.classList.toggle("open", mode === "all");
        });
        if (mode === "all") highlightCodeWithin(document);
        return;
      }
      // reset progress
      if (e.target.id === "resetProgress") {
        if (confirm("Reset all saved progress on this device?")) { Progress.clear(); location.reload(); }
        return;
      }
      // close search when clicking outside
      if (!e.target.closest(".search-wrap")) $("#searchResults").classList.remove("open");
    });

    // search input
    const si = $("#search");
    if (si) {
      si.addEventListener("input", (e) => doSearch(e.target.value));
      si.addEventListener("focus", (e) => { if (e.target.value) doSearch(e.target.value); });
      si.addEventListener("keydown", (e) => { if (e.key === "Escape") { si.value = ""; $("#searchResults").classList.remove("open"); } });
    }

    // mobile menu
    const mt = $(".menu-toggle");
    if (mt) mt.addEventListener("click", () => document.body.classList.toggle("nav-open"));
    const scrim = $(".scrim");
    if (scrim) scrim.addEventListener("click", () => document.body.classList.remove("nav-open"));
    document.querySelectorAll(".sidebar a").forEach((a) =>
      a.addEventListener("click", () => document.body.classList.remove("nav-open")));
  }

  function refreshProgressUI(key) {
    // update topic / check-item visual
    document.querySelectorAll('[data-key="' + cssEscape(key) + '"]').forEach((el) => {
      el.classList.toggle("done", Progress.has(key));
    });
    // phase pill
    const cur = R.phases.find((p) => p.page === PAGE);
    if (cur) { const v = $("#phaseProgVal"); if (v) v.textContent = phasePct(cur) + "%"; }
    // sidebar mini bars
    R.phases.forEach((p) => {
      const link = document.querySelector('.sidebar a[href="' + p.page + '.html"]');
      if (!link) return;
      const pct = phasePct(p);
      const bar = link.querySelector(".bar > span");
      if (bar) bar.style.width = pct + "%";
      link.classList.toggle("done", pct === 100);
      const num = link.querySelector(".num");
      if (num) num.textContent = pct === 100 ? "✓" : p.id;
    });
  }
  function cssEscape(s) { return s.replace(/[^a-zA-Z0-9_-]/g, "\\$&"); }

  /* ---------- code highlight ---------- */
  function highlightCodeWithin(root) {
    if (!window.hljs) return;
    root.querySelectorAll("pre code.language-cpp:not([data-hl]), pre code.language-plaintext:not([data-hl])").forEach((el) => {
      el.setAttribute("data-hl", "1");
      try { window.hljs.highlightElement(el); } catch (_) {}
    });
  }

  /* ---------- scroll spy (phase pages) ---------- */
  function setupScrollSpy() {
    const subs = document.querySelectorAll(".subnav a[data-sub]");
    if (!subs.length) return;
    const map = {};
    subs.forEach((a) => (map[a.getAttribute("data-sub")] = a));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const id = en.target.id.replace("topic-", "");
          subs.forEach((s) => s.classList.remove("active"));
          if (map[id]) map[id].classList.add("active");
        }
      });
    }, { rootMargin: "-70px 0px -70% 0px", threshold: 0 });
    document.querySelectorAll(".topic").forEach((t) => obs.observe(t));
  }

  /* ---------- open from hash ---------- */
  function openFromHash() {
    if (!location.hash) return;
    const el = document.querySelector(location.hash);
    if (!el) return;
    if (el.classList.contains("topic")) { el.classList.add("open"); highlightCodeWithin(el); }
    setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }

  /* ---------- boot ---------- */
  function boot() {
    mergeCodeExamples();
    mergeLearningResources();
    buildChrome();
    if (PAGE === "index") renderIndex();
    else if (PAGE === "schedules") renderSchedules();
    else if (PAGE === "resources") renderResources();
    else if (PAGE === "deliverables") renderDeliverables();
    else {
      const p = R.phases.find((x) => x.page === PAGE);
      if (p) renderPhase(p);
    }
    wireEvents();
    setupScrollSpy();
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
