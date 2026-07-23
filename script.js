// UpTurn SPA Navigation Logic

document.addEventListener('DOMContentLoaded', () => {
    // Navigation State
    let currentRole = 'visitor'; // 'visitor', 'seller', 'buyer'

    // DOM Elements
    const navVisitor = document.getElementById('nav-visitor');
    const navSeller = document.getElementById('nav-seller');
    const navBuyer = document.getElementById('nav-buyer');
    const navLogo = document.getElementById('nav-logo');

    const views = document.querySelectorAll('.view-section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Auth Forms & Buttons
    const formLogin = document.getElementById('form-login');
    const btnRoleSeller = document.getElementById('btn-role-seller');
    const btnRoleBuyer = document.getElementById('btn-role-buyer');
    const btnLogoutSeller = document.getElementById('btn-logout-seller');
    const btnLogoutBuyer = document.getElementById('btn-logout-buyer');

    // Hide all views
    function hideAllViews() {
        views.forEach(view => {
            view.classList.add('hidden');
        });
    }

    // Show specific view
    function showView(viewId) {
        hideAllViews();
        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.remove('hidden');
        }
    }

    // Update Navigation Bar based on role
    function updateNavbar() {
        navVisitor.classList.add('hidden');
        navSeller.classList.add('hidden');
        navBuyer.classList.add('hidden');

        if (currentRole === 'seller') {
            navSeller.classList.remove('hidden');
        } else if (currentRole === 'buyer') {
            navBuyer.classList.remove('hidden');
        } else {
            navVisitor.classList.remove('hidden');
        }
    }

    // Handle Navigation Link Clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetViewId = link.getAttribute('data-target');
            if (targetViewId) {
                showView(targetViewId);
            }
        });
    });

    // Logo click goes to home based on role
    navLogo.addEventListener('click', () => {
        if (currentRole === 'seller') {
            showView('view-seller-dashboard');
        } else if (currentRole === 'buyer') {
            showView('view-buyer-dashboard');
        } else {
            showView('view-landing');
        }
    });

    // Auth Logic
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate login success, go to role selection
            showView('view-role-selection');
        });
    }

    if (btnRoleSeller) {
        btnRoleSeller.addEventListener('click', () => {
            currentRole = 'seller';
            updateNavbar();
            showView('view-seller-dashboard');
        });
    }

    if (btnRoleBuyer) {
        btnRoleBuyer.addEventListener('click', () => {
            currentRole = 'buyer';
            updateNavbar();
            showView('view-buyer-dashboard');
        });
    }

    function logout() {
        currentRole = 'visitor';
        updateNavbar();
        showView('view-landing');
    }

    if (btnLogoutSeller) btnLogoutSeller.addEventListener('click', logout);
    if (btnLogoutBuyer) btnLogoutBuyer.addEventListener('click', logout);

    // Initialize default state
    updateNavbar();
});
