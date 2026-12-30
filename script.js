// Show fixed top navigation only after scrolling past the landing hero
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

// Scroll-spy active highlight for floating top navbar
const navLinks = Array.from(document.querySelectorAll('.nav-list .nav-link[href^="#"]'));
const trackedSections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

function updateActiveNav() {
    if (!trackedSections.length) return;
    const scrollPos = window.scrollY + 180;
    let activeId = trackedSections[0].id;
    trackedSections.forEach(sec => {
        if (scrollPos >= sec.offsetTop) {
            activeId = sec.id;
        }
    });
    navLinks.forEach(link => {
        const isMatch = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('active', isMatch);
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// Resume button prints/saves clean CV view
const resumeBtn = document.querySelector('.resume-print-btn');
if (resumeBtn) {
    resumeBtn.addEventListener('click', () => window.print());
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
