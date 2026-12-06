/* Play the opening hero sequence when its content is visible, and replay when returning from the demo. */
(function () {
  var hero = document.getElementById("intro");
  var copy = hero && hero.querySelector(".intro-copy");
  if (!copy || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function start() { hero.classList.add("is-sequenced"); }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); start(); }
    }, { threshold: .1 });
    io.observe(copy);
  } else { start(); }
})();
