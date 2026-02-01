/* ========================================
   IEEE CS Student Chapter - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSmoothScrolling();
    initEventTabs();
    initScrollAnimations();
    initObserver();
});

/* ========================================
   Navigation - Mobile Menu Toggle
   ======================================== */
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu
    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navbarMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

/* ========================================
   Smooth Scrolling with Lenis.js
   ======================================== */
function initSmoothScrolling() {
    // Load Lenis for premium smooth scrolling
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/darkroomengineering/lenis@latest/bundled/lenis.js';
    script.async = true;
    document.head.appendChild(script);

    script.onload = function() {
        const lenis = new Lenis({
            // Smooth scrolling duration (lower = faster)
            duration: 1.5,
            // Easing function for natural feel
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            // Direction settings
            direction: 'vertical',
            gestureDirection: 'vertical',
            // Enable smooth scrolling
            smooth: true,
            // Mouse wheel scroll speed
            mouseMultiplier: 1,
            // Touch device settings
            smoothTouch: true,
            touchMultiplier: 1.5,
            // Prevent infinite scroll
            infinite: false,
            // Prevent scroll bounce
            syncTouch: false,
        });

        // Stop animation on user scroll
        lenis.on('scroll', (e) => {
            // Optional: Add custom scroll handling here
        });

        // Animation loop for smooth scrolling
        let lastTime = Date.now();
        function raf(time) {
            const deltaTime = time - lastTime;
            lastTime = time;
            
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Expose lenis globally for debugging
        window.lenis = lenis;
    };

    // Fallback: Enable smooth scroll in CSS if Lenis fails
    document.documentElement.style.scrollBehavior = 'smooth';
}

/* ========================================
   Event Tabs
   ======================================== */
function initEventTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // Set default active tab
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
    }
    if (tabContents.length > 0) {
        tabContents[0].classList.add('active');
    }
}

/* ========================================
   Scroll Animations (Intersection Observer)
   ======================================== */
function initObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add fade-in animation to cards when they come into view
                if (entry.target.classList.contains('stat-card') ||
                    entry.target.classList.contains('featured-card') ||
                    entry.target.classList.contains('committee-card') ||
                    entry.target.classList.contains('event-card') ||
                    entry.target.classList.contains('gallery-item') ||
                    entry.target.classList.contains('contact-card')) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
                    }, 50);
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll(
        '.stat-card, .featured-card, .committee-card, .event-card, .gallery-item, .contact-card'
    ).forEach(el => observer.observe(el));
}

function initScrollAnimations() {
    // Optimized scroll effects with throttling
    let lastScrollTime = 0;
    const scrollThrottle = 16; // ~60fps
    
    window.addEventListener('scroll', function() {
        const now = Date.now();
        if (now - lastScrollTime < scrollThrottle) return;
        lastScrollTime = now;
        
        const scrollTop = window.scrollY;
        
        // Parallax effect for hero section (very subtle)
        const heroSection = document.querySelector('.hero');
        if (heroSection && scrollTop < window.innerHeight) {
            heroSection.style.transform = `translateY(${scrollTop * 0.05}px)`;
        }
        
        // Optional: Add scroll depth tracking
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        // Update scroll progress (optional visual indicator)
        if (window.scrollPercent !== scrollPercent) {
            window.scrollPercent = scrollPercent;
        }
    }, { passive: true });
}

/* ========================================
   Accessibility & Keyboard Navigation
   ======================================== */
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        const menuToggle = document.getElementById('menuToggle');
        const navbarMenu = document.getElementById('navbarMenu');
        menuToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
    }

    // Tab navigation for buttons
    if (e.key === 'Tab') {
        document.addEventListener('focus', updateFocusStyles, true);
    }
});

function updateFocusStyles(e) {
    if (e.target.matches('a, button')) {
        e.target.style.outline = '2px solid #00629B';
        e.target.style.outlineOffset = '2px';
    }
}

/* ========================================
   Utility Functions
   ======================================== */

// Scroll to section with smooth animation
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        // Scroll to element with offset for fixed navbar
        const offsetTop = section.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        // Alternative: Use element scroll into view
        // section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Add smooth scroll to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const targetId = href.substring(1);
            scrollToSection(targetId);
        }
    });
});

// Preload fonts for better performance
if ('fonts' in document) {
    Promise.all([
        document.fonts.load('600 24px Montserrat'),
        document.fonts.load('400 16px Inter'),
    ]).then(() => {
        document.body.style.fontFamily = "'Inter', sans-serif";
    });
}

/* ========================================
   Print Optimization
   ======================================== */
window.addEventListener('beforeprint', function() {
    document.body.classList.add('print-mode');
});

window.addEventListener('afterprint', function() {
    document.body.classList.remove('print-mode');
});

/* ========================================
   Performance Optimization
   ======================================== */

// Lazy load images (if added in future)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ========================================
   Logging for Debugging (can be removed in production)
   ======================================== */
console.log('IEEE CS Student Chapter Website - Loaded Successfully');
console.log('Version: 1.0.0');
console.log('Smooth Scrolling: Lenis.js enabled');
