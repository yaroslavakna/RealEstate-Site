// SERVICES SLIDER CONTROLS

const servicesSlider = document.getElementById("services-slider");
const servicesNext = document.getElementById("services-next");
const servicesPrev = document.getElementById("services-prev");

if (servicesSlider && servicesNext && servicesPrev) {

    const getCards = () =>
        Array.from(servicesSlider.querySelectorAll(".service-card"));
    
const updateServiceArrows = () => {
    const maxScroll =
        servicesSlider.scrollWidth - servicesSlider.clientWidth;

    const currentScroll = servicesSlider.scrollLeft;

    const isAtStart = currentScroll <= 5;
    const isAtEnd = currentScroll >= maxScroll - 5;

    servicesPrev.hidden = isAtStart;
    servicesNext.hidden = maxScroll <= 5 || isAtEnd;

    servicesSlider.style.setProperty(
        "--fade-left",
        isAtStart ? "black" : "transparent"
    );

    servicesSlider.style.setProperty(
        "--fade-right",
        isAtEnd ? "black" : "transparent"
    );
};

    const moveServices = (direction) => {
        const cards = getCards();

        if (!cards.length) return;

        const sliderLeft =
            servicesSlider.getBoundingClientRect().left;

        const currentIndex = cards.reduce((closest, card, index) => {
            const cardLeft =
                card.getBoundingClientRect().left - sliderLeft;

            const closestLeft =
                cards[closest].getBoundingClientRect().left - sliderLeft;

            return Math.abs(cardLeft) < Math.abs(closestLeft)
                ? index
                : closest;
        }, 0);

        const targetIndex = Math.max(
            0,
            Math.min(currentIndex + direction * 2, cards.length - 1)
        );

        const targetCard = cards[targetIndex];

        const targetPosition =
            servicesSlider.scrollLeft +
            targetCard.getBoundingClientRect().left -
            sliderLeft;

        servicesSlider.scrollTo({
            left: targetPosition,
            behavior: "smooth"
        });
    };

    servicesNext.addEventListener("click", () => {
        moveServices(1);
    });

    servicesPrev.addEventListener("click", () => {
        moveServices(-1);
    });

    servicesSlider.addEventListener("scroll", updateServiceArrows);

    window.addEventListener("resize", updateServiceArrows);
updateServiceArrows();
}
