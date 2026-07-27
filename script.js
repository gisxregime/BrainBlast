/**
 * UpTurn Scrap Marketplace - SPA Logic
 */

// Application State
let currentRole = 'visitor'; // 'visitor', 'seller', 'buyer'

// DOM Elements
const navMenu = document.getElementById('nav-menu');

// Configuration for navigation based on roles
const navConfig = {
    visitor: [
        { label: 'Home', view: 'view-landing' },
        { label: 'Login', view: 'view-login' }
    ],
    seller: [
        { label: 'Dashboard', view: 'view-seller-dashboard' },
        { label: 'Create Listing', view: 'view-seller-create-listing' },
        { label: 'My Listings', view: 'view-seller-listings' },
        { label: 'Orders', view: 'view-seller-orders' },
        { label: 'Messages', view: 'view-messages' },
        { label: 'Profile', view: 'view-profile' },
        { label: 'Logout', action: 'logout' }
    ],
    buyer: [
        { label: 'Dashboard', view: 'view-buyer-dashboard' },
        { label: 'Browse', view: 'view-buyer-browse' },
        { label: 'Buyer Showcase', view: 'view-buyer-showcase' },
        { label: 'Orders', view: 'view-buyer-orders' },
        { label: 'Messages', view: 'view-messages' },
        { label: 'Profile', view: 'view-profile' },
        { label: 'Logout', action: 'logout' }
    ]
};

/**
 * Initialize the application
 */
function init() {
    renderNav();
    navigateTo('view-landing');
}

/**
 * Render the navigation bar based on the current role
 */
function renderNav() {
    if (!navMenu) return;

    navMenu.innerHTML = ''; // Clear existing

    const items = navConfig[currentRole];

    items.forEach(item => {
        const a = document.createElement('a');
        a.href = '#';
        a.className = 'text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition';
        a.textContent = item.label;

        if (item.action === 'logout') {
            a.onclick = (e) => {
                e.preventDefault();
                logout();
            };
            a.className += ' text-red-600 hover:text-red-800'; // Special styling for logout
        } else {
            a.onclick = (e) => {
                e.preventDefault();
                navigateTo(item.view);
            };
        }

        navMenu.appendChild(a);
    });
}

/**
 * Core SPA Navigation function
 * Hides all views and shows the target view
 * @param {string} viewId - The ID of the DOM element to show
 */
function navigateTo(viewId) {
    // 1. Hide all views
    const views = document.querySelectorAll('.view');
    views.forEach(view => {
        view.classList.add('hidden');
    });

    // 2. Show target view
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.remove('hidden');
        window.scrollTo(0, 0); // Reset scroll position
    } else {
        console.error(`View with ID ${viewId} not found.`);
        // Fallback
        document.getElementById('view-landing').classList.remove('hidden');
    }
}

/**
 * Set the current user role and update UI
 * @param {string} role - 'visitor', 'seller', or 'buyer'
 */
function setRole(role) {
    if (navConfig[role]) {
        currentRole = role;
        renderNav();
    }
}

/**
 * Handle logout action
 */
function logout() {
    currentRole = 'visitor';
    renderNav();
    navigateTo('view-landing');
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
