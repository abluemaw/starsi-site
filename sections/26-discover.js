/* "Watch the StarSI Demo" starts the demo video next to it (the link still jumps to the video if scripts are off). */
(function () {
  var btn = document.querySelector(".demo-play"), v = document.getElementById("demo-video");
  if (!btn || !v) return;
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    v.scrollIntoView({ behavior: "smooth", block: "center" });
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  });
})();
