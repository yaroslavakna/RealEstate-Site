
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach((item) => {
        const trigger = item.querySelector('.faq-trigger');
        const icon = item.querySelector('.faq-icon');

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('is-open');

            faqItems.forEach((other) => {
                other.classList.remove('is-open');

                other.querySelector('.faq-trigger')
                    .setAttribute('aria-expanded', 'false');

                other.querySelector('.faq-icon').textContent = '+';
            });

            if (!isOpen) {
                item.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
                icon.textContent = '−';
            }
        });
    });
});

