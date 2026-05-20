let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    // 1. Safety check: If the page doesn't have slides, stop the function so it doesn't crash
    if (slides.length === 0) return;

    slides.forEach(slide => slide.classList.remove("active"));

    slides[index].classList.add("active");

    index++;
    if (index >= slides.length) {
        index = 0;
    }
}

// 2. Run the function once IMMEDIATELY on page load so the first transition is smooth
showSlide();

// 3. Then, keep looping it every 3 seconds
setInterval(showSlide, 3000);
