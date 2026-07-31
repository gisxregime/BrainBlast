function navigate(viewId) {
    // Hide all view sections
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    // Show the target section
    const targetSection = document.getElementById(viewId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }

    // Scroll to top
    window.scrollTo(0,0);
}

function loginAs(role) {
    // Hide all navs
    document.getElementById('nav-visitor').classList.add('hidden');
    document.getElementById('nav-seller').classList.add('hidden');
    document.getElementById('nav-buyer').classList.add('hidden');

    // Show appropriate nav and navigate to dashboard
    if (role === 'seller') {
        document.getElementById('nav-seller').classList.remove('hidden');
        navigate('seller-dashboard');
    } else if (role === 'buyer') {
        document.getElementById('nav-buyer').classList.remove('hidden');
        navigate('buyer-dashboard');
    }
}

function logout() {
    // Hide user navs
    document.getElementById('nav-seller').classList.add('hidden');
    document.getElementById('nav-buyer').classList.add('hidden');

    // Show visitor nav
    document.getElementById('nav-visitor').classList.remove('hidden');

    // Navigate home
    navigate('landing-page');
}

// Initial state
document.addEventListener('DOMContentLoaded', () => {
    // Ensure we start on the landing page
    navigate('landing-page');
});
