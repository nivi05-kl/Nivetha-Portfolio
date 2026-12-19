
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Mobile navigation
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', String(open));

        menuToggle.setAttribute(
            'aria-label',
            open ? 'Close navigation' : 'Open navigation'
        );
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');

            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
        });
    });
}

// Automatically update copyright year
const year = document.querySelector('#year');

if (year) {
    year.textContent = new Date().getFullYear();
}

// Scroll reveal animation
const revealItems = document.querySelectorAll(
    '.skill-group, .project-card, .timeline-item, .learning-note, .education-card, .recognition-card'
);

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    currentObserver.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12
        }
    );

    revealItems.forEach(item => {
        item.classList.add('reveal');
        observer.observe(item);
    });

} else {

    revealItems.forEach(item => {
        item.classList.add('is-visible');
    });

}
