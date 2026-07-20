// Main Navigation Logic for UpTurn SPA

/**
 * Navigates to a specific top-level view.
 * Available views: 'landing', 'login', 'role-selection', 'seller', 'buyer'
 * @param {string} viewName
 */
function navigate(viewName) {
    // 1. Hide all views
    const views = document.querySelectorAll('.view');
    views.forEach(view => {
        view.classList.add('hidden');
        view.style.display = 'none';
    });

    // 2. Show target view
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.remove('hidden');
        // Restore flex layout
        targetView.style.display = 'flex';

        // Scroll to top when changing major views
        window.scrollTo(0, 0);
    } else {
        console.error(`View 'view-${viewName}' not found.`);
    }
}

// Initial setup: ensure only landing page is visible on load
document.addEventListener('DOMContentLoaded', () => {
    const views = document.querySelectorAll('.view');
    views.forEach(view => {
        if (!view.classList.contains('active-view')) {
            view.classList.add('hidden');
            view.style.display = 'none';
        } else {
            view.style.display = 'flex';
        }
    });
});
