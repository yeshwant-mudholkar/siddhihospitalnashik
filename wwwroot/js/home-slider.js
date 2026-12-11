
document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector(".hero-slider");

    if (!slider) return;

    const slides = slider.querySelectorAll(".hero-slide");
    const backdrop = slider.querySelector(".hero-slider-backdrop");
    const previousButton = slider.querySelector(".hero-slider-arrow.prev");
    const nextButton = slider.querySelector(".hero-slider-arrow.next");
    const dotsContainer = slider.querySelector(".hero-slider-dots");

    const titleElement = document.getElementById("heroSlideTitle");
    const descriptionElement = document.getElementById("heroSlideDescription");

    if (!slides.length || !backdrop || !dotsContainer) return;

    let currentIndex = 0;
    let slideInterval;

    const slideDuration = 5000;

    // Slide titles and descriptions
    const slideContent = [
        {
            title: "Siddhi Hospital, Nashik",
            description: "A welcoming hospital environment focused on accessible, compassionate healthcare."
        },
        {
            title: "Intensive Care Unit",
            description: ""
        },
        {
            title: "Reception & Patient Services",
            description: ""
        },
        {
            title: "Operation Theatre",
            description: ""
        }
    ];

    // Create slide indicators
    slides.forEach(function (_, index) {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "hero-slider-dot";
        dot.setAttribute("aria-label", "Show slide " + (index + 1));

        dot.addEventListener("click", function () {
            showSlide(index);
            restartAutoSlide();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".hero-slider-dot");

    // Display selected slide
    function showSlide(index) {

        currentIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, i) {
            slide.classList.toggle("active", i === currentIndex);
        });

        dots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === currentIndex);
        });

        // Update blurred background
        const activeImage = slides[currentIndex].querySelector("img");

        if (activeImage) {
            backdrop.style.backgroundImage =
                'url("' + activeImage.src + '")';
        }

        // Update slide title and description
        const content = slideContent[currentIndex];

        if (content) {

            if (titleElement) {
                titleElement.textContent = content.title;
            }

            if (descriptionElement) {
                descriptionElement.textContent = content.description;
            }
        }
    }

    // Previous slide
    if (previousButton) {
        previousButton.addEventListener("click", function () {
            showSlide(currentIndex - 1);
            restartAutoSlide();
        });
    }

    // Next slide
    if (nextButton) {
        nextButton.addEventListener("click", function () {
            showSlide(currentIndex + 1);
            restartAutoSlide();
        });
    }

    // Automatic slideshow
    function startAutoSlide() {
        slideInterval = setInterval(function () {
            showSlide(currentIndex + 1);
        }, slideDuration);
    }

    // Restart timer after manual navigation
    function restartAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    // Initialize slider
    showSlide(0);
    startAutoSlide();

});
