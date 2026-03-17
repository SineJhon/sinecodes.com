// Adds active section highlighting for nav links with minimal JavaScript.
const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            const id = entry.target.getAttribute('id');
            links.forEach((link) => {
                const isActive = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('active', isActive);
            });
        });
    },
    {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0,
    }
);

sections.forEach((section) => observer.observe(section));
