// ==========================================================================
// 1. SHOWROOM ARROW SLIDER INTERACTION LOGIC
// ==========================================================================
document.querySelectorAll('.showroom-item').forEach(item => {
    const images = item.querySelectorAll('.slider-img');
    const nextBtn = item.querySelector('.next-btn');
    const prevBtn = item.querySelector('.prev-btn');
    let currentIndex = 0;

    // Safety fallback: if elements are missing, don't run the script
    if (images.length === 0 || !nextBtn || !prevBtn) return;

    function updateSlider(newIndex) {
        // Hide the current active image
        images[currentIndex].classList.remove('active');
        
        // Calculate the next image index (looping back around if it hits boundaries)
        currentIndex = (newIndex + images.length) % images.length;
        
        // Reveal the newly selected image
        images[currentIndex].classList.add('active');
    }

    // Attach click listeners directly to the arrow button elements
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Stops the slider click from accidentally launching the fullscreen view
        updateSlider(currentIndex + 1);
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Stops the slider click from accidentally launching the fullscreen view
        updateSlider(currentIndex - 1);
    });
});

// ==========================================================================
// 2. FULLSCREEN LIGHTBOX LAYER MODAL LOGIC
// ==========================================================================
const lightboxOverlay = document.getElementById('lightbox');
const lightboxTargetImg = document.getElementById('lightbox-target-img');
const lightboxCloseBtn = document.querySelector('.lightbox-close');
const zoomableImages = document.querySelectorAll('.zoom-pointer');

zoomableImages.forEach(img => {
    img.addEventListener('click', () => {
        if (!lightboxOverlay || !lightboxTargetImg) return;

        // ✅ Check if this image lives inside an arrow slider layout
        const sliderWrapper = img.closest('.slider-wrapper');
        if (sliderWrapper) {
            // Find whichever picture currently has the visible '.active' class applied to it
            const activeImg = sliderWrapper.querySelector('.slider-img.active');
            if (activeImg) {
                lightboxTargetImg.src = activeImg.src;
                lightboxTargetImg.alt = activeImg.alt;
            } else {
                lightboxTargetImg.src = img.src;
                lightboxTargetImg.alt = img.alt;
            }
        } else {
            lightboxTargetImg.src = img.src;
            lightboxTargetImg.alt = img.alt;
        }

        // Display the dark fullscreen backdrop layer
        lightboxOverlay.style.display = 'flex'; 
    });
});

// Exit button action execution
if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => {
        lightboxOverlay.style.display = 'none';
    });
}

// Close fullscreen automatically if someone clicks the dark empty space around the image
if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (event) => {
        if (event.target === lightboxOverlay) {
            lightboxOverlay.style.display = 'none';
        }
    });
}
