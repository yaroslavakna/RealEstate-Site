
document.addEventListener("DOMContentLoaded", () => {
    const sliders = document.querySelectorAll(".location-slider");

    sliders.forEach((slider) => {
        const slides = slider.querySelector(".location-slides");
        const images = slider.querySelectorAll(".location-slides img");
        const prevButton = slider.querySelector(".location-prev");
        const nextButton = slider.querySelector(".location-next");
        const counter = slider.querySelector(".location-counter");

        if (!slides || images.length === 0) return;

        let currentIndex = 0;
        let autoPlay;
        let touchStartX = 0;
        let touchEndX = 0;
        let isVisible = false;
        let isHovered = false;

        const total = images.length;

        function updateSlider() {
            slides.style.transform = `translateX(-${currentIndex * 100}%)`;

            if (counter) {
                counter.textContent =
                    `${String(currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
            }
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % total;
            updateSlider();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + total) % total;
            updateSlider();
        }

        function stopAutoPlay() {
            clearInterval(autoPlay);
        }

        function startAutoPlay() {
            stopAutoPlay();

            if (!isVisible || isHovered || document.hidden) return;

            autoPlay = setInterval(() => {
                nextSlide();
            }, 5000);
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                nextSlide();
                startAutoPlay();
            });
        }

        if (prevButton) {
            prevButton.addEventListener("click", () => {
                prevSlide();
                startAutoPlay();
            });
        }

        slider.addEventListener("mouseenter", () => {
            isHovered = true;
            stopAutoPlay();
        });

        slider.addEventListener("mouseleave", () => {
            isHovered = false;
            startAutoPlay();
        });

        slider.addEventListener("touchstart", (event) => {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        slider.addEventListener("touchend", (event) => {
            touchEndX = event.changedTouches[0].screenX;

            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) < 45) return;

            if (difference > 0) {
                nextSlide();
            } else {
                prevSlide();
            }

            startAutoPlay();
        }, { passive: true });

        updateSlider();

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                isVisible = entry.isIntersecting;

                if (isVisible) {
                    startAutoPlay();
                } else {
                    stopAutoPlay();
                }
            });
        }, { threshold: 0.2 });

        observer.observe(slider);
    });

    document.addEventListener("visibilitychange", () => {
        sliders.forEach((slider) => {
            if (document.hidden) {
                clearInterval(slider.autoPlay);
            }
        });
    });
});

