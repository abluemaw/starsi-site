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
