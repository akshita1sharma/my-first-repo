const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCounter = document.getElementById("lightboxCounter");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("visible");
  requestAnimationFrame(() => {
    lightboxImage.classList.add("visible");
  });
}

function closeLightbox() {
  lightboxImage.classList.remove("visible");
  lightbox.classList.remove("visible");
}

function updateLightbox() {
  const item = galleryItems[currentIndex];
  const img = item.querySelector("img");
  const title = item.querySelector(".gallery-meta span")?.textContent || "Image";

  lightboxImage.src = img.src;
  lightboxTitle.textContent = title;
  lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;

  lightboxImage.classList.remove("visible");
  requestAnimationFrame(() => {
    void lightboxImage.offsetWidth;
    lightboxImage.classList.add("visible");
  });
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  updateLightbox();
}

function showPrev() {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  updateLightbox();
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => openLightbox(index));
});

closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  closeLightbox();
});

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showPrev();
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showNext();
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("visible")) return;

  if (e.key === "Escape") {
    closeLightbox();
  } else if (e.key === "ArrowRight") {
    showNext();
  } else if (e.key === "ArrowLeft") {
    showPrev();
  }
});
