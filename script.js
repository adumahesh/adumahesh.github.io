// Show fixed top navigation only after scrolling past the front-page showcase
const siteHeader = document.querySelector('.header');
const welcomeSection = document.querySelector('#welcome');

function updateHeaderVisibility() {
    if (!siteHeader) return;
    const threshold = welcomeSection ? Math.max(120, welcomeSection.offsetHeight * 0.55) : 160;
    const shouldShow = window.scrollY > threshold;
    siteHeader.classList.toggle('visible', shouldShow);
    if (!shouldShow) {
        const nav = document.querySelector('.nav-list');
        const btn = document.querySelector('.mobile-menu-btn');
        if (nav && nav.classList.contains('active')) {
            nav.classList.remove('active');
            const icon = btn && btn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        }
    }
}

window.addEventListener('scroll', updateHeaderVisibility, { passive: true });
window.addEventListener('resize', updateHeaderVisibility);
updateHeaderVisibility();

// Front-Page Intro Carousel (starts collapsed showing only icon buttons + photo; click to reveal)
const carousel = document.querySelector('.intro-carousel');
if (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const tabs = Array.from(carousel.querySelectorAll('.carousel-tab'));
    const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
    const prevBtn = carousel.querySelector('.carousel-arrow.prev');
    const nextBtn = carousel.querySelector('.carousel-arrow.next');
    let currentIndex = -1;

    function goToSlide(index) {
        currentIndex = (index + slides.length) % slides.length;
        carousel.classList.remove('is-collapsed');
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));
        tabs.forEach((t, i) => {
            const active = i === currentIndex;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', String(active));
        });
        dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    function collapseCarousel() {
        currentIndex = -1;
        carousel.classList.add('is-collapsed');
        slides.forEach(s => s.classList.remove('active'));
        tabs.forEach(t => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        dots.forEach(d => d.classList.remove('active'));
    }

    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => {
            if (currentIndex === i) {
                collapseCarousel();
            } else {
                goToSlide(i);
            }
        });
    });

    dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));
    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex <= 0 ? slides.length - 1 : currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
        if (currentIndex === -1) return;
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 40) {
            goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
        }
    }, { passive: true });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navList = document.querySelector('.nav-list');

if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener('click', () => {
        navList.classList.toggle('active');
        // Toggle icon between bars and X
        const icon = mobileMenuBtn.querySelector('i');
        if (navList.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a nav link is clicked
    navList.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation classes to elements
document.querySelectorAll('.section-title, .about-card, .timeline-item, .edu-card').forEach(el => {
    el.classList.add('fade-in-up');
    observer.observe(el);
});

// CSS for the animations (injected dynamically for simplicity or added to CSS)
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    .fade-in-up {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .fade-in-up.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(styleSheet);
