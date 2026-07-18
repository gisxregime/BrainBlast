// Global State
let currentRole = null; // 'visitor', 'seller', 'buyer'

// Navigation Logic
function navigate(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(sec => {
        sec.classList.remove('block');
        sec.classList.add('hidden');
    });

    // Show the requested section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        targetSection.classList.add('block');
    }

    // Scroll to top
    window.scrollTo(0, 0);

    // Update Nav bar based on active section and role if necessary
    updateNav(sectionId);
}

// Role Setting
function setRole(role) {
    currentRole = role;
    if (role === 'seller') {
        navigate('seller-dashboard-section');
    } else if (role === 'buyer') {
        navigate('buyer-dashboard-section');
    }
}

// Update Navigation Bar Links based on state
function updateNav(sectionId) {
    const navItems = document.getElementById('nav-items');

    // If not logged in / landing page / login
    if (sectionId === 'landing-page' || sectionId === 'login-section' || sectionId === 'role-selection-section') {
        currentRole = null; // Reset role if they go back to these pages
        navItems.innerHTML = `
            <a href="#" onclick="navigate('landing-page')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Home</a>
            <a href="#" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Categories</a>
            <a href="#" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Featured Buyers</a>
            <a href="#" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">About</a>
            <button onclick="navigate('login-section')" class="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700">Login</button>
        `;
    }
    // Seller Navigation
    else if (currentRole === 'seller') {
        navItems.innerHTML = `
            <a href="#" onclick="navigate('seller-dashboard-section')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
            <a href="#" onclick="navigate('seller-create-listing')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Create Listing</a>
            <a href="#" onclick="navigate('seller-my-listings')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">My Listings</a>
            <a href="#" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Messages</a>
            <a href="#" onclick="navigate('seller-orders')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Orders</a>
            <a href="#" onclick="navigate('profile-section')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Profile</a>
            <button onclick="navigate('landing-page')" class="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50">Logout</button>
        `;
    }
    // Buyer Navigation
    else if (currentRole === 'buyer') {
        navItems.innerHTML = `
            <a href="#" onclick="navigate('buyer-dashboard-section')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
            <a href="#" onclick="navigate('buyer-browse-section')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Browse</a>
            <a href="#" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Buyer Showcase</a>
            <a href="#" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Orders</a>
            <a href="#" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Messages</a>
            <a href="#" onclick="navigate('profile-section')" class="nav-link text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Profile</a>
            <button onclick="navigate('landing-page')" class="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50">Logout</button>
        `;
    }
}

// Initialize application on load
document.addEventListener('DOMContentLoaded', () => {
    // Show landing page by default
    navigate('landing-page');
});
