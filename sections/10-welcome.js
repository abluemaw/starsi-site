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
