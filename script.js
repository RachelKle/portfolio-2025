// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initThemeToggle();
    initSmoothScrolling();
    initScrollAnimations();
    initContactForm();
    initNavigationHighlight();
});

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
    
    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
        const icon = themeToggle.querySelector('i');
        
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link, .hero-buttons a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open (for future enhancement)
                closeMobileMenu();
            }
        });
    });
}

// Scroll Animations using Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.section-title, .about-text, .education-card, .skills-column, .project-card, .contact-info, .contact-form'
    );
    
    animateElements.forEach((element, index) => {
        // Add delay classes for staggered animations
        element.classList.add(`fade-in-delay-${(index % 3) + 1}`);
        observer.observe(element);
    });
}

// Contact Form Validation and Submission
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        let isValid = true;
        
        if (!validateName(nameInput.value)) {
            showError('nameError', 'El nombre debe tener al menos 2 caracteres');
            isValid = false;
        }
        
        if (!validateEmail(emailInput.value)) {
            showError('emailError', 'Por favor ingresa un email válido');
            isValid = false;
        }
        
        if (!validateMessage(messageInput.value)) {
            showError('messageError', 'El mensaje debe tener al menos 10 caracteres');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            handleFormSubmission(contactForm);
        }
    });
    
    // Real-time validation
    document.getElementById('name').addEventListener('input', function() {
        clearError('nameError');
    });
    
    document.getElementById('email').addEventListener('input', function() {
        clearError('emailError');
    });
    
    document.getElementById('message').addEventListener('input', function() {
        clearError('messageError');
    });
}

// Form Validation Functions
function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    errorElement.classList.remove('show');
    errorElement.textContent = '';
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.classList.remove('show');
        element.textContent = '';
    });
}

// Handle Form Submission
function handleFormSubmission(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset form
        form.reset();
        
        // Show success message
        showSuccessMessage();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div style="
            background: var(--success);
            color: white;
            padding: var(--space-md);
            border-radius: var(--radius-sm);
            margin-bottom: var(--space-md);
            text-align: center;
            font-weight: 500;
        ">
            <i class="fas fa-check-circle"></i> ¡Mensaje enviado correctamente!
        </div>
    `;
    
    const form = document.getElementById('contactForm');
    form.insertBefore(successDiv, form.firstChild);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Navigation Highlight on Scroll
function initNavigationHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Utility Functions
function closeMobileMenu() {
    // Future enhancement: Mobile menu functionality
}

// Enhanced Animation Classes
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-500) !important;
        background: var(--neutral-50);
    }
    
    [data-theme="dark"] .nav-link.active {
        background: var(--neutral-800);
    }
    
    .fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .fade-in-delay-1 { animation-delay: 0.1s; }
    .fade-in-delay-2 { animation-delay: 0.2s; }
    .fade-in-delay-3 { animation-delay: 0.3s; }
    
    @media (prefers-reduced-motion: reduce) {
        .fade-in,
        .fade-in-delay-1,
        .fade-in-delay-2,
        .fade-in-delay-3 {
            animation: none;
            opacity: 1;
            transform: none;
        }
        
        * {
            scroll-behavior: auto !important;
        }
    }
`;
document.head.appendChild(style);

// Keyboard Navigation Enhancement
document.addEventListener('keydown', function(e) {
    // ESC key to close any modals or reset states
    if (e.key === 'Escape') {
        // Future enhancement: Close mobile menu, modals, etc.
    }
    
    // Tab navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

// Remove keyboard navigation class on mouse use
document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Performance Optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(function() {
    // Any heavy scroll operations can be added here
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

// Error Handling for External Resources
window.addEventListener('error', function(e) {
    console.warn('Resource failed to load:', e.target.src || e.target.href);
});

// Analytics and Performance Tracking (for future enhancement)
function trackUserInteraction(action, element) {
    // Future enhancement: Track user interactions for analytics
    console.log(`User interaction: ${action} on ${element}`);
}

// Add event listeners for tracking (commented out for future use)
/*
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn, .nav-link, .project-link')) {
        trackUserInteraction('click', e.target.textContent.trim());
    }
});

document.addEventListener('scroll', debounce(function() {
    const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    if (scrollPercent % 25 === 0) { // Track at 25%, 50%, 75%, 100%
        trackUserInteraction('scroll', `${scrollPercent}%`);
    }
}, 1000));
*/

// Accessibility Enhancements
function enhanceAccessibility() {
    // Add skip link for keyboard navigation
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-500);
        color: var(--neutral-900);
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 1001;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content landmark
    const heroSection = document.getElementById('home');
    if (heroSection) {
        heroSection.setAttribute('id', 'main-content');
        heroSection.setAttribute('tabindex', '-1');
    }
}

// Initialize accessibility enhancements
enhanceAccessibility();

// Service Worker Registration (for future PWA enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Future enhancement: Register service worker for offline functionality
        console.log('Service Worker support detected');
    });
}

// Console welcome message
console.log(`
🚀 Portfolio de Raquel Klepache - Tester QA
📧 Contacto: raquelklepache50@gmail.com
💻 GitHub: https://github.com/RachelKle
🔗 LinkedIn: https://linkedin.com/in/raquel-maria-klepache

Sitio web desarrollado con:
- HTML5 semántico
- CSS3 moderno con variables y grid/flexbox
- JavaScript vanilla con ES6+
- Diseño responsive y accesible
- Modo oscuro/claro
- Animaciones suaves
- Validación de formularios
`);

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateName,
        validateEmail,
        validateMessage,
        debounce
    };
}