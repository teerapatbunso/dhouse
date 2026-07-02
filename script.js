let slideIndex = 0;
const slides = Array.from(document.getElementsByClassName("banner-img"));
const dots = Array.from(document.getElementsByClassName("dot"));

function showSlides(n) {
    slideIndex = (n + slides.length) % slides.length;

    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === slideIndex);
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === slideIndex);
    });
}

function changeSlide(n) {
    clearInterval(autoSlide);
    showSlides(slideIndex + n);
    autoSlide = setInterval(() => {
        changeSlide(1);
    }, 3000);
}

function currentSlide(n) {
    clearInterval(autoSlide);
    showSlides(n);
    autoSlide = setInterval(() => {
        changeSlide(1);
    }, 3000);
}

showSlides(slideIndex);
let autoSlide = setInterval(() => {
    changeSlide(1);
}, 3000);