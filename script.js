let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const bgLayer = document.getElementById('bgLayer');
const progressBar = document.getElementById('progressBar');
const currentSlideNumNode = document.getElementById('currentSlideNum');

function updatePresentation() {
    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Show current slide
    const activeSlide = slides[currentSlide];
    activeSlide.classList.add('active');

    // Update background
    const bgImage = activeSlide.getAttribute('data-bg');
    if (bgImage) {
        bgLayer.style.backgroundImage = `url('${bgImage}')`;
        bgLayer.style.opacity = '1';
    } else {
        bgLayer.style.opacity = '0'; // Or set a default dark gradient
    }

    // Update controls
    currentSlideNumNode.innerText = currentSlide + 1;
    progressBar.style.width = `${((currentSlide + 1) / totalSlides) * 100}%`;
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updatePresentation();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updatePresentation();
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    }
});

// Initialize first slide setup
updatePresentation();

// Optional: Subtle parallax effect for mouse movement on images
document.addEventListener('mousemove', (e) => {
    const activeImageWrapper = document.querySelector('.slide.active .image-wrapper.hover-tilt');
    if (activeImageWrapper) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        activeImageWrapper.style.transform = `translateY(-10px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }
});
