const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");

const brightnessSlider = document.getElementById("brightness");
const contrastSlider = document.getElementById("contrast");

let brightness = 0;
let contrast = 100;

/* Load image */
imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (!file) return;

  imagePreview.src = URL.createObjectURL(file);
  imagePreview.style.display = "block";
  applyFilters();
});

/* Brightness control */
brightnessSlider.addEventListener("input", () => {
  brightness = brightnessSlider.value;
  applyFilters();
});

/* Contrast control */
contrastSlider.addEventListener("input", () => {
  contrast = contrastSlider.value;
  applyFilters();
});

/* Apply CSS filters */
function applyFilters() {
  imagePreview.style.filter = `
    brightness(${100 + Number(brightness)}%)
    contrast(${contrast}%)
  `;
}
