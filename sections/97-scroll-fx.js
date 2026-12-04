/* Scroll effects for everything below the hero film. Styles: sections/97-scroll-fx.css.
   Elements reveal once as they come into view; photos and section backgrounds drift slightly slower than the page.
   Skipped entirely for visitors who ask for reduced motion, and for old browsers. The hero film is never touched. */
(function () {
  var root = document.documentElement;
  if (!("IntersectionObserver" in window) || !window.matchMedia) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) return;

  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function outsideHero(el) { return !el.closest("#welcome, header, .site-header, nav, .sticky-cta, .to-top"); }

  var rise = all([
    "main section h2", "main .subhero h1", "main section h1", "main .eyebrow", "main .lead",
    "main .btn-row", "main .calc > div", "main details", "main #specialized table", "main #specialized > .wrap > p", "main .notice",
    "main #form .fields", "main .page-end .btn-row", "main .sales .btn", "main .sales p", "main .hero-visual .panel",
    "main .demo-left", "main .demo-copy", "main .success-head", "main .sales-big", "main .clock-dial", "main .value-top", "main .intro-offer", "main .offer-save", "main .lang-panel", "main .success-close", "main .signoff .wrap > *", "main #form"
  ].join(",")).filter(outsideHero);

  var groups = [".grid", ".growth-grid", ".bento", ".story > div", ".offer > div", ".not-list", ".offer-split", ".roles .ticks", ".checks"];
  var staggered = [];
  groups.forEach(function (g) {
    all(g).filter(outsideHero).forEach(function (grid) {
      Array.prototype.forEach.call(grid.children, function (c, i) {
        var step = grid.matches(".grid, .growth-grid, .bento") ? i % 3 + Math.floor(i / 3) * 0.5 : i * 0.6;
        c.style.setProperty("--fx-i", String(step));
        staggered.push(c);
      });
    });
  });

  var media = all("main .hero-photo, main .story-photo, main .subhero img").filter(outsideHero);
  var seams = all(".section-break").filter(outsideHero);

  rise = rise.filter(function (el) { return media.indexOf(el) < 0; });

  root.classList.add("fx");
  rise.concat(staggered).forEach(function (el) { el.classList.add("fx-r"); });
  media.forEach(function (el) { el.classList.add("fx-m"); });
  seams.forEach(function (el) { el.classList.add("fx-s"); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  rise.concat(staggered, media).forEach(function (el) { io.observe(el); });

  // seams are 0px tall, so watch them with a margin instead of a threshold
  var seamIo = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); seamIo.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  seams.forEach(function (el) { seamIo.observe(el); });

  // anything already above the fold when the page opens (or after a jump link) shows at once
  // (also catches anything skipped by a fast fling, the End key or a jump link, so nothing is left hidden above the visitor)
  function revealPassed() {
    var vh = window.innerHeight;
    all(".fx-r:not(.in), .fx-m:not(.in), .fx-s:not(.in)").forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add("in");
    });
  }

  /* ---- parallax: only for things currently on screen ---- */
  var bgs = all("main .photo-bg, main .half-photo").filter(outsideHero);
  var wide = window.matchMedia("(min-width: 761px)");
  var live = new Set();
  var pio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) live.add(e.target); else live.delete(e.target); });
    queue();
  }, { rootMargin: "15% 0px 15% 0px" });
  bgs.concat(media).forEach(function (el) { pio.observe(el); });

  var ticking = false;
  function queue() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function clamp(v, a) { return Math.max(-a, Math.min(a, v)); }
  function frame() {
    ticking = false;
    var vh = window.innerHeight, mid = vh / 2;
    live.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var off = (r.top + r.height / 2) - mid; // + below centre, - above
      if (el.classList.contains("fx-m")) {
        el.style.setProperty("--fx-y", wide.matches ? clamp(off * -0.06, 26).toFixed(1) + "px" : "0px");
      } else {
        var lim = el.classList.contains("half-photo") ? 16 : 24;
        el.style.setProperty("--fx-bg", clamp(off * -0.09, lim).toFixed(1) + "px");
      }
    });
  }
  var sweepTimer = 0;
  window.addEventListener("scroll", function () {
    queue();
    if (!sweepTimer) sweepTimer = setTimeout(function () { sweepTimer = 0; revealPassed(); }, 300);
  }, { passive: true });
  window.addEventListener("resize", queue, { passive: true });
  window.addEventListener("hashchange", function () { setTimeout(revealPassed, 60); });

  // if the visitor switches reduced motion on mid-visit, show everything and stop moving
  if (reduce.addEventListener) reduce.addEventListener("change", function (e) {
    if (!e.matches) return;
    all(".fx-r, .fx-m, .fx-s").forEach(function (el) { el.classList.add("in"); });
  });

  revealPassed();
  queue();
})();
