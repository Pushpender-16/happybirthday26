const elements = document.querySelectorAll(".scroll-animate");

window.addEventListener("scroll", () => {
  let triggerBottom = window.innerHeight * 0.8;

  elements.forEach(el => {
    let boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add("active");
    }
  });
});
window.addEventListener("scroll", () => {
  const video = document.getElementById("bg-video");
  video.playbackRate = 0.5; // slow cinematic
});



