const photos = [
  ["entrance", "Entrance"],
  ["living-room", "Living room"],
  ["living-room-tv", "Living room"],
  ["kitchen", "Kitchen"],
  ["dining-area", "Dining area"],
  ["master-bedroom", "Master bedroom"],
  ["master-wardrobe", "Master bedroom"],
  ["childrens-bedroom", "Children's bedroom"],
  ["parents-bedroom", "Parents' bedroom"],
  ["floor-plan", "Floor plan"],
];
const $ = (id) => document.getElementById(id);
const viewer = $("viewer");
let current = 0;

function show(i) {
  current = (i + photos.length) % photos.length;
  const [file, title] = photos[current];
  $("big").src = `images/${file}.jpg`;
  $("big").alt = title;
  $("caption").textContent = `${title} (${current + 1} of ${photos.length})`;
}

document.querySelectorAll("[data-open]").forEach((button) =>
  button.addEventListener("click", () => {
    show(Number(button.dataset.open));
    viewer.showModal();
  })
);
$("prev").addEventListener("click", () => show(current - 1));
$("next").addEventListener("click", () => show(current + 1));
$("close").addEventListener("click", () => viewer.close());
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
let startX = 0;
viewer.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
viewer.addEventListener("touchend", (e) => {
  const moved = e.changedTouches[0].clientX - startX;
  if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
});
