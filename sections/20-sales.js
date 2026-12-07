/* Reveal each sales image once as it enters view. */
(function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var images = document.querySelectorAll(".sales .hero-photo, .sales .role .card-img");
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("image-pop-pending");
      entry.target.classList.add("image-pop-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: .18 });
  images.forEach(function (img) { img.classList.add("image-pop-pending"); observer.observe(img); });
})();

/* Stagger each card's headline, individual benefits, caption and value from its copy side. */
(function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var copies = document.querySelectorAll(".sales .role-copy");
  function lines(copy) { return copy.querySelectorAll("h3, .ticks li, .sales-caption, .role-value"); }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      lines(entry.target).forEach(function (line, i) {
        line.style.setProperty("--fly-delay", (i * .20) + "s");
        line.classList.remove("text-fly-pending");
        line.classList.add("text-fly-visible");
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: .15 });
  copies.forEach(function (copy) {
    lines(copy).forEach(function (line) { line.classList.add("text-fly-pending"); });
    observer.observe(copy);
  });
})();
