const gallery = document.getElementById("gallery");
const links = Array.from(gallery.querySelectorAll("a[href"));

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbCounter = document.getElementById("lbCounter");
const btnClose = document.getElementById("btnClose");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");

let current = 0;
let openFromThumb = null;

function openLightbox(index) {
  current = index;
  const link = links[current];
  lbImg.src = link.getAttribute("href");
  lbImg.alt = link.querySelector("img")?.alt || "image";
  lbCaption.textContent =
    link.dataset.caption || link.querySelector("img")?.alt || "";
  lbCounter.textContent = `${current + 1} / ${links.length}`;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "";
  lbImg.src = "";
  openFromThumb?.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lbImg.src = "";
  openFromThumb?.focus();
}

function showNext(step = 1) {
  current = (current + step + links.length) % links.length;
  const link = links[current];
  lbImg.src = link.getAttribute("href");
  lbImg.alt = link.querySelector("img")?.alt || "عکس";
  lbCaption.textContent =
    link.dataset.caption || link.querySelector("img")?.alt || "";
  lbCounter.textContent = `${current + 1} / ${links.length}`;
}

links.forEach((a, index) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    openFromThumb = a;
    openLightbox(index);
  });
  // قابلیت باز شدن با Enter هنگام فوکوس
  a.setAttribute("tabindex", "0");
  a.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openFromThumb = a;
      openLightbox(index);
    }
  });
});

btnClose.addEventListener("click", closeLightbox);
btnPrev.addEventListener("click", () => showNext(-1));
btnNext.addEventListener("click", () => showNext(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") showNext(-1);
  else if (e.key === "ArrowRight") showNext(1);
});
