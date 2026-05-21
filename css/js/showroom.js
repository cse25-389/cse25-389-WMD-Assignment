// ==========================================================================
// 1. DIRECT CAR ARROW SLIDER ACTION LOGIC
// ==========================================================================
function changeSlide(buttonElement, direction) {
    // 🛑 Prevent the click from bubbling up and triggering the full-screen lightbox
    if (window.event) {
        window.event.preventDefault();
        window.event.stopPropagation();
    }

    // Find the closest slider wrapper box container holding this button
    const sliderContainer = buttonElement.closest('.car-slider');
    if (!sliderContainer) return;

    // Grab all images inside this specific slider
    const images = sliderContainer.querySelectorAll('.slider-img');
    if (images.length === 0) return;

    // Find which image index is currently active
    let currentIndex = -1;
    for (let i = 0; i < images.length; i++) {
        if (images[i].classList.contains('active')) {
            currentIndex = i;
            break;
        }
    }

    // If no active image was found, default back to the first one
    if (currentIndex === -1) currentIndex = 0;

    // Hide the current active image
    images[currentIndex].classList.remove('active');

    // Calculate the next slide index securely (handles wrapping around ends seamlessly)
    let nextIndex = (currentIndex + direction + images.length) % images.length;

    // Show the new image
    images[nextIndex].classList.add('active');
}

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

        // Check if this image lives inside an arrow slider layout container wrapper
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
