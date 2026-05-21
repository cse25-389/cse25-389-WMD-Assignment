// ==========================================================================
// PART 1: CAR IMAGE SLIDER NAVIGATION LOGIC
// ==========================================================================
document.querySelectorAll('.showroom-item').forEach(item => {
    const images = item.querySelectorAll('.slider-img');
    const nextBtn = item.querySelector('.next-btn');
    const prevBtn = item.querySelector('.prev-btn');
    let currentIndex = 0;

    if (images.length === 0 || !nextBtn || !prevBtn) return;

    function updateSlider(newIndex) {
        images[currentIndex].classList.remove('active');
        currentIndex = (newIndex + images.length) % images.length;
        images[currentIndex].classList.add('active');
    }

    nextBtn.addEventListener('click', () => updateSlider(currentIndex + 1));
    prevBtn.addEventListener('click', () => updateSlider(currentIndex - 1));
});


// ==========================================================================
// PART 2: CLICK TO VIEW FULL SCREEN LIGHTBOX INTERACTIVE LOGIC
// ==========================================================================
const lightboxOverlay = document.getElementById('lightbox');
const lightboxTargetImg = document.getElementById('lightbox-target-img');
const lightboxCloseBtn = document.querySelector('.lightbox-close');
const zoomableImages = document.querySelectorAll('.zoom-pointer');

// Open the image full screen when clicked
zoomableImages.forEach(img => {
    img.addEventListener('click', () => {
        if (!lightboxOverlay || !lightboxTargetImg) return;
        lightboxOverlay.style.display = 'flex'; // Pop up the overlay backdrop
        lightboxTargetImg.src = img.src;        // Sync the image source path
        lightboxTargetImg.alt = img.alt;
    });
});

// Close full screen view when clicking the 'X' button
if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => {
        lightboxOverlay.style.display = 'none';
    });
}

// Close full screen view automatically if the user clicks the dark backdrop
if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (event) => {
        if (event.target === lightboxOverlay) {
            lightboxOverlay.style.display = 'none';
        }
    });
}
