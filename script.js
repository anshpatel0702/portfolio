/* ═══════════════════════════════════════════════════════════════
   ANSH PATEL — PORTFOLIO JAVASCRIPT
   Scroll animations, navigation, and interactions
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    /* ─── Elements ─── */
    const navbar       = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks     = document.getElementById('navLinks');
    const backToTop    = document.getElementById('backToTop');
    const allNavLinks  = document.querySelectorAll('.nav-link');
    const fadeEls      = document.querySelectorAll('.fade-in');
    const statNumbers  = document.querySelectorAll('.stat-number');

    /* ─── Navbar scroll behavior ─── */
    let lastScroll = 0;
    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Add scrolled class for subtle border
        navbar.classList.toggle('scrolled', scrollY > 50);

        // Back-to-top button
        backToTop.classList.toggle('visible', scrollY > 600);

        lastScroll = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    /* ─── Mobile menu toggle ─── */
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    /* ─── Active nav link on scroll ─── */
    const sections = document.querySelectorAll('section[id]');

    const updateActiveLink = () => {
        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop - 100;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                allNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });

    /* ─── Back to top ─── */
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ─── Intersection Observer for fade-in animations ─── */
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(el => fadeObserver.observe(el));

    /* ─── Animated stat counters ─── */
    let statsAnimated = false;

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            el.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        };

        requestAnimationFrame(tick);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach(num => animateCounter(num));
                statsObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    const statsRow = document.querySelector('.stats-row');
    if (statsRow) {
        statsObserver.observe(statsRow);
    }

    /* ─── Gentle parallax on hero portrait ─── */
    const portrait = document.querySelector('.portrait-wrapper');
    const heroSection = document.querySelector('.hero');

    if (portrait && heroSection) {
        window.addEventListener('scroll', () => {
            const heroRect = heroSection.getBoundingClientRect();
            if (heroRect.bottom > 0) {
                const scrollRatio = window.scrollY / heroSection.offsetHeight;
                const translateY = scrollRatio * 40;
                portrait.style.transform = `translateY(${translateY}px)`;
            }
        }, { passive: true });
    }

    /* ─── Greeting text parallax ─── */
    const greeting = document.querySelector('.hero-greeting');

    if (greeting && heroSection) {
        window.addEventListener('scroll', () => {
            const heroRect = heroSection.getBoundingClientRect();
            if (heroRect.bottom > 0) {
                const scrollRatio = window.scrollY / heroSection.offsetHeight;
                const translateY = scrollRatio * -30;
                const scale = 1 + scrollRatio * 0.05;
                greeting.style.transform = `translate(-50%, -55%) translateY(${translateY}px) scale(${scale})`;
            }
        }, { passive: true });
    }

    /* ─── Smooth anchor scrolling (fallback for older browsers) ─── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});
