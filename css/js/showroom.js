document.querySelectorAll('.showroom-item').forEach(item => {
    const images = item.querySelectorAll('.slider-img');
    const nextBtn = item.querySelector('.next-btn');
    const prevBtn = item.querySelector('.prev-btn');
    let currentIndex = 0;

    function updateSlider(newIndex) {
        images[currentIndex].classList.remove('active');
        currentIndex = (newIndex + images.length) % images.length;
        images[currentIndex].classList.add('active');
    }

    nextBtn.addEventListener('click', () => updateSlider(currentIndex + 1));
    prevBtn.addEventListener('click', () => updateSlider(currentIndex - 1));
});
