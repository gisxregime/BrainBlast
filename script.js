// Define all the views in the application
const views = [
    'landing-view',
    'login-view',
    'role-selection-view',
    // Seller views
    'seller-dashboard-view',
    'seller-create-listing-view',
    'seller-my-listings-view',
    'seller-messages-view',
    'seller-orders-view',
    'seller-profile-view',
    // Buyer views
    'buyer-dashboard-view',
    'buyer-browse-view',
    'buyer-showcase-view',
    'buyer-orders-view',
    'buyer-messages-view',
    'buyer-profile-view',
    'buyer-checkout-view'
];

// Define all navbars
const navbars = [
    'visitor-nav',
    'seller-nav',
    'buyer-nav'
];

// Helper to hide all views and navbars
function hideAll() {
    views.forEach(viewId => {
        const el = document.getElementById(viewId);
        if (el) el.classList.add('hidden');
    });
    navbars.forEach(navId => {
        const el = document.getElementById(navId);
        if (el) el.classList.add('hidden');
    });
}

// Function to navigate to a specific view with a specific navbar
function navigateTo(viewId, navId) {
    hideAll();
    const viewEl = document.getElementById(viewId);
    if (viewEl) viewEl.classList.remove('hidden');

    if (navId) {
        const navEl = document.getElementById(navId);
        if (navEl) navEl.classList.remove('hidden');
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// DOM Elements & Event Listeners setup
document.addEventListener('DOMContentLoaded', () => {
    // Initial state: Landing page with Visitor Nav
    navigateTo('landing-view', 'visitor-nav');

    // Setup global click listeners for navigation (using a declarative approach)
    document.body.addEventListener('click', (e) => {
        // Find closest element with data-nav-target
        const navLink = e.target.closest('[data-nav-target]');
        if (navLink) {
            e.preventDefault();
            const targetView = navLink.getAttribute('data-nav-target');
            const targetNav = navLink.getAttribute('data-nav-type'); // visitor-nav, seller-nav, buyer-nav

            if (targetView && targetNav) {
                navigateTo(targetView, targetNav);
            }
        }
    });
});
