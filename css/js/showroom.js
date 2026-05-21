// Locate all vehicle blocks on the page
const showroomItems = document.querySelectorAll('.showroom-item');

showroomItems.forEach(item => {
    // Look for elements specifically inside THIS vehicle item block only
    const images = item.querySelectorAll('.slider-img');
    const prevBtn = item.querySelector('.prev-btn');
    const nextBtn = item.querySelector('.next-btn');
    
    let currentIndex = 0;

    // Safety check: ensure images and buttons exist before adding features
    if (images.length === 0 || !prevBtn || !nextBtn) return;

    function changeSlide(newIndex) {
        // Remove active visibility class from current image
        images[currentIndex].classList.remove('active');
        
        // Update index with safe cyclic boundaries (loops back to end or start)
        currentIndex = (newIndex + images.length) % images.length;
        
        // Display new active image
        images[currentIndex].classList.add('active');
    }

    // Attach listeners to click movements
    nextBtn.addEventListener('click', () => {
        changeSlide(currentIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
        changeSlide(currentIndex - 1);
    });
});
