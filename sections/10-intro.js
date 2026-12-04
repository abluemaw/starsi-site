/* Opening hero: the blue 300 rolls up from 0 and lands on 300 (about 2 seconds, slowing at the end),
   then turns gold with a bounce and a light sweep (class "is-done", styled in 10-intro.css).
   The page's own text is "300", so it reads right without scripts; reduced-motion visitors just see 300.
   It rolls again when the hero comes back after the film (the header logo). */
(function () {
  var el = document.querySelector(".intro-num");
  var hero = document.getElementById("intro");
  if (!el || !hero) return;
  var target = parseInt(el.textContent, 10) || 300;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-done"); return; }

  var raf = 0;
  function roll() {
    cancelAnimationFrame(raf);
    var start = null, dur = 2000;
    el.classList.remove("is-done");
    el.textContent = "0";
    function step(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
      else { void el.offsetWidth; el.classList.add("is-done"); }
    }
    raf = requestAnimationFrame(step);
  }

  // start once the hero is on screen (it is, on arrival)
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); roll(); }
    }, { threshold: 0.3 });
    io.observe(hero);
  } else {
    roll();
  }

  // roll again when the photo and words come back after the film
  if ("MutationObserver" in window) {
    var playing = hero.classList.contains("is-playing");
    new MutationObserver(function () {
      var now = hero.classList.contains("is-playing");
      if (playing && !now) roll();
      playing = now;
    }).observe(hero, { attributes: true, attributeFilter: ["class"] });
  }
})();
