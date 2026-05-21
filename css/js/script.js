
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    // If the browser can't find slides on the page, stop running to avoid errors
    if (slides.length === 0) return;

    // 1. Reset all slides: hide them and push them to the background
    slides.forEach(slide => {
        slide.classList.remove("active");
        slide.style.zIndex = "1"; 
    });

    // 2. Target the current slide: make it visible and bring it to the very front
    slides[index].classList.add("active");
    slides[index].style.zIndex = "10";

    // 3. Increment index and safely loop back to 0 at the end of the slide deck
    index = (index + 1) % slides.length;
}

// Fire once immediately so the user doesn't stare at a blank box for 3 seconds
showSlide();

// Smoothly trigger the function every 3000 milliseconds (3 seconds)
setInterval(showSlide, 3000);
