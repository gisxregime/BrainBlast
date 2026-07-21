// UpTurn SPA Navigation Logic

let currentRole = 'visitor'; // 'visitor', 'seller', 'buyer'

function setRole(role) {
    currentRole = role;
    updateNavbarVisibility();
}

function updateNavbarVisibility() {
    const visitorNav = document.getElementById('visitor-navbar');
    const sellerNav = document.getElementById('seller-navbar');
    const buyerNav = document.getElementById('buyer-navbar');

    visitorNav.classList.add('hidden');
    sellerNav.classList.add('hidden');
    buyerNav.classList.add('hidden');

    if (currentRole === 'visitor') {
        visitorNav.classList.remove('hidden');
    } else if (currentRole === 'seller') {
        sellerNav.classList.remove('hidden');
    } else if (currentRole === 'buyer') {
        buyerNav.classList.remove('hidden');
    }
}

function hideAllViews() {
    const views = document.querySelectorAll('.view-section');
    views.forEach(view => {
        view.classList.add('hidden');
    });
}

function navigate(viewId) {
    hideAllViews();
    const view = document.getElementById(viewId);
    if (view) {
        view.classList.remove('hidden');
    } else {
        console.error(`View with id ${viewId} not found.`);
    }
}

function logout() {
    currentRole = 'visitor';
    updateNavbarVisibility();
    navigate('landing-view');
}

// Initialize default state
document.addEventListener('DOMContentLoaded', () => {
    updateNavbarVisibility();
    navigate('landing-view');
});
