/* Hide the sticky call-to-action bar while the opening hero or the welcome banner is on screen */
(function () {
  var els = [document.getElementById("intro"), document.getElementById("welcome")].filter(Boolean);
  if (!els.length || !("IntersectionObserver" in window)) return;
  var seen = new Map();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
    var any = false; seen.forEach(function (v) { if (v) any = true; });
    document.body.classList.toggle("welcome-active", any);
  }, { threshold: 0.25 });
  els.forEach(function (el) { io.observe(el); });
})();

/* Launch film: lives inside the opening hero and stays hidden until "Watch Starsi Demo" is pressed. Then the photo and
   words step aside and the film plays there from the beginning, with sound and controls. It does not loop, so it ends on the logo. */
(function () {
  var video = document.querySelector(".welcome-film-video");
  var button = document.querySelector(".welcome-film-sound");
  if (!video || !button) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.getElementById("intro"), film = document.getElementById("intro-film");

  function playWithSound() {
    video.currentTime = 0;
    video.muted = false;
    video.controls = true;
    var p = video.play(); if (p && p.catch) p.catch(function () {});
    button.hidden = true;
  }
  button.addEventListener("click", playWithSound);

  var heroBtn = document.querySelector(".intro-play");
  if (heroBtn && hero && film) heroBtn.addEventListener("click", function (e) {
    e.preventDefault();
    film.hidden = false;
    hero.classList.add("is-playing");
    playWithSound();
    var top = hero.getBoundingClientRect().top;
    if (top < 0) hero.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    video.focus({ preventScroll: true });
  });

  // the header logo takes the visitor back to the start: film stopped and hidden, photo and words back, top of the page
  function backToStart() {
    if (!hero || !film) return;
    video.pause();
    video.muted = true;
    video.controls = false;
    try { video.currentTime = 0; } catch (err) {}
    film.hidden = true;
    hero.classList.remove("is-playing");
    button.hidden = false;
  }
  var logo = document.querySelector("header .brand");
  if (logo) logo.addEventListener("click", function (e) {
    e.preventDefault();
    backToStart();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  });

  video.addEventListener("ended", function () {
    if (video.muted) button.hidden = false;
  });
})();

/* Show the film's words as live text: each element with data-in (and optional data-out) seconds
   is switched on while the video's time is inside that window. Ends on the finale card. */
(function () {
  var video = document.querySelector(".welcome-film-video");
  if (!video) return;
  var items = Array.prototype.slice.call(document.querySelectorAll(".welcome-film-text [data-in]"));
  if (!items.length) return;
  var windows = items.map(function (el) {
    return { el: el, a: parseFloat(el.dataset.in), b: el.dataset.out ? parseFloat(el.dataset.out) : Infinity };
  });
  var frame = 0;

  function sync() {
    var t = video.currentTime;
    windows.forEach(function (w) { w.el.classList.toggle("is-on", t >= w.a && t < w.b); });
  }
  function loop() {
    sync();
    frame = video.paused || video.ended ? 0 : requestAnimationFrame(loop);
  }

  ["play", "playing", "seeked", "timeupdate", "loadedmetadata", "ended"].forEach(function (name) {
    video.addEventListener(name, function () {
      sync();
      if (!frame && !video.paused && !video.ended) frame = requestAnimationFrame(loop);
    });
  });
  sync();
})();

/* Rotate the benefit links one position at a time without duplicated links. */
(function () {
  var ribbon = document.querySelector(".benefit-ribbon");
  if (!ribbon) return;
  var track = ribbon.querySelector(".benefit-track"), controls = ribbon.querySelector(".benefit-controls");
  var pause = ribbon.querySelector(".benefit-pause"), next = ribbon.querySelector(".benefit-next");
  if (!track || !controls || !pause || !next) return;
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var paused = motion.matches, hovering = false, sliding = false, timer = 0;
  function sync() {
    Array.prototype.forEach.call(track.children, function (link, i) {
      link.tabIndex = i < 3 ? 0 : -1;
      if (i < 3) link.removeAttribute("aria-hidden");
      else link.setAttribute("aria-hidden", "true");
    });
  }
  function schedule() {
    clearTimeout(timer);
    if (!paused && !hovering && !ribbon.contains(document.activeElement) && !document.hidden) timer = setTimeout(advance, 3200);
  }
  function finish() {
    if (!sliding) return;
    track.classList.remove("is-sliding");
    track.appendChild(track.firstElementChild);
    sliding = false;
    sync();
    schedule();
  }
  function advance() {
    if (sliding) return;
    clearTimeout(timer);
    sliding = true;
    if (motion.matches) { finish(); return; }
    track.classList.add("is-sliding");
    setTimeout(finish, 700);
  }
  ribbon.classList.add("is-cycling");
  controls.hidden = false;
  pause.setAttribute("aria-pressed", String(paused));
  sync();
  pause.addEventListener("click", function () { paused = !paused; pause.setAttribute("aria-pressed", String(paused)); schedule(); });
  next.addEventListener("click", advance);
  ribbon.addEventListener("mouseenter", function () { hovering = true; clearTimeout(timer); });
  ribbon.addEventListener("mouseleave", function () { hovering = false; schedule(); });
  ribbon.addEventListener("focusin", function () { clearTimeout(timer); });
  ribbon.addEventListener("focusout", function () { setTimeout(schedule, 0); });
  document.addEventListener("visibilitychange", schedule);
  schedule();
})();
