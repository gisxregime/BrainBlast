// State
let currentRole = 'visitor'; // 'visitor', 'seller', 'buyer'

// DOM Elements
const navVisitor = document.getElementById('nav-visitor');
const navSeller = document.getElementById('nav-seller');
const navBuyer = document.getElementById('nav-buyer');
const logoSeller = document.getElementById('logo-seller');
const logoBuyer = document.getElementById('logo-buyer');
const logoVisitor = document.querySelector('.nav-link[data-role="visitor"]');

const allViews = document.querySelectorAll('.view-section');
const navLinks = document.querySelectorAll('.nav-link');

// Initialize
function init() {
    updateNavVisibility();
    setupNavigation();
}

// Setup Event Listeners for Navigation
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            if (targetId) {
                navigateTo(targetId);
            }
        });
    });
}

// Navigate to a specific view
function navigateTo(viewId) {
    // Hide all views
    allViews.forEach(view => {
        view.classList.add('hidden');
    });

    // Show target view
    const targetView = document.getElementById(viewId);
    if (targetView) {
        // Special case: buyer browse view uses flex
        if (viewId === 'view-buyer-browse') {
            targetView.classList.remove('hidden');
            // Tailwind 'flex' class is already on the element, so removing hidden is enough
        } else if (viewId === 'view-seller-messages' || viewId === 'view-buyer-messages') {
             targetView.classList.remove('hidden');
        }
        else {
            targetView.classList.remove('hidden');
        }

    }
}

// Set Role after Login
function setRole(role) {
    currentRole = role;
    updateNavVisibility();
    if (role === 'seller') {
        navigateTo('view-seller-dashboard');
    } else if (role === 'buyer') {
        navigateTo('view-buyer-dashboard');
    }
}

// Logout
function logout() {
    currentRole = 'visitor';
    updateNavVisibility();
    navigateTo('view-landing');
}

// Update Navigation Bar based on Role
function updateNavVisibility() {
    // Hide all navs and logos
    navVisitor.classList.add('hidden');
    navSeller.classList.add('hidden');
    navBuyer.classList.add('hidden');

    logoVisitor.classList.add('hidden');
    logoSeller.classList.add('hidden');
    logoBuyer.classList.add('hidden');

    // Show appropriate nav and logo
    if (currentRole === 'visitor') {
        navVisitor.classList.remove('hidden');
        navVisitor.classList.add('md:flex');
        logoVisitor.classList.remove('hidden');
    } else if (currentRole === 'seller') {
        navSeller.classList.remove('hidden');
        navSeller.classList.add('md:flex');
        logoSeller.classList.remove('hidden');
    } else if (currentRole === 'buyer') {
        navBuyer.classList.remove('hidden');
        navBuyer.classList.add('md:flex');
        logoBuyer.classList.remove('hidden');
    }
}

// Run init on load
document.addEventListener('DOMContentLoaded', init);
