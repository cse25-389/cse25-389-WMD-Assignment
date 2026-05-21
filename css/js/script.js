// ==========================================================================
// PART 1: AUTOMATIC SLIDESHOW TIMER LOOP LOGIC
// ==========================================================================
let slides = document.querySelectorAll(".slide");
let slideIndex = 0;

function showSlide() {
    if (slides.length === 0) return;

    slides.forEach(slide => slide.classList.remove("active"));
    slides[slideIndex].classList.add("active");
    slideIndex = (slideIndex + 1) % slides.length;
}

showSlide();
setInterval(showSlide, 3000);

// ==========================================================================
// PART 2: CLICK TO VIEW FULL SCREEN LIGHTBOX INTERACTIVE COMPONENT
// ==========================================================================
const lightboxOverlay = document.getElementById('lightbox');
const lightboxTargetImg = document.getElementById('lightbox-target-img');
const lightboxCloseBtn = document.querySelector('.lightbox-close');
const zoomableImages = document.querySelectorAll('.zoom-pointer');

zoomableImages.forEach(img => {
    img.addEventListener('click', () => {
        if (!lightboxOverlay || !lightboxTargetImg) return;

        // ✅ FIX: Grab the current active slideshow image instead of a hidden behind-the-scenes slide row
        const slideshowContainer = img.closest('.slideshow');
        if (slideshowContainer) {
            const currentActiveSlide = slideshowContainer.querySelector('.slide.active');
            if (currentActiveSlide) {
                lightboxTargetImg.src = currentActiveSlide.src;
                lightboxTargetImg.alt = currentActiveSlide.alt;
            } else {
                lightboxTargetImg.src = img.src;
                lightboxTargetImg.alt = img.alt;
            }
        } else {
            lightboxTargetImg.src = img.src;
            lightboxTargetImg.alt = img.alt;
        }

        lightboxOverlay.style.display = 'flex'; 
    });
});

if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => {
        lightboxOverlay.style.display = 'none';
    });
}

if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (event) => {
        if (event.target === lightboxOverlay) {
            lightboxOverlay.style.display = 'none';
        }
    });
}
