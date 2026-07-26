// UpTurn SPA Routing and State Management

let currentRole = 'visitor'; // Possible values: 'visitor', 'seller', 'buyer'

function navigateTo(sectionId) {
    // Hide all view sections
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    // Show the target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }

    // Scroll to top
    window.scrollTo(0, 0);

    // Update navigation bars based on the current role or if logging in
    updateNavigation(sectionId);
}

function updateNavigation(sectionId) {
    const navVisitor = document.getElementById('nav-visitor');
    const navSeller = document.getElementById('nav-seller');
    const navBuyer = document.getElementById('nav-buyer');

    // Hide all first
    navVisitor.classList.add('hidden');
    navSeller.classList.add('hidden');
    navBuyer.classList.add('hidden');

    // Also remove the md:flex class temporarily when hidden to ensure it doesn't conflict
    navVisitor.classList.remove('md:flex');
    navSeller.classList.remove('md:flex');
    navBuyer.classList.remove('md:flex');

    if (sectionId === 'landing-page' || sectionId === 'login-page' || sectionId === 'choose-role-page') {
        currentRole = 'visitor';
        navVisitor.classList.remove('hidden');
        navVisitor.classList.add('md:flex');
    } else if (currentRole === 'seller') {
        navSeller.classList.remove('hidden');
        navSeller.classList.add('md:flex');
    } else if (currentRole === 'buyer') {
        navBuyer.classList.remove('hidden');
        navBuyer.classList.add('md:flex');
    }
}

function scrollToSection(sectionId) {
    // Ensure we are on the landing page first
    navigateTo('landing-page');
    setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
}

function handleLogin(event) {
    event.preventDefault();
    // In a real app, authenticate here.
    // For mockup, proceed to role selection.
    navigateTo('choose-role-page');
}

function setRole(role) {
    currentRole = role;
    if (role === 'seller') {
        navigateTo('seller-dashboard');
    } else if (role === 'buyer') {
        navigateTo('buyer-dashboard');
    }
}

function logout() {
    currentRole = 'visitor';
    navigateTo('landing-page');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Ensure styles are applied correctly (e.g., hidden class priority)
    navigateTo('landing-page');
});
