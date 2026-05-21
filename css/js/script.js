let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    if (slides.length === 0) return;

    // Remove the 'active' class from all slides
    slides.forEach(slide => slide.classList.remove("active"));

    // Add the 'active' class to the current slide index
    slides[index].classList.add("active");

    // Advance to the next slide, looping back to 0 if we hit the end
    index = (index + 1) % slides.length;
}

// Run once immediately so the page doesn't look empty for 3 seconds
showSlide();

// Automatically trigger the loop every 3000ms (3 seconds)
setInterval(showSlide, 3000);
