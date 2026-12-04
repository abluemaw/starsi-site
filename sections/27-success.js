/* School owners' stories: one video box per school size. The videos play in the page's language
   (the English / Español / 한국어 buttons switch the whole site). To add a video, put the file in the video folder and write its path in VIDEOS
   (one per size and language). Leave "" and the box shows the "coming soon" note when someone asks to watch. */
(function () {
  var root = document.getElementById("success");
  if (!root) return;

  var VIDEOS = {
    small: { en: "", es: "", ko: "" },
    mid:   { en: "", es: "", ko: "" },
    big:   { en: "", es: "", ko: "" }
  };
  var SOON = { en: "Success story video coming soon", es: "Video de historia de éxito próximamente", ko: "성공 사례 영상 준비 중" };

  var pageLang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
  if (!SOON[pageLang]) pageLang = "en";
  var lang = pageLang;

  function boxes() { return [].slice.call(root.querySelectorAll(".success-video")); }

  // the photo and play button are in the page already; swap in the video when there is one, else add the "coming soon" note
  function render(b) {
    var url = (VIDEOS[b.getAttribute("data-size")] || {})[lang];
    var img = b.querySelector(".success-poster");
    if (url) {
      var v = document.createElement("video");
      v.controls = true; v.preload = "none"; v.playsInline = true; v.poster = img ? img.getAttribute("src") : ""; v.src = url; v.lang = lang;
      b.textContent = ""; b.appendChild(v);
    } else if (!b.querySelector(".success-soon")) {
      var soon = document.createElement("div"); soon.className = "success-soon"; soon.setAttribute("role", "status"); soon.textContent = SOON[pageLang];
      b.appendChild(soon);
    }
  }

  root.querySelectorAll(".story-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var b = root.querySelector('.success-video[data-size="' + btn.getAttribute("data-size") + '"]');
      if (!b) return;
      var v = b.querySelector("video");
      if (v) { v.play(); } else { b.classList.add("is-asked"); }
    });
  });

  boxes().forEach(render);
})();
