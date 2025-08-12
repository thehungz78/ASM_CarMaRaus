const slides = document.querySelectorAll('.banner-slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const pauseBtn = document.querySelector('.pause');
const dotsContainer = document.querySelector('.dots-container');

let currentIndex = 0;
let isPaused = false;
let interval;

// Create dots
slides.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showSlide(index));
    dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        dots[i].classList.toggle('active', i === index);
    });
    currentIndex = index;
}

function changeSlide(n) {
    currentIndex = (currentIndex + n + slides.length) % slides.length;
    showSlide(currentIndex);
}

function togglePause() {
    isPaused = !isPaused;
    pauseBtn.innerHTML = isPaused ? '&#9658;' : '&#10073;&#10073;';
}

function startAutoSlide() {
    interval = setInterval(() => {
        if (!isPaused) {
            changeSlide(1);
        }
    }, 5000);
}

// Event listeners
prevBtn.addEventListener('click', () => changeSlide(-1));
nextBtn.addEventListener('click', () => changeSlide(1));
pauseBtn.addEventListener('click', togglePause);

// Start auto slideshow
startAutoSlide();
