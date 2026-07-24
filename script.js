document.addEventListener('DOMContentLoaded', () => {
    // Initial setup: Add event listeners to all nav-links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            if (targetId) {
                showSection(targetId);
            }
        });
    });

    // Make sure landing page is shown initially
    showSection('landing-page');
    updateNavbar('visitor');
});

function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
}

function updateNavbar(role) {
    // Hide all navbars
    document.getElementById('navbar-visitor').classList.add('hidden');
    document.getElementById('navbar-seller').classList.add('hidden');
    document.getElementById('navbar-buyer').classList.add('hidden');

    // Show appropriate navbar based on role
    if (role === 'visitor') {
        document.getElementById('navbar-visitor').classList.remove('hidden');
    } else if (role === 'seller') {
        document.getElementById('navbar-seller').classList.remove('hidden');
    } else if (role === 'buyer') {
        document.getElementById('navbar-buyer').classList.remove('hidden');
    }
}

function login() {
    // In a real app, this would authenticate the user
    // For this prototype, move to role selection
    showSection('role-selection-page');
}

function selectRole(role) {
    updateNavbar(role);
    if (role === 'seller') {
        showSection('seller-dashboard');
    } else if (role === 'buyer') {
        showSection('buyer-dashboard');
    }
}

function logout() {
    updateNavbar('visitor');
    showSection('landing-page');
}