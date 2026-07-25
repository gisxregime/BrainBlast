document.addEventListener('DOMContentLoaded', () => {
    // Navbars
    const navVisitor = document.getElementById('nav-visitor');
    const navSeller = document.getElementById('nav-seller');
    const navBuyer = document.getElementById('nav-buyer');

    // All possible sections
    const sections = {
        home: document.getElementById('section-home'),
        login: document.getElementById('section-login'),
        roleSelect: document.getElementById('section-role-select'),
        sellerDashboard: document.getElementById('section-seller-dashboard'),
        sellerCreate: document.getElementById('section-seller-create'),
        sellerListings: document.getElementById('section-seller-listings'),
        sellerOrders: document.getElementById('section-seller-orders'),
        sellerTrack: document.getElementById('section-seller-track'),
        buyerDashboard: document.getElementById('section-buyer-dashboard'),
        buyerBrowse: document.getElementById('section-buyer-browse'),
        buyerCheckout: document.getElementById('section-buyer-checkout'),
        buyerShowcase: document.getElementById('section-buyer-showcase'),
        buyerOrders: document.getElementById('section-buyer-orders'),
        messages: document.getElementById('section-messages'),
        profile: document.getElementById('section-profile')
    };

    // Helper to hide all sections
    function hideAllSections() {
        for (let key in sections) {
            if (sections[key]) {
                sections[key].classList.add('hidden');
            }
        }
    }

    // Helper to show a specific section
    function showSection(sectionKey) {
        hideAllSections();
        if (sections[sectionKey]) {
            sections[sectionKey].classList.remove('hidden');
        }
    }

    // Helper to switch active navbar
    function setNavbar(role) {
        navVisitor.classList.add('hidden');
        navSeller.classList.add('hidden');
        navBuyer.classList.add('hidden');

        if (role === 'visitor') navVisitor.classList.remove('hidden');
        else if (role === 'seller') navSeller.classList.remove('hidden');
        else if (role === 'buyer') navBuyer.classList.remove('hidden');
    }

    // --- Event Listeners for Visitor Nav ---
    document.getElementById('nav-home').addEventListener('click', () => showSection('home'));
    document.getElementById('nav-login').addEventListener('click', () => showSection('login'));
    document.getElementById('nav-categories').addEventListener('click', () => showSection('home')); // Anchor or scroll
    document.getElementById('nav-featured-buyers').addEventListener('click', () => showSection('home')); // Anchor or scroll
    document.getElementById('nav-about').addEventListener('click', () => showSection('home')); // Anchor or scroll

    // --- Login Form Submit ---
    document.getElementById('form-login').addEventListener('submit', (e) => {
        e.preventDefault();
        showSection('roleSelect');
    });

    // --- Role Selection ---
    document.getElementById('btn-role-seller').addEventListener('click', () => {
        setNavbar('seller');
        showSection('sellerDashboard');
    });

    document.getElementById('btn-role-buyer').addEventListener('click', () => {
        setNavbar('buyer');
        showSection('buyerDashboard');
    });

    // --- Event Listeners for Seller Nav & Quick Actions ---
    document.getElementById('nav-seller-dashboard').addEventListener('click', () => showSection('sellerDashboard'));
    document.getElementById('nav-seller-create').addEventListener('click', () => showSection('sellerCreate'));
    document.getElementById('nav-seller-listings').addEventListener('click', () => showSection('sellerListings'));
    document.getElementById('nav-seller-messages').addEventListener('click', () => showSection('messages'));
    document.getElementById('nav-seller-orders').addEventListener('click', () => showSection('sellerOrders'));
    document.getElementById('nav-seller-profile').addEventListener('click', () => showSection('profile'));
    document.getElementById('nav-seller-logout').addEventListener('click', () => {
        setNavbar('visitor');
        showSection('home');
    });

    // Quick Actions
    document.getElementById('quick-create-listing').addEventListener('click', () => showSection('sellerCreate'));
    document.getElementById('quick-view-listings').addEventListener('click', () => showSection('sellerListings'));
    document.getElementById('quick-track-buyer').addEventListener('click', () => showSection('sellerTrack'));
    document.getElementById('quick-messages').addEventListener('click', () => showSection('messages'));

    // --- Event Listeners for Buyer Nav ---
    document.getElementById('nav-buyer-dashboard').addEventListener('click', () => showSection('buyerDashboard'));
    document.getElementById('nav-buyer-browse').addEventListener('click', () => showSection('buyerBrowse'));
    document.getElementById('nav-buyer-showcase').addEventListener('click', () => showSection('buyerShowcase'));
    document.getElementById('nav-buyer-orders').addEventListener('click', () => showSection('buyerOrders'));
    document.getElementById('nav-buyer-messages').addEventListener('click', () => showSection('messages'));
    document.getElementById('nav-buyer-profile').addEventListener('click', () => showSection('profile'));
    document.getElementById('nav-buyer-logout').addEventListener('click', () => {
        setNavbar('visitor');
        showSection('home');
    });

    // Button interactions
    document.getElementById('btn-buy-now').addEventListener('click', () => showSection('buyerCheckout'));

    // Initialize default state
    setNavbar('visitor');
    showSection('home');
});