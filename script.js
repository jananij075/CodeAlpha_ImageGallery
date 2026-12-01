// Image information used by the lightbox and category filters.
const galleryItems = [
  { title: "Still waters", category: "Nature", src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=90", alt: "Mountain range reflected in a clear lake" },
  { title: "Quiet geometry", category: "Architecture", src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1600&q=90", alt: "Minimal white modern architecture" },
  { title: "By the coast", category: "Travel", src: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1600&q=90", alt: "Colourful coastal village on a hillside" },
  { title: "Into the green", category: "Nature", src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=90", alt: "Sunlight filtering through a green forest" },
  { title: "Lines & light", category: "Architecture", src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1600&q=90", alt: "Architectural lines and glass facade" },
  { title: "Above the clouds", category: "Travel", src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=90", alt: "Dramatic mountain peaks under a cloudy sky" },
  { title: "Blue horizon", category: "Nature", src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1600&q=90", alt: "Ocean waves rolling towards the shore" },
  { title: "Desert dreams", category: "Travel", src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1600&q=90", alt: "Golden desert dunes" },
  { title: "Urban rhythm", category: "Architecture", src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1600&q=90", alt: "Contemporary city building" },
  { title: "Small wonders", category: "Nature", src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1600&q=90", alt: "Soft colourful flowers in a garden" },
  { title: "City stories", category: "Travel", src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&q=90", alt: "City street and skyline" },
  { title: "Into the wild", category: "Nature", src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&q=90", alt: "Peaceful mountain valley and lake" }
];

const cards = [...document.querySelectorAll(".gallery-card")];
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const imageCount = document.getElementById("imageCount");
const emptyState = document.getElementById("emptyState");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCounter = document.getElementById("lightboxCounter");
let visibleItems = galleryItems.map((item, index) => index);
let currentPosition = 0;
let lastFocusedCard = null;

function applyFilter(category) {
  visibleItems = [];
  cards.forEach((card, index) => {
    const show = category === "all" || card.dataset.category === category;
    card.hidden = !show;
    if (show) visibleItems.push(index);
  });
  imageCount.textContent = `${visibleItems.length} photograph${visibleItems.length === 1 ? "" : "s"}`;
  emptyState.hidden = visibleItems.length !== 0;
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === category;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

filterButtons.forEach(button => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

function showImage(position) {
  currentPosition = (position + visibleItems.length) % visibleItems.length;
  const item = galleryItems[visibleItems[currentPosition]];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCategory.textContent = item.category.toUpperCase();
  lightboxTitle.textContent = item.title;
  lightboxCounter.textContent = `${String(currentPosition + 1).padStart(2, "0")} / ${String(visibleItems.length).padStart(2, "0")}`;
}

function openLightbox(index) {
  const position = visibleItems.indexOf(index);
  if (position === -1) return;
  lastFocusedCard = cards[index];
  showImage(position);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeLightbox").focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedCard) lastFocusedCard.focus();
}

cards.forEach((card, index) => card.addEventListener("click", () => openLightbox(index)));
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("prevImage").addEventListener("click", () => showImage(currentPosition - 1));
document.getElementById("nextImage").addEventListener("click", () => showImage(currentPosition + 1));

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(currentPosition - 1);
  if (event.key === "ArrowRight") showImage(currentPosition + 1);
});

applyFilter("all");
