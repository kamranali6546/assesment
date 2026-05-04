/**
 * Syncro Landing Page Interactivity
 * Focus: Lightweight, performance-oriented vanilla JavaScript.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    let isMenuOpen = false;

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            
            if (isMenuOpen) {
                mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
                mobileMenu.classList.add('opacity-100', 'pointer-events-auto');
                document.body.style.overflow = 'hidden';
            } else {
                mobileMenu.classList.add('opacity-0', 'pointer-events-none');
                mobileMenu.classList.remove('opacity-100', 'pointer-events-auto');
                document.body.style.overflow = 'auto';
            }
        });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                isMenuOpen = false;
                mobileMenu.classList.add('opacity-0', 'pointer-events-none');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // 2. Pricing Toggle Logic
    const pricingToggle = document.getElementById('pricing-toggle');
    const toggleKnob = document.getElementById('toggle-knob');
    let isYearly = false;

    if (pricingToggle && toggleKnob) {
        const starterPrice = document.getElementById('price-starter');
        const proPrice = document.getElementById('price-pro');

        pricingToggle.addEventListener('click', () => {
            isYearly = !isYearly;
            
            // UI Animation
            toggleKnob.style.transform = isYearly ? 'translateX(24px)' : 'translateX(0)';
            
            // Price Update
            if (isYearly) {
                starterPrice.textContent = '$0';
                proPrice.textContent = '$39'; // 20% discount approx
            } else {
                starterPrice.textContent = '$0';
                proPrice.textContent = '$49';
            }
        });
    }

    // 3. Reveal on Scroll (Intersection Observer)
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Hero Image Reveal
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
        setTimeout(() => {
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateY(0)';
        }, 500);
    }

    // Generic Scroll Reveals
    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.2, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // 4. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
