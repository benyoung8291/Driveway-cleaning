/* ============================================
   DRIVEWAY CLEANING — Site Interactions
   ============================================ */

(function () {
    'use strict';

    // --- Header scroll behaviour ---
    const header = document.getElementById('header');
    let lastScroll = 0;

    function onScroll() {
        const y = window.scrollY;
        if (y > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = y;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();


    // --- Mobile menu ---
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            const isOpen = nav.classList.toggle('open');
            toggle.classList.toggle('active', isOpen);
            toggle.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on link click
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                nav.classList.remove('open');
                toggle.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }


    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });


    // --- Scroll reveal animations ---
    var revealTargets = [
        '.service-card',
        '.result-card',
        '.step',
        '.testimonial-card',
        '.about-layout',
        '.faq-item',
        '.contact-layout',
        '.section-intro'
    ];

    function initReveal() {
        var elements = document.querySelectorAll(revealTargets.join(','));
        elements.forEach(function (el) {
            el.classList.add('reveal');
        });

        // Stagger cards within grids
        document.querySelectorAll('.services-grid, .results-grid, .testimonial-grid').forEach(function (grid) {
            grid.querySelectorAll('.reveal').forEach(function (card, i) {
                card.classList.add('reveal-delay-' + Math.min(i + 1, 4));
            });
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        elements.forEach(function (el) { observer.observe(el); });
    }

    // Init after DOM paint
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initReveal);
    } else {
        requestAnimationFrame(initReveal);
    }

})();
