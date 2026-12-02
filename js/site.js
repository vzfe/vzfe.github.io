/* vzurita.com: exhibit carousel (home page) and abstracts opened from links (research page). */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Exhibit carousel. To add or remove an exhibit, edit this list. ---- */
  var EX = [
 {src:"img/w2p-timing.svg",w:486,h:285,paper:"research.html#p-w2p",short:"When Better Looks Hide Worse Outcomes",cap:"Timing of information, underwriting, and payoffs",alt:"Diagram of the model's timing: aggregate shocks, firms' borrowing and default, and banks' signals and underwriting within a period"},
 {src:"img/w2p-scatter.jpg",w:1400,h:1214,paper:"research.html#p-w2p",short:"When Better Looks Hide Worse Outcomes",cap:"Credit spreads and default rates across loan vintages, by signal-to-noise ratio",alt:"Scatter of simulated loan vintages: origination credit spread against subsequent default rate, coloured by signal-to-noise ratio"},
 {src:"img/wivol-series.svg",w:410,h:337,paper:"research.html#p-wivol",short:"Blame It on the Weather",cap:"Weather option-implied volatility (WIVOL), New York, 2005–2021",alt:"Monthly time series of weather option-implied volatility for New York, 2005 to 2021"},
 {src:"img/wivol-2x2.svg",w:279,h:156,paper:"research.html#p-wivol",short:"Blame It on the Weather",cap:"The premium is local: a 2×2 falsification, New York vs. Dallas",alt:"Two-by-two table: New York firms priced only by New York WIVOL, Dallas firms only by Dallas WIVOL"}
  ];
  var track = document.getElementById("track");
  if (track) {
    var cap = document.getElementById("cap"), count = document.getElementById("count"),
        dots = document.getElementById("dots"), plate = document.getElementById("ex");
    track.innerHTML = EX.map(function (e, k) {
      return '<a class="slide" href="' + e.paper + '" aria-label="Exhibit ' + (k + 1) + ' of ' + EX.length + ': ' + e.cap + '. Open the paper">' +
             '<img src="' + e.src + '" width="' + e.w + '" height="' + e.h + '" alt="' + e.alt + '"' + (k ? ' loading="lazy"' : '') + '></a>';
    }).join("");
    dots.innerHTML = EX.map(function (e, k) {
      return '<button type="button" data-k="' + k + '" aria-label="Show exhibit ' + (k + 1) + '"></button>';
    }).join("");
    var idx = 0, paused = false, timer = null, st = null;
    var show = function () {
      var e = EX[idx];
      cap.textContent = e.cap;
      var sm = document.createElement("small"), a = document.createElement("a");
      a.href = e.paper; a.textContent = e.short;
      sm.append("From ", a); cap.append(sm);
      count.textContent = (idx + 1) + " / " + EX.length;
      Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute("aria-current", k === idx); });
    };
    var go = function (n, smooth) {
      idx = (n + EX.length) % EX.length;
      track.scrollTo({ left: track.clientWidth * idx, behavior: smooth !== false && !reduce ? "smooth" : "auto" });
      show();
    };
    var restart = function () {
      clearInterval(timer);
      if (!reduce) timer = setInterval(function () { if (!paused && !document.hidden) go(idx + 1); }, 6000);
    };
    track.addEventListener("scroll", function () {
      clearTimeout(st);
      st = setTimeout(function () {
        var n = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        if (n !== idx) { idx = n; show(); }
      }, 80);
    }, { passive: true });
    document.getElementById("prevb").onclick = function () { go(idx - 1); restart(); };
    document.getElementById("nextb").onclick = function () { go(idx + 1); restart(); };
    dots.onclick = function (ev) { var b = ev.target.closest("button"); if (b) { go(+b.dataset.k); restart(); } };
    plate.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") { go(idx + 1); restart(); ev.preventDefault(); }
      if (ev.key === "ArrowLeft") { go(idx - 1); restart(); ev.preventDefault(); }
    });
    ["mouseenter", "focusin", "touchstart"].forEach(function (t) { plate.addEventListener(t, function () { paused = true; }, { passive: true }); });
    ["mouseleave", "focusout"].forEach(function (t) { plate.addEventListener(t, function () { paused = false; }); });
    var ro = new ResizeObserver(function () { go(idx, false); });
    ro.observe(track);
    show(); restart();
  }

  /* ---- Research page: open the abstract named in the address (e.g. research.html#p-w2p). ---- */
  var openFromHash = function () {
    var id = location.hash.slice(1);
    var d = id && document.getElementById(id);
    if (d && d.tagName === "DETAILS") { d.open = true; d.scrollIntoView({ block: "start" }); }
  };
  if (document.querySelector("details.paper")) {
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  }
})();
