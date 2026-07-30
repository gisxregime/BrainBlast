document.addEventListener('DOMContentLoaded', () => {
    // Select all navigation buttons and links
    const navButtons = document.querySelectorAll('.nav-btn, .nav-link');
    const viewSections = document.querySelectorAll('.view-section');
    const navSections = document.querySelectorAll('.nav-section');

    // Function to hide all views
    function hideAllViews() {
        viewSections.forEach(section => {
            section.classList.add('hidden');
        });
    }

    // Function to hide all navbars
    function hideAllNavs() {
        navSections.forEach(nav => {
            nav.classList.add('hidden');
        });
    }

    // Add click event listeners for navigation
    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Prevent default link behavior if it's an 'a' tag
            if (button.tagName === 'A') {
                e.preventDefault();
            }

            const targetViewId = button.getAttribute('data-target');
            const targetNavId = button.getAttribute('data-nav');

            if (targetViewId) {
                const targetView = document.getElementById(targetViewId);
                if (targetView) {
                    hideAllViews();
                    targetView.classList.remove('hidden');
                    window.scrollTo(0, 0); // scroll to top on navigation
                }
            }

            if (targetNavId) {
                const targetNav = document.getElementById(targetNavId);
                if (targetNav) {
                    hideAllNavs();
                    targetNav.classList.remove('hidden');
                }
            }
        });
    });

    // Initialize to landing page and visitor nav
    hideAllViews();
    hideAllNavs();

    const initialView = document.getElementById('view-landing');
    if (initialView) initialView.classList.remove('hidden');

    const initialNav = document.getElementById('nav-visitor');
    if (initialNav) initialNav.classList.remove('hidden');
});
