/* Hide the sticky call-to-action bar while the welcome banner is on screen */
(function () {
  var el = document.getElementById("welcome");
  if (!el || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(function (e) { document.body.classList.toggle("welcome-active", e[0].isIntersecting); }, { threshold: 0.25 }).observe(el);
})();

/* Launch film: plays muted on arrival; the button restarts it with sound. It does not loop, so it ends on the logo. */
(function () {
  var video = document.querySelector(".welcome-film-video");
  var button = document.querySelector(".welcome-film-sound");
  if (!video || !button) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.pause();
  }

  button.addEventListener("click", function () {
    video.currentTime = 0;
    video.muted = false;
    video.controls = true;
    video.play();
    button.hidden = true;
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

