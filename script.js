// SPA Navigation Logic

// Define all available pages/sections
const pages = [
    'landing-page',
    'login-page',
    'role-selection-page',
    // Seller pages
    'seller-dashboard-page',
    'seller-create-listing-page',
    'seller-my-listings-page',
    'seller-orders-page',
    'seller-track-pickup-page',
    'seller-messages-page',
    'seller-profile-page',
    // Buyer pages
    'buyer-dashboard-page',
    'buyer-browse-listings-page',
    'buyer-checkout-page',
    'buyer-showcase-page',
    'buyer-messages-page',
    'buyer-profile-page'
];

// Define all available navbars
const navbars = [
    'visitor-navbar',
    'seller-navbar',
    'buyer-navbar'
];

// Function to hide all pages and navbars
function hideAll() {
    pages.forEach(pageId => {
        const el = document.getElementById(pageId);
        if (el) el.classList.add('hidden');
    });
    navbars.forEach(navId => {
        const el = document.getElementById(navId);
        if (el) el.classList.add('hidden');
    });
}

// Function to show a specific page and its corresponding navbar
function showPage(pageId, navId) {
    hideAll();

    // Show the target page
    const pageEl = document.getElementById(pageId);
    if (pageEl) {
        pageEl.classList.remove('hidden');
        pageEl.classList.add('fade-in');
    }

    // Show the target navbar
    const navEl = document.getElementById(navId);
    if (navEl) {
        navEl.classList.remove('hidden');
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Event Listeners for Mock Interactions

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the app by showing the landing page and visitor navbar
    showPage('landing-page', 'visitor-navbar');

    // Navigation from Visitor Navbar
    document.querySelectorAll('.nav-login').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('login-page', 'visitor-navbar');
        });
    });

    document.querySelectorAll('.nav-home').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('landing-page', 'visitor-navbar');
        });
    });

    // Mock Login -> Role Selection
    const loginBtn = document.getElementById('mock-login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('role-selection-page', 'visitor-navbar'); // Usually no specific nav for role selection, or visitor nav
        });
    }

    // Mock Role Selection
    const selectSellerBtn = document.getElementById('select-seller-btn');
    if (selectSellerBtn) {
        selectSellerBtn.addEventListener('click', () => {
            showPage('seller-dashboard-page', 'seller-navbar');
        });
    }

    const selectBuyerBtn = document.getElementById('select-buyer-btn');
    if (selectBuyerBtn) {
        selectBuyerBtn.addEventListener('click', () => {
            showPage('buyer-dashboard-page', 'buyer-navbar');
        });
    }

    // Navigation for Seller
    document.querySelectorAll('.nav-seller-dashboard').forEach(btn => btn.addEventListener('click', () => showPage('seller-dashboard-page', 'seller-navbar')));
    document.querySelectorAll('.nav-seller-create-listing').forEach(btn => btn.addEventListener('click', () => showPage('seller-create-listing-page', 'seller-navbar')));
    document.querySelectorAll('.nav-seller-my-listings').forEach(btn => btn.addEventListener('click', () => showPage('seller-my-listings-page', 'seller-navbar')));
    document.querySelectorAll('.nav-seller-orders').forEach(btn => btn.addEventListener('click', () => showPage('seller-orders-page', 'seller-navbar')));
    document.querySelectorAll('.nav-seller-messages').forEach(btn => btn.addEventListener('click', () => showPage('seller-messages-page', 'seller-navbar')));
    document.querySelectorAll('.nav-seller-profile').forEach(btn => btn.addEventListener('click', () => showPage('seller-profile-page', 'seller-navbar')));

    // Action from Seller Dashboard
    document.querySelectorAll('.action-track-buyer').forEach(btn => btn.addEventListener('click', () => showPage('seller-track-pickup-page', 'seller-navbar')));


    // Navigation for Buyer
    document.querySelectorAll('.nav-buyer-dashboard').forEach(btn => btn.addEventListener('click', () => showPage('buyer-dashboard-page', 'buyer-navbar')));
    document.querySelectorAll('.nav-buyer-browse').forEach(btn => btn.addEventListener('click', () => showPage('buyer-browse-listings-page', 'buyer-navbar')));
    document.querySelectorAll('.nav-buyer-showcase').forEach(btn => btn.addEventListener('click', () => showPage('buyer-showcase-page', 'buyer-navbar')));
    document.querySelectorAll('.nav-buyer-orders').forEach(btn => btn.addEventListener('click', () => showPage('buyer-orders-page', 'buyer-navbar')));
    document.querySelectorAll('.nav-buyer-messages').forEach(btn => btn.addEventListener('click', () => showPage('buyer-messages-page', 'buyer-navbar')));
    document.querySelectorAll('.nav-buyer-profile').forEach(btn => btn.addEventListener('click', () => showPage('buyer-profile-page', 'buyer-navbar')));

    // Action from Buyer Browse Listings
    document.querySelectorAll('.action-buy-now').forEach(btn => btn.addEventListener('click', () => showPage('buyer-checkout-page', 'buyer-navbar')));

    // Logout actions
    document.querySelectorAll('.nav-logout').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('landing-page', 'visitor-navbar');
        });
    });
});
