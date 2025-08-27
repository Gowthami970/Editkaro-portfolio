// Portfolio Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-filter");

    portfolioItems.forEach(item => {
      if (category === "all" || item.getAttribute("data-category") === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Lightbox Video Viewer
const lightbox = document.querySelector(".lightbox");
const lightboxVideo = document.querySelector("#lightbox-video");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".view-btn").forEach(button => {
  button.addEventListener("click", () => {
    const videoSrc = button.getAttribute("data-video");
    lightboxVideo.src = videoSrc;
    lightbox.classList.add("active");   // ✅ use CSS class instead of inline style
    lightboxVideo.play();
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("active");  // ✅ use CSS class
  lightboxVideo.pause();
  lightboxVideo.currentTime = 0;
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active"); // ✅ use CSS class
    lightboxVideo.pause();
    lightboxVideo.currentTime = 0;
  }
});
