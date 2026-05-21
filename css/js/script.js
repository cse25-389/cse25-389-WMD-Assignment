// ==========================================================================
// PART 1: AUTOMATIC SLIDESHOW TIMER LOOP LOGIC
// ==========================================================================
let slides = document.querySelectorAll(".slide");
let slideIndex = 0;

function showSlide() {
    if (slides.length === 0) return;

    // Strip active tracking flag states off items
    slides.forEach(slide => slide.classList.remove("active"));

    // Set layout assignment state tracking index boundaries safely
    slides[slideIndex].classList.add("active");

    slideIndex = (slideIndex + 1) % slides.length;
}

// Fire calculation loop immediately on page compilation startup
showSlide();
setInterval(showSlide, 3000);


// ==========================================================================
// PART 2: CLICK TO VIEW FULL SCREEN LIGHTBOX INTERACTIVE COMPONENT
// ==========================================================================
const lightboxOverlay = document.getElementById('lightbox');
const lightboxTargetImg = document.getElementById('lightbox-target-img');
const lightboxCloseBtn = document.querySelector('.lightbox-close');
const zoomableImages = document.querySelectorAll('.zoom-pointer');

// Register active event selection interaction listeners
zoomableImages.forEach(img => {
    img.addEventListener('click', () => {
        if (!lightboxOverlay || !lightboxTargetImg) return;
        lightboxOverlay.style.display = 'flex'; // Unveil modal wrapper container frame
        lightboxTargetImg.src = img.src;        // Sync image pathway targets
        lightboxTargetImg.alt = img.alt;
    });
});

// Close interactive interface when click hits exit button element
if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => {
        lightboxOverlay.style.display = 'none';
    });
}

// Background layer clicking dismissal check logic handler execution
if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (event) => {
        if (event.target === lightboxOverlay) {
            lightboxOverlay.style.display = 'none';
        }
    });
}
