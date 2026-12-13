/* The poster is always visible first. The video only fades in after it is
   actually playing, so an unsupported or blocked video can never leave a
   black hero. Reduced-motion visitors keep the still image and do not
   download the video at all. */
(function () {
  var video = document.getElementById("hero-video");
  if (!video || !video.dataset.src) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  video.addEventListener("playing", function () {
    video.classList.add("playing");
  });
  video.addEventListener("error", function () {
    video.classList.remove("playing");
  });

  video.src = video.dataset.src;
  var attempt = video.play();
  if (attempt && attempt.catch) attempt.catch(function () {});
})();
