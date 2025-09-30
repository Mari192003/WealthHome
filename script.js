'use strict';

// navbar toggle in mobile

const $navbar =document.querySelector("[data-navbar]")
const $navToggler = document.querySelector("[data-nav-toggler]")

$navToggler.addEventListener("click", () =>$navbar.classList.toggle("active"));


// Header Scroll State

const $header = document.querySelector("[data-header]");

window.addEventListener("scroll",e => {
    $header.classList[window.scrollY > 50 ? "add" : "remove"]("active");
});


// Add to favorite button toggle

const $toggleBtns = document.querySelectorAll("[data-toggle-btn]");
$toggleBtns.forEach($toggleBtn => {
    $toggleBtn.addEventListener("click", () => {
        $toggleBtn.classList.toggle("active");
    });
});


// About


// About Page Team Card Interaction
const teamCards = document.querySelectorAll('.team-card');
if (teamCards.length > 0) {
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });
}

// Simple Testimonial Slider (for mobile)
function setupTestimonialSlider() {
    const slider = document.querySelector('.testimonial-slider');
    if (!slider) return;
    
    // Only enable slider on mobile
    if (window.innerWidth >= 992) return;
    
    let currentIndex = 0;
    const testimonials = Array.from(slider.children);
    const totalTestimonials = testimonials.length;
    
    // Show first testimonial initially
    testimonials.forEach((testimonial, index) => {
        testimonial.style.display = index === 0 ? 'block' : 'none';
    });
    
    // Auto-rotate testimonials every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalTestimonials;
        testimonials.forEach((testimonial, index) => {
            testimonial.style.display = index === currentIndex ? 'block' : 'none';
            testimonial.style.opacity = '0';
            setTimeout(() => {
                testimonial.style.opacity = '1';
            }, 50);
        });
    }, 5000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupTestimonialSlider();
});

// Reinitialize on window resize
window.addEventListener('resize', function() {
    setupTestimonialSlider();
});