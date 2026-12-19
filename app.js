/* Renders content.js into the page and wires up the scroll effects. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ENT = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ENT[c]; }); };
  var map = function (list, fn) { return (list || []).map(fn).join(""); };

  /* ---------- doodles: single-path line drawings on a 64×64 grid ---------- */
  var ring = function (cx, cy, r) { return "M" + (cx - r) + " " + cy + "a" + r + " " + r + " 0 1 0 " + 2 * r + " 0a" + r + " " + r + " 0 1 0 " + -2 * r + " 0"; };
  var D = {
    star: "M32 6l7 17 18 2-14 12 4 18-15-9-15 9 4-18L7 25l18-2z",
    bolt: "M36 4L14 36h14l-4 24 26-34H34z",
    sparkles: "M26 14l5 15 15 5-15 5-5 15-5-15-15-5 15-5zM50 5l2.500 6.500 6.500 2.500-6.500 2.500-2.500 6.500-2.500-6.500-6.500-2.500 6.500-2.500zM52 44v10M47 49h10",
    heart: "M32 54C12 40 6 28 10 18c4-9 16-9 22 0 6-9 18-9 22 0 4 10-2 22-22 36z",
    rocket: "M32 5c11 9 13 24 8 37H24c-5-13-3-28 8-37z" + ring(32, 24, 5) + "M24 34L13 47h13M40 34l11 13H38M28 47l4 12 4-12",
    cup: "M12 24h32v16a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14zM44 28h5a6 6 0 0 1 0 12h-5M22 6c-3 4 3 6 0 11M32 6c-3 4 3 6 0 11",
    moon: "M46 40A22 22 0 1 1 28 8a17 17 0 0 0 18 32zM48 10v8M44 14h8M56 24v5M53.5 26.500h5",
    flower: ring(32, 20, 5) + ring(32, 9, 5) + ring(42, 16, 5) + ring(39, 28, 5) + ring(25, 28, 5) + ring(22, 16, 5) + "M32 34v26M32 50c-9 0-13-5-13-11 8 0 13 5 13 11zM32 56c8 0 12-4 12-10-7 0-12 4-12 10z",
    grid: "M8 12h48v40H8zM8 24h48M8 38h48M24 12v40M40 12v40M28 31l3 3 6-7",
    megaphone: "M8 26v12h8l24 13V13L16 26zM46 24c5 3 5 13 0 16M20 38l4 15h8l-4-13M52 16l6-4M54 32h7M52 48l6 4",
    pencil: "M10 54l4-15L42 11l11 11-28 28zM36 17l11 11M14 39l11 11",
    doc: "M16 6h22l12 12v40H16zM38 6v12h12M24 30h18M24 38h18M24 46h12",
    plane: "M6 30l52-22-17 48-11-20zM30 36L58 8",
    eye: "M4 32c10-17 46-17 56 0-10 17-46 17-56 0z" + ring(32, 32, 9) + "M32 8v6M14 12l3 5M50 12l-3 5",
    chart: "M8 8v48h48M15 44l12-12 10 8 17-21M44 19h10v10",
    camera: "M8 20h12l4-7h16l4 7h12v32H8z" + ring(32, 35, 10) + "M48 27h3"
  };
  var doodle = function (name, cls) {
    return '<svg class="doodle ' + (cls || "") + '" viewBox="0 0 64 64" aria-hidden="true"><path d="' + (D[name] || D.star) + '"/></svg>';
  };

  /* ---------- artwork mock-ups for the case studies ---------- */
  var ART = {
    chart: function (a) {
      return '<div class="a-dash"><div class="a-bar"><i></i><i></i><i></i><span>' + esc(a.title) + "</span></div>" +
        '<div class="a-kpis">' + map(a.kpis, function (k) { return "<div><b>" + esc(k[0]) + "</b><span>" + esc(k[1]) + "</span></div>"; }) + "</div>" +
        '<svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="area" d="M0 96 40 90 80 93 120 70 160 73 200 46 240 38 300 10V110H0z"/>' +
        '<path class="base" d="M0 98 60 95 120 97 180 92 240 94 300 90"/>' +
        '<path class="line" d="M0 96 40 90 80 93 120 70 160 73 200 46 240 38 300 10"/></svg></div>';
    },
    ad: function (a) {
      return '<div class="a-ad"><div class="a-ghost g1">C</div><div class="a-ghost g2">B</div><div class="a-card">' +
        '<div class="a-ad-top"><i></i><div><b>' + esc(a.brand) + "</b><span>Sponsored</span></div><em>A</em></div>" +
        '<div class="a-ad-creative"><strong>' + esc(a.headline) + "</strong><span>" + esc(a.sub) + "</span></div>" +
        '<div class="a-ad-cta"><span>' + esc(a.brand) + ".app</span><b>" + esc(a.cta) + "</b></div></div></div>";
    },
    // A budget or channel split: rows of [label, bar width %, value shown].
    // Use `rows` for one flat list, or `groups` ([{ label, value, rows }]) to put a heading and a subtotal above each set.
    split: function (a) {
      var row = function (r) {
        return '<div><span>' + esc(r[0]) + '</span><i style="--w:' + Number(r[1]) + '%"></i><b>' + esc(r[2]) + "</b></div>";
      };
      return '<div class="a-split">' + (a.title ? "<h4>" + esc(a.title) + "</h4>" : "") +
        (a.groups ? map(a.groups, function (g) {
          return "<p><span>" + esc(g.label) + "</span><b>" + esc(g.value) + "</b></p>" + map(g.rows, row);
        }) : map(a.rows, row)) + "</div>";
    },
    // Budget pacing over a sale. `axis` names the phases; `blocks` are [phases spanned, height %, value shown, note];
    // `reserve` ([value, note]) is the part held back, drawn as a dashed strip underneath.
    pace: function (a) {
      return '<div class="a-pace">' + (a.title ? "<h4>" + esc(a.title) + "</h4>" : "") +
        '<div class="a-pace-chart" style="--n:' + a.axis.length + '">' + map(a.blocks, function (b) {
          return '<div style="--span:' + Number(b[0]) + ";--h:" + Number(b[1]) + '%"><b>' + esc(b[2]) + "</b><span>" + esc(b[3]) + "</span></div>";
        }) + "</div>" +
        '<div class="a-pace-axis" style="--n:' + a.axis.length + '">' + map(a.axis, function (x) { return "<span>" + esc(x) + "</span>"; }) + "</div>" +
        (a.reserve ? '<p class="a-pace-hold"><b>' + esc(a.reserve[0]) + "</b><span>" + esc(a.reserve[1]) + "</span></p>" : "") + "</div>";
    },
    funnel: function (a) {
      return '<div class="a-funnel">' + map(a.steps, function (s) {
        return '<div style="--w:' + Number(s[1]) + '%"><span>' + esc(s[0]) + "</span><b>" + esc(s[2]) + "</b></div>";
      }) + "</div>";
    },
    identity: function (a) {
      return '<div class="a-id"><div class="a-id-mark">' + esc(a.wordmark) + "<sup>®</sup></div>" +
        '<div class="a-id-sw">' + map(a.swatches, function (c) { return '<i style="background:' + esc(c) + '"></i>'; }) + "</div>" +
        '<div class="a-id-type"><b>Aa</b><span>' + esc(a.font) + "</span></div></div>";
    },
    voice: function (a) {
      return '<div class="a-voice"><div><h4>we say</h4>' + map(a.say, function (t) { return "<p>" + esc(t) + "</p>"; }) + "</div>" +
        "<div><h4>we don't</h4>" + map(a.dont, function (t) { return "<p><s>" + esc(t) + "</s></p>"; }) + "</div></div>";
    },
    billboard: function (a) {
      return '<div class="a-ooh"><i class="sun"></i><div class="board"><strong>' + esc(a.headline) + "</strong><span>" + esc(a.brand) + "</span></div>" +
        '<i class="post p1"></i><i class="post p2"></i><i class="ground"></i></div>';
    },
    poster: function (a) {
      return '<div class="a-poster"><i class="blob"></i><strong>' + esc(a.line1) + "<br><em>" + esc(a.line2) + "</em></strong><span>" + esc(a.tag) + "</span></div>";
    },
    storyboard: function (a) {
      return '<div class="a-board">' + map(a.frames, function (f, i) {
        return '<div><div class="fr">' + doodle(f[0]) + "</div><span>" + (i + 1) + ". " + esc(f[1]) + "</span></div>";
      }) + "</div>";
    },
    // A real image (e.g. a deck cover). With href, the picture itself opens the link.
    image: function (a) {
      // `still` is shown instead of an animated `src` to visitors who ask for reduced motion.
      // `caption` turns the picture into a banner with a small line of text under it.
      var img = '<img src="' + esc(a.src) + '" alt="' + esc(a.alt || "") + '" loading="lazy">';
      if (a.still) img = '<picture><source srcset="' + esc(a.still) + '" media="(prefers-reduced-motion: reduce)">' + img + "</picture>";
      var cls = "a-image" + (a.caption ? " a-banner" : "");
      var inner = img + (a.caption ? '<span class="cap">' + esc(a.caption) + "</span>" : "");
      return a.href ? '<a class="' + cls + '" href="' + esc(a.href) + '" target="_blank" rel="noopener">' + inner + "</a>" : '<div class="' + cls + '">' + inner + "</div>";
    },
    // A film that plays on the card. `poster` is the frame shown before it starts.
    video: function (a) {
      return '<div class="a-image a-video"><video controls playsinline preload="none" src="' + esc(a.src) + '"' + (a.poster ? ' poster="' + esc(a.poster) + '"' : "") + ' aria-label="' + esc(a.alt || "") + '"></video></div>';
    },
    carousel: function (a) {
      return '<div class="a-carousel">' + map(a.tiles, function (t, i) {
        return '<div class="t' + i + '" style="background:' + esc(t[0]) + ";color:" + esc(t[2] || "#10201f") + '"><strong>' + esc(t[1]) + "</strong><span>" + (i + 1) + "/" + a.tiles.length + "</span></div>";
      }) + "</div>";
    }
  };

  var piece = function (p) {
    if (!p) return "";
    var art = ART[p.art && p.art.type];
    // `links` is a list of { label, url }; the first one is also where the picture goes. A single `link` still works.
    var links = (p.links || (p.link ? [p.link] : [])).filter(function (l) { return l && l.url; });
    var artData = p.art && links.length && p.art.type === "image" && !p.art.href ? Object.assign({}, p.art, { href: links[0].url }) : p.art;
    return '<article class="piece tilt reveal" style="--tilt:' + Number(p.tilt || 0) + 'deg">' +
      // `ratio` sets the picture's shape; `width` (e.g. "72%") makes a tall picture smaller and centres it.
      '<div class="art"' + (p.art && (p.art.ratio || p.art.width) ? ' style="' + (p.art.ratio ? "aspect-ratio:" + esc(p.art.ratio) + ";" : "") + (p.art.width ? "width:" + esc(p.art.width) + ";margin-inline:auto;" : "") + '"' : "") + ">" + (art ? art(artData) : "") + "</div>" +
      '<div class="piece-meta"><p class="client">' + esc(p.client) + (p.year ? " · " + esc(p.year) : "") + "</p>" +
      "<h3>" + esc(p.title) + "</h3>" +
      '<p class="desc">' + esc(p.desc) + "</p>" +
      '<p class="result"><b>' + esc(p.result[0]) + "</b><span>" + esc(p.result[1]) + "</span></p>" +
      '<ul class="tags">' + map(p.tags, function (t) { return "<li>" + esc(t) + "</li>"; }) + "</ul>" +
      (links.length ? '<p class="piece-link">' + map(links, function (l) {
        return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label || "See the full case study") + " <span aria-hidden=\"true\">→</span></a>";
      }) + "</p>" : "") +
      "</div></article>";
  };

  /* Both pages share this script, so every block checks that its markup is present. */
  var onWork = !!$("#work");
  document.title = (onWork ? "Work | " : "") + S.name + (onWork ? "" : " | " + S.role);
  $("#footer-name").textContent = "© " + new Date().getFullYear() + " " + S.name;

  /* ---------- hero ---------- */
  if ($("#hero-title")) {
  $("#sign-name").textContent = S.firstName;
  $("#hero-role").setAttribute("aria-label", S.role);
  $("#hero-role").innerHTML = map(S.role.split(""), function (ch, i) {
    return '<span aria-hidden="true" style="--i:' + i + '">' + esc(ch) + "</span>";
  });
  $("#hero-lead").textContent = S.headline.lead;
  $("#hero-tail").textContent = S.headline.tail;

  // The sketch on the right redraws itself to match the word.
  var ill = $("#ill"), SK = window.SKETCHES || {}, sketchNow = null;
  var drawSketch = function (name) {
    var sk = SK[name];
    if (!ill || !sk || name === sketchNow) return;
    sketchNow = name;
    ill.classList.remove("draw");
    ill.innerHTML = sk.svg;
    ill.setAttribute("aria-label", sk.alt || "");
    if (reduced) return;
    $$("rect, circle, path", ill).forEach(function (el, i) {
      if (el.classList.contains("no-draw")) return;
      el.setAttribute("pathLength", "1");
      el.style.setProperty("--i", i);
    });
    void ill.getBoundingClientRect(); // restart the draw-on animation
    ill.classList.add("draw");
  };

  // The handwritten word: cycles on a timer, and on click. Long words shrink to stay on the line.
  var word = $("#word"), title = $("#hero-title"), words = S.headline.words || [], wi = 0, wordTimer;
  var fitWord = function () {
    word.style.setProperty("--fit", "1");
    var box = word.getBoundingClientRect();
    var room = title.getBoundingClientRect().right - box.left;
    if (room > 0 && box.width > room) word.style.setProperty("--fit", Math.max(0.55, room / box.width).toFixed(3));
  };
  var showWord = function (i, animate) {
    wi = (i + words.length) % words.length;
    word.classList.remove("swap");
    word.textContent = words[wi];
    fitWord();
    drawSketch(words[wi]);
    if (animate && !reduced) { void word.offsetWidth; word.classList.add("swap"); }
  };
  var startCycle = function () {
    clearInterval(wordTimer);
    if (words.length > 1) wordTimer = setInterval(function () { showWord(wi + 1, true); }, S.headline.everyMs || 5000);
  };
  if (words.length) {
    showWord(0, false);
    startCycle();
    word.addEventListener("click", function () { showWord(wi + 1, true); startCycle(); });
    window.addEventListener("resize", fitWord);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWord);
  }

  $("#hero-where").textContent = S.location;
  }

  /* ---------- belief cards (each opens its chapter on the work page) ---------- */
  if ($("#fan")) {
  var fanTilt = [-8, 2, 9], fanLift = [10, -14, 14];
  $("#fan").innerHTML = map(S.beliefs, function (b, i) {
    return '<a class="card reveal" href="work.html#' + esc(b.id) + '" style="--bg:' + esc(b.cardBg) + ";--fg:" + esc(b.cardFg) + ";--r:" + (fanTilt[i % 3]) + "deg;--y:" + fanLift[i % 3] + "px;transition-delay:" + i * 90 + 'ms">' +
      '<span class="card-top"><span>' + esc(b.no) + "</span>" + doodle(b.doodle) + "</span>" +
      "<strong>" + esc(b.title) + " " + esc(b.em) + "</strong>" +
      '<span class="card-tag">' + esc(b.short || b.discipline) + " →</span></a>";
  });

  }

  /* ---------- work chapters ---------- */
  if (onWork) {
  if ($("#jump")) $("#jump").innerHTML = map(S.beliefs, function (b) { return '<li><a href="#' + esc(b.id) + '">' + esc(b.no) + " " + esc(b.discipline) + "</a></li>"; });
  $("#work").innerHTML = map(S.beliefs, function (b, i) {
    var p = b.pieces || [];
    // each sticky note matches its own chapter
    var noteColour = b.accent;
    return '<section class="chapter" id="' + esc(b.id) + '" style="--accent:' + esc(b.accent) + ';--note:' + esc(noteColour) + '">' +
      '<header class="chapter-head reveal"><p class="kicker">' + esc(b.no) + " · " + esc(b.discipline) + "</p>" +
      "<h2>" + esc(b.title) + " <em>" + esc(b.em) + "</em></h2>" +
      '<p class="intro">' + esc(b.intro) + "</p></header>" +
      // Cards alternate between the two columns: 1st, 3rd, 5th on one side; 2nd, 4th on the other (after the note).
      '<div class="collage"><div class="col">' + map(p, function (x, j) { return j % 2 ? "" : piece(x); }) + "</div>" +
      '<div class="col col-b">' + doodle(b.sticker, "sticker float") + piece(p[1]) +
      (b.note ? '<aside class="note tilt reveal" style="--tilt:' + (i % 2 ? -4 : 4) + 'deg">' + esc(b.note) + "</aside>" : "") +
      map(p, function (x, j) { return j % 2 && j > 1 ? piece(x) : ""; }) +
      "</div></div>" +
      ((b.tools || []).length ? '<footer class="chapter-tools reveal tone-' + esc(b.tone || "yellow") + '"><h3>tools for the job</h3><ul>' +
        map(b.tools, function (t, j) { return '<li class="tape" style="--r:' + [-2, 1.5, -1, 2.5, -1.5, 1, -2.5, 2][j % 8] + 'deg">' + esc(t) + "</li>"; }) + "</ul></footer>" : "") +
      "</section>";
  });

  }

  /* ---------- about ---------- */
  if ($("#bio")) {
  var A = S.about;
  $("#bio").innerHTML = map(A.bio, function (t) { return "<p>" + esc(t) + "</p>"; }) + '<p class="sig">' + esc(S.firstName) + "</p>";
  $("#career").innerHTML = map(A.experience, function (x, i) {
    return '<li class="reveal" style="transition-delay:' + i * 70 + 'ms"><time>' + esc(x.years) + "</time><div><h3>" + esc(x.role) + "</h3>" +
      '<span class="co">' + esc(x.company) + "</span><p>" + esc(x.blurb) + "</p></div></li>";
  });

  }

  /* ---------- toolkit ---------- */
  if ($("#tapes")) {
  var T = S.toolkit;
  $("#mat-quote").innerHTML = esc(T.quote[0]) + " <em>" + esc(T.quote[1]) + "</em>";
  var tapeTilt = [-2, 1.5, -1, 2.5, -1.5, 1, -2.5, 2];
  $("#tapes").innerHTML = map(T.groups, function (g) {
    return '<div class="tone-' + esc(g.tone) + '"><h3>' + esc(g.name) + "</h3><ul>" + map(g.items, function (t, i) {
      return '<li class="tape" style="--r:' + tapeTilt[i % 8] + 'deg">' + esc(t) + "</li>";
    }) + "</ul></div>";
  });

  }

  /* ---------- connect ---------- */
  if ($("#checks")) {
  // The note asks why the visitor came. The answer swaps the blurb, the two buttons and the email subject.
  var C = S.connect || {}, reasons = C.reasons || [];
  if (C.noteTitle) $("#note-title").textContent = C.noteTitle;
  $("#checks").innerHTML = map(reasons, function (r, i) {
    return '<label class="check"><input type="radio" name="reason" value="' + i + '"><span class="box"><svg viewBox="0 0 32 32" aria-hidden="true"><path pathLength="1" d="M5 17l8 9L29 4"/></svg></span><span>' + esc(r.label) + "</span></label>";
  });
  var mailto = function (subject) { return "mailto:" + S.email + (subject ? "?subject=" + encodeURIComponent(subject) : ""); };
  var actionHtml = function (a, subject) {
    if (a.type === "resume") return '<a href="' + esc(S.resumeFile || "#") + '" data-resume>' + esc(a.label) + "</a>";
    if (a.type === "mail") return '<a href="' + esc(mailto(subject)) + '" data-mail>' + esc(a.label) + "</a>";
    return '<a href="' + esc(a.url || "work.html") + '">' + esc(a.label) + "</a>";
  };
  var chatBlurb = $("#chat-blurb"), chatActions = $("#chat-actions");
  var showReason = function (r) {
    r = r || C;
    chatBlurb.textContent = r.blurb || "";
    chatActions.innerHTML = map(r.actions || [], function (a) { return actionHtml(a, r.subject); });
    $("#mail").setAttribute("href", mailto(r.subject));
  };
  showReason(null);
  // "Get my résumé" downloads the same PDF as "resume" in the nav.
  chatActions.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-resume]") : null;
    if (a && $("#nav-resume")) { e.preventDefault(); $("#nav-resume").click(); }
  });

  // Every email link also copies the address, for visitors with no mail app set up (webmail users).
  // The mail app still opens as normal where there is one.
  var copiedNote = $("#copied"), copiedTimer;
  var copyEmail = function () {
    var done = function () {
      copiedNote.textContent = "Email copied: " + S.email;
      copiedNote.classList.add("show");
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(function () { copiedNote.classList.remove("show"); }, 3200);
    };
    var fallback = function () {
      var ta = document.createElement("textarea");
      ta.value = S.email; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { if (document.execCommand("copy")) done(); } catch (err) {}
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(S.email).then(done, fallback);
    else fallback();
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-mail], #mail") : null;
    if (a && copiedNote) copyEmail();
  });

  // A reason marked `gif: true` pops the gif up over the note, which blurs behind it.
  // The x in its corner (or a click on the gif, or Escape) puts it away; the tick stays.
  var G = S.gif || {}, gifWrap = $("#checklist-wrap"), gifPop = $("#gif-pop"), gifImg = $("#gif"), gifClose = $("#gif-close");
  var boxes = $$("#checks input"), gifOpen = false;
  var syncGif = function () {
    var all = gifOpen;
    if (all && gifImg.getAttribute("src") !== G.src) { gifImg.alt = G.alt || ""; gifImg.src = G.src; } // loaded on demand
    gifWrap.classList.toggle("show", all);
    gifPop.setAttribute("aria-hidden", all ? "false" : "true");
    gifClose.tabIndex = all ? 0 : -1;
  };
  var putAway = function () {
    gifOpen = false;
    syncGif();
    var on = boxes.filter(function (b) { return b.checked; })[0];
    if (on) on.focus({ preventScroll: true });
  };
  boxes.forEach(function (b) {
    b.addEventListener("change", function () {
      var r = reasons[Number(b.value)];
      showReason(r);
      // replay the little fade so the change on the right is noticed
      [chatBlurb, chatActions].forEach(function (el) { el.classList.remove("swapped"); void el.offsetWidth; el.classList.add("swapped"); });
      gifOpen = !!(G.src && r && r.gif);
      syncGif();
      // on a phone the answer sits below the note: bring it into view if it is cut off
      var chat = $(".chat");
      if (chat.getBoundingClientRect().bottom > window.innerHeight) chat.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    });
  });
  if (G.src) {
    gifPop.addEventListener("click", putAway);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && gifOpen) putAway(); });
    syncGif();
  } else { gifPop.hidden = true; }
  var LI = S.linkedin || {};
  $("#li-pre").textContent = LI.pre || "";
  $("#li-label").textContent = LI.label || "LinkedIn";
  $("#li-link").setAttribute("href", LI.url || "#");
  if (/^https?:/.test(LI.url || "")) { $("#li-link").setAttribute("target", "_blank"); $("#li-link").setAttribute("rel", "noopener"); }

  }

  /* Chapters are rendered after load, so a link like work.html#branding needs a nudge to land. */
  var target = onWork && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (target) {
    var jump = function () { target.scrollIntoView({ behavior: "instant", block: "start" }); };
    jump();
    window.addEventListener("load", jump);
  }

  /* ---------- résumé PDF: built in the browser from content.js ---------- */
  var pdfBtn = $("#pdf-btn"), pdfStatus = $("#pdf-status");
  var loadPdfLib = function () {
    return new Promise(function (ok, fail) {
      if (window.jspdf) return ok(window.jspdf.jsPDF);
      var s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      s.onload = function () { window.jspdf ? ok(window.jspdf.jsPDF) : fail(new Error("no jsPDF")); };
      s.onerror = function () { fail(new Error("load failed")); };
      document.head.appendChild(s);
    });
  };
  // the PDF's built-in fonts only cover basic Latin punctuation
  var plain = function (t) {
    return String(t).replace(/[—–−]/g, "-").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, "...").replace(/₹/g, "Rs ");
  };
  var buildResume = function (jsPDF) {
    var doc = new jsPDF({ unit: "pt", format: "a4" });
    var W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 56, y = M + 16;
    var TEAL = [23, 96, 95], INK = [16, 32, 31], GREY = [95, 105, 103];
    var room = function (h) { if (y + h > H - M) { doc.addPage(); y = M + 6; } };
    var text = function (str, size, style, color, gap, font) {
      doc.setFont(font || "helvetica", style || "normal");
      doc.setFontSize(size);
      doc.setTextColor(color[0], color[1], color[2]);
      var lines = doc.splitTextToSize(plain(str), W - 2 * M), lh = size * 1.4;
      room(lines.length * lh);
      lines.forEach(function (l) { doc.text(l, M, y); y += lh; });
      y += gap || 0;
    };
    var heading = function (t) {
      y += 12; room(48);
      text(t.toUpperCase(), 9.5, "bold", TEAL, 0);
      doc.setDrawColor(TEAL[0], TEAL[1], TEAL[2]); doc.setLineWidth(0.8);
      doc.line(M, y - 7, W - M, y - 7);
      y += 9;
    };
    var dot = "  ·  ";

    text(S.name, 30, "normal", INK, 2, "times");
    text(S.role, 12.5, "normal", TEAL, 0);
    text(S.location + dot + S.email, 10, "normal", GREY, 0);

    heading("About");
    (S.about.bio || []).forEach(function (p) { text(p, 10.5, "normal", INK, 5); });

    heading("Experience");
    (S.about.experience || []).forEach(function (x) {
      room(54);
      text(x.role, 12, "bold", INK, 0);
      text(x.company + dot + x.years, 10, "normal", TEAL, 0);
      text(x.blurb, 10.5, "normal", INK, 8);
    });

    heading("Skills");
    ((S.toolkit || {}).groups || []).forEach(function (g) {
      room(40);
      text(g.name, 10.5, "bold", INK, 0);
      text(g.items.join(dot), 10.5, "normal", INK, 6);
    });

    heading("Selected work");
    (S.beliefs || []).forEach(function (b) {
      (b.pieces || []).forEach(function (p) {
        room(32);
        text(p.title + " (" + p.client + (p.year ? ", " + p.year : "") + ")", 10.5, "bold", INK, 0);
        text(p.result[0] + " " + p.result[1], 10.5, "normal", GREY, 5);
      });
    });
    return doc;
  };
  window.buildResumePdf = function () { return loadPdfLib().then(buildResume); };
  var downloadResume = function () {
    if (!S.resumeFile) return window.buildResumePdf().then(function (doc) { doc.save(S.name.replace(/\s+/g, "-") + "-resume.pdf"); });
    var name = S.resumeFile.split("/").pop();
    var save = function (blob) {
      var url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    };
    var embedded = function () {
      if (!window.RESUME_PDF_B64) throw new Error("no resume");
      var bin = atob(window.RESUME_PDF_B64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Blob([bytes], { type: "application/pdf" });
    };
    // Online: fetch the real file. Opened from disk (file://), browsers block that, so use the embedded copy.
    if (location.protocol === "file:") return Promise.resolve().then(function () { save(embedded()); });
    return fetch(S.resumeFile).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .catch(embedded).then(save);
  };
  // "resume" in the nav downloads the same PDF, on either page
  var navResume = $("#nav-resume");
  if (navResume && S.resumeFile) { navResume.setAttribute("href", S.resumeFile); navResume.setAttribute("download", S.resumeFile.split("/").pop()); }
  if (navResume) {
    navResume.addEventListener("click", function (e) {
      e.preventDefault();
      if (navResume.getAttribute("aria-busy") === "true") return;
      var lbl = $(".lbl", navResume);
      navResume.setAttribute("aria-busy", "true");
      lbl.textContent = "downloading…";
      downloadResume().then(function () { lbl.textContent = "resume"; }, function () { lbl.textContent = "try again"; })
        .then(function () { navResume.removeAttribute("aria-busy"); });
    });
  }
  if (pdfBtn) {
    pdfBtn.addEventListener("click", function () {
      pdfBtn.disabled = true;
      pdfStatus.textContent = "Downloading…";
      downloadResume().then(function () {
        pdfStatus.textContent = "Downloaded";
      }).catch(function () {
        pdfStatus.textContent = "Couldn't build the PDF. Check your connection and try again.";
      }).then(function () { pdfBtn.disabled = false; });
    });
  }

  /* ---------- drop doodles into placeholders ---------- */
  $$("[data-doodle]").forEach(function (el) { el.innerHTML = doodle(el.getAttribute("data-doodle")); });

  /* ---------- reveal on scroll ---------- */
  var revealables = $$(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- scroll: sketchbook opens, stickers drift ---------- */
  var book = $(".book"), binder = $(".binder"), floats = $$(".float"), queued = false, openNow = null;
  var onScroll = function () { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  var frame = function () {
    queued = false;
    var vh = window.innerHeight;
    // Target: 0 while the hinge is below the fold, 1 once it has climbed ~75% of the viewport.
    // The page eases toward the target instead of snapping to it, so wheel steps don't judder.
    if (book) {
      var target = reduced ? 1 : Math.max(0, Math.min(1, (vh - binder.getBoundingClientRect().bottom) / (vh * 0.75)));
      if (openNow === null || reduced) openNow = target;
      openNow += (target - openNow) * 0.14;
      if (Math.abs(target - openNow) < 0.0015) openNow = target; else onScroll();
      book.style.setProperty("--open", openNow.toFixed(4));
    }
    if (reduced) return;
    floats.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      el.style.translate = "0 " + ((r.top - vh / 2) * 0.07).toFixed(1) + "px";
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  frame();
})();
