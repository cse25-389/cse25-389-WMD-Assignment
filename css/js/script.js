// ==========================================================================
// 1. MAIN MODELS PAGE AUTOMATIC SLIDESHOW LOOP
// ==========================================================================
let slides = document.querySelectorAll(".slide");
let slideIndex = 0;

function showSlide() {
    if (slides.length === 0) return;

    // Reset all slides to transparent
    slides.forEach(slide => slide.classList.remove("active"));
    
    // Fade in the current slide frame row
    slides[slideIndex].classList.add("active");
    
    // Cycle forward safely inside indices array limits
    slideIndex = (slideIndex + 1) % slides.length;
}

if (slides.length > 0) {
    showSlide();
    setInterval(showSlide, 3000);
}

// ==========================================================================
// 2. MAIN MODELS PAGE FULLSCREEN VIEW OVERLAY LOGIC
// ==========================================================================
const lightboxOverlay = document.getElementById('lightbox');
const lightboxTargetImg = document.getElementById('lightbox-target-img');
const lightboxCloseBtn = document.querySelector('.lightbox-close');
const zoomableImages = document.querySelectorAll('.zoom-pointer');

zoomableImages.forEach(img => {
    img.addEventListener('click', () => {
        if (!lightboxOverlay || !lightboxTargetImg) return;

        // ✅ Check if it belongs to the automatic slideshow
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
