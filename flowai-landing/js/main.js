/**
 * FlowAI Landing Page - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollObserver();
    initFAQAccordion();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileMenu() {
    const navbar = document.getElementById('navbar');
    const toggleBtn = document.querySelector('.navbar__toggle');
    const navLinks = document.querySelectorAll('.navbar__link');

    if (!navbar || !toggleBtn) return;

    // Toggle menu
    toggleBtn.addEventListener('click', () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', !isExpanded);
        navbar.classList.toggle('is-menu-open');
        
        // Transform hamburger icon (optional enhancement)
        const icon = toggleBtn.querySelector('svg');
        if (!isExpanded) {
            icon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
        } else {
            icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('is-menu-open');
            toggleBtn.setAttribute('aria-expanded', 'false');
            const icon = toggleBtn.querySelector('svg');
            icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
        });
    });
}

/**
 * Scroll Reveal Animation via IntersectionObserver
 */
function initScrollObserver() {
    const revealElements = document.querySelectorAll('.reveal-up');
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        // If reduced motion is preferred, show all elements immediately
        revealElements.forEach(el => {
            el.classList.add('is-visible');
            el.style.transition = 'none';
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Trigger slightly before the element hits the bottom
        threshold: 0.1 // 10% of element visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => scrollObserver.observe(el));
}

/**
 * FAQ Accordion with Smooth Height Transition
 */
function initFAQAccordion() {
    const faqHeaders = document.querySelectorAll('.faq-item__header');
    
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            const content = header.nextElementSibling;
            
            // Close all other open accordions (optional: remove if you want multiple open)
            document.querySelectorAll('.faq-item__header[aria-expanded="true"]').forEach(activeHeader => {
                if (activeHeader !== header) {
                    activeHeader.setAttribute('aria-expanded', 'false');
                    activeHeader.nextElementSibling.style.maxHeight = null;
                }
            });

            // Toggle current accordion
            if (isExpanded) {
                header.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
            } else {
                header.setAttribute('aria-expanded', 'true');
                // Set max-height to scrollHeight for smooth CSS transition
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
    
    // Handle window resize for open accordions to prevent cutoff
    window.addEventListener('resize', () => {
        const activeContents = document.querySelectorAll('.faq-item__header[aria-expanded="true"] + .faq-item__content');
        activeContents.forEach(content => {
            content.style.maxHeight = content.scrollHeight + "px";
        });
    });
}
