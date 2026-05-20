let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    // Safety check: if there are no slides on the page, stop running
    if (slides.length === 0) return;

    // Remove the 'active' class from all slides
    slides.forEach(slide => slide.classList.remove("active"));

    // Add the 'active' class to the current slide index
    slides[index].classList.add("active");

    // Move to next image index
    index++;

    // Reset back to 0 if we reached the end of the image list
    if (index >= slides.length) {
        index = 0;
    }
}

// Run once immediately so the page doesn't look empty for 3 seconds
showSlide();

// Automatically trigger the loop every 3000ms (3 seconds)
setInterval(showSlide, 3000);
