// FasterUI - Main JavaScript File

// DOM Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLinks = mobileMenu.querySelectorAll('a');

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking outside
mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
        mobileMenu.classList.add('hidden');
    }
});

// Close mobile menu when clicking on a link
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header Scroll Effect
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.classList.remove('shadow-lg');
    } else {
        header.classList.add('shadow-lg');
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card, .hover-card').forEach(card => {
    observer.observe(card);
});

document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('#services > div > div > div');
    serviceCards.forEach((card, index) => {
        card.classList.add('service-card');
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('border-red-500');
        } else {
            input.classList.remove('border-red-500');
        }
    });

    return isValid;
}

function setLoading(element, isLoading) {
    if (isLoading) {
        element.classList.add('loading');
        element.disabled = true;
    } else {
        element.classList.remove('loading');
        element.disabled = false;
    }
}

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

// Parallax Effect for Hero Section - DISABLED
// Background should stay fixed
// window.addEventListener('scroll', debounce(() => {
//     const scrolled = window.pageYOffset;
//     const heroBackground = document.querySelector('#home .absolute');
//     
//     if (heroBackground) {
//         heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
//     }
// }, 10));

// Active Navigation Link Highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener('scroll', debounce(() => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-primary-blue', 'font-bold');
        link.classList.add('text-gray-400');
        
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.remove('text-gray-400');
            link.classList.add('text-primary-blue', 'font-bold');
        }
    });
}, 100));

function toggleFaq(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('[data-lucide]');
    const allItems = document.querySelectorAll('#pricing .space-y-4 > div');

    allItems.forEach(item => {
        const otherButton = item.querySelector('button');
        const otherContent = otherButton.nextElementSibling;
        const otherIcon = otherButton.querySelector('[data-lucide]');

        if (otherButton !== button) {
            otherContent.classList.add('hidden');
            otherIcon.setAttribute('data-lucide', 'plus');
        }
    });

    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.setAttribute('data-lucide', 'minus');
    } else {
        content.classList.add('hidden');
        icon.setAttribute('data-lucide', 'plus');
    }

    lucide.createIcons();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.visibility = 'visible';
});

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        setLoading(submitBtn, true);
        submitBtn.textContent = 'Sending...';

        setTimeout(() => {
            setLoading(submitBtn, false);
            submitBtn.textContent = 'Message Sent! ✓';
            submitBtn.classList.add('bg-green-600');
            submitBtn.classList.remove('bg-primary-blue');

            this.reset();

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.classList.remove('bg-green-600');
                submitBtn.classList.add('bg-primary-blue');
            }, 3000);
        }, 2000);
    });
}
