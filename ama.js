let index = 0;
const slider = document.getElementById("slider");
const slides = slider.querySelectorAll("img");

function showSlide(i) {
  index = (i + slides.length) % slides.length;
  slider.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
  showSlide(index + 1);
}

function prevSlide() {
  showSlide(index - 1);
}

// Auto slide every 4 seconds
setInterval(() => {
  nextSlide();
}, 4000);