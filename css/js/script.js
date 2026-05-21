// ==========================================================================
// PART 1: AUTOMATIC SLIDESHOW LOGIC
// ==========================================================================
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    if (slides.length === 0) return;

    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
    index = (index + 1) % slides.length;
}

showSlide();
setInterval(showSlide, 3000);


// ==========================================================================
// PART 2: CLICK-TO-ZOOM FULL SCREEN LOGIC
// ==========================================================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-target-img');
const closeBtn = document.querySelector('.lightbox-close');
const clickableImages = document.querySelectorAll('.zoom-pointer');

// Open image full screen when clicked
clickableImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex'; // Make the overlay pop up
        lightboxImg.src = img.src;      // Set the full-screen source to match the image
        lightboxImg.alt = img.alt;
    });
});

// Close full screen overlay when clicking the 'X' button
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
}

// Close full screen overlay automatically if the user clicks anywhere on the dark backdrop
if (lightbox) {
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
}
