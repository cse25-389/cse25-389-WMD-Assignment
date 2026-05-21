// ==========================================================================
// 1. SHOWROOM ARROW SLIDER INTERACTION LOGIC
// ==========================================================================
document.querySelectorAll('.showroom-item').forEach(item => {
    const images = item.querySelectorAll('.slider-img');
    const nextBtn = item.querySelector('.next-btn');
    const prevBtn = item.querySelector('.prev-btn');
    let currentIndex = 0;

    // Safety check: skip this showroom item if elements are missing
    if (images.length === 0 || !nextBtn || !prevBtn) return;

    function updateSlider(newIndex) {
        // Remove active class from the current image
        images[currentIndex].classList.remove('active');
        
        // Calculate next index securely (wraps cleanly around the ends)
        currentIndex = (newIndex + images.length) % images.length;
        
        // Reveal the newly selected image
        images[currentIndex].classList.add('active');
    }

    // Next button click listener
    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // 🛑 Stops the click from bubbling up and opening the lightbox!
        updateSlider(currentIndex + 1);
    });

    // Previous button click listener
    prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // 🛑 Stops the click from bubbling up and opening the lightbox!
        updateSlider(currentIndex - 1);
    });
});

// ==========================================================================
// 2. FULLSCREEN LIGHTBOX MODAL POPUP LOGIC
// ==========================================================================
const lightboxOverlay = document.getElementById('lightbox');
const lightboxTargetImg = document.getElementById('lightbox-target-img');
const lightboxCloseBtn = document.querySelector('.lightbox-close');
const zoomableImages = document.querySelectorAll('.zoom-pointer');

zoomableImages.forEach(img => {
    img.addEventListener('click', () => {
        if (!lightboxOverlay || !lightboxTargetImg) return;

        // ✅ Grab the image container block wrapper
        const sliderWrapper = img.closest('.slider-wrapper');
        if (sliderWrapper) {
            // Target whichever picture has the visible '.active' layout tracking class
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

        // Open the fullscreen dark backdrop screen overlay
        lightboxOverlay.style.display = 'flex'; 
    });
});

// Close interactive full screen box when the 'X' button is clicked
if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => {
        lightboxOverlay.style.display = 'none';
    });
}

// Close full screen overlay automatically if you click anywhere on the dark backdrop space
if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (event) => {
        if (event.target === lightboxOverlay) {
            lightboxOverlay.style.display = 'none';
        }
    });
}
