let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    // If a page doesn't have a slideshow (like about.html), stop running to prevent errors
    if (slides.length === 0) return;

    // Remove the "active" class from all images (makes them fade out)
    slides.forEach(slide => slide.classList.remove("active"));

    // Add the "active" class to the current image (makes it fade in)
    slides[index].classList.add("active");

    // Move to the next image index
    index++;

    // If we reach the end of the images, loop back to the first one (0)
    if (index >= slides.length) {
        index = 0;
    }
}

// Run immediately on page load so the first image shows instantly
showSlide();

// Automatically trigger the change every 3000 milliseconds (3 seconds)
setInterval(showSlide, 3000);
