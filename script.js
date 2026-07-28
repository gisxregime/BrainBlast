// DOM Elements
const sections = document.querySelectorAll('.view-section');
const navVisitor = document.getElementById('nav-visitor');
const navSeller = document.getElementById('nav-seller');
const navBuyer = document.getElementById('nav-buyer');
const navLinks = document.querySelectorAll('.nav-link, .nav-btn');

// Navigation Logic
function navigateTo(targetId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    // Show target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
}

// Role Management Logic
function setRole(role) {
    // Hide all navs first
    navVisitor.classList.add('hidden');
    navSeller.classList.add('hidden');
    navBuyer.classList.add('hidden');

    // Show nav and go to appropriate dashboard based on role
    if (role === 'seller') {
        navSeller.classList.remove('hidden');
        navigateTo('seller-dashboard');
    } else if (role === 'buyer') {
        navBuyer.classList.remove('hidden');
        navigateTo('buyer-dashboard');
    } else {
        // Visitor default
        navVisitor.classList.remove('hidden');
        navigateTo('landing-page');
    }
}

// Attach Event Listeners to navigation buttons/links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.currentTarget.getAttribute('data-target');
        if (target) {
            navigateTo(target);
        }
    });
});

// Initialize to visitor landing page on load
document.addEventListener('DOMContentLoaded', () => {
    setRole('visitor');
});
