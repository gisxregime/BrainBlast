const { test, expect } = require('@playwright/test');

test.use({ viewport: { width: 1280, height: 720 } }); // Ensure desktop view for navbar

test.describe('UpTurn Scrap Marketplace SPA Navigation', () => {
  const fileUrl = `file://${process.cwd()}/index.html`;

  test('Initial state should be visitor and show landing page', async ({ page }) => {
    await page.goto(fileUrl);

    // Check if landing page is visible
    const landingView = page.locator('#view-landing');
    await expect(landingView).not.toHaveClass(/hidden/);
    await expect(landingView).toBeVisible();

    // Check if login view is hidden
    const loginView = page.locator('#view-login');
    await expect(loginView).toHaveClass(/hidden/);
    await expect(loginView).not.toBeVisible();

    // Check navbar for visitor
    const navMenu = page.locator('#nav-menu');
    await expect(navMenu).toContainText('Home');
    await expect(navMenu).toContainText('Login');
    await expect(navMenu).not.toContainText('Dashboard');
  });

  test('Navigation to login view works', async ({ page }) => {
    await page.goto(fileUrl);

    // Ensure navbar is visible on desktop, wait for it
    await page.waitForSelector('#nav-menu', { state: 'attached' });

    // Evaluate click via JS since standard click might fail if tailwind 'hidden' class on sm screens misbehaves during testing
    await page.evaluate(() => {
        const links = document.querySelectorAll('#nav-menu a');
        for (const link of links) {
            if (link.textContent.trim() === 'Login') {
                link.click();
                break;
            }
        }
    });

    // Check if login view is visible
    const loginView = page.locator('#view-login');
    await expect(loginView).not.toHaveClass(/hidden/);
    await expect(loginView).toBeVisible();

    // Check if landing page is hidden
    const landingView = page.locator('#view-landing');
    await expect(landingView).toHaveClass(/hidden/);
  });

  test('Login process navigates to role selection', async ({ page }) => {
    await page.goto(fileUrl);

    // Go to login view directly via JS
    await page.evaluate(() => navigateTo('view-login'));

    // Fill form and submit
    await page.fill('#view-login input[type="email"]', 'test@example.com');
    await page.fill('#view-login input[type="password"]', 'password123');
    await page.locator('#view-login button[type="submit"]').click();

    // Check if role selection view is visible
    const roleView = page.locator('#view-role');
    await expect(roleView).not.toHaveClass(/hidden/);
    await expect(roleView).toBeVisible();
  });

  test('Selecting Seller role shows seller dashboard and updates navbar', async ({ page }) => {
    await page.goto(fileUrl);

    // Go to role view
    await page.evaluate(() => navigateTo('view-role'));

    // Click Seller role
    await page.locator('#view-role').getByRole('heading', { name: 'Seller' }).click();

    // Check if seller dashboard is visible
    const sellerDashboard = page.locator('#view-seller-dashboard');
    await expect(sellerDashboard).not.toHaveClass(/hidden/);
    await expect(sellerDashboard).toBeVisible();

    // Check navbar for seller
    const navMenu = page.locator('#nav-menu');
    await expect(navMenu).toContainText('Dashboard');
    await expect(navMenu).toContainText('Create Listing');
    await expect(navMenu).toContainText('Logout');
  });

  test('Selecting Buyer role shows buyer dashboard and updates navbar', async ({ page }) => {
    await page.goto(fileUrl);

    // Go to role view
    await page.evaluate(() => navigateTo('view-role'));

    // Click Buyer role
    await page.locator('#view-role').getByRole('heading', { name: 'Buyer' }).click();

    // Check if buyer dashboard is visible
    const buyerDashboard = page.locator('#view-buyer-dashboard');
    await expect(buyerDashboard).not.toHaveClass(/hidden/);
    await expect(buyerDashboard).toBeVisible();

    // Check navbar for buyer
    const navMenu = page.locator('#nav-menu');
    await expect(navMenu).toContainText('Dashboard');
    await expect(navMenu).toContainText('Browse');
    await expect(navMenu).toContainText('Buyer Showcase');
    await expect(navMenu).toContainText('Logout');
  });

  test('Logout resets to visitor state', async ({ page }) => {
    await page.goto(fileUrl);

    // Login as buyer
    await page.evaluate(() => setRole('buyer'));
    await page.evaluate(() => navigateTo('view-buyer-dashboard'));

    // Verify buyer state
    let navMenu = page.locator('#nav-menu');
    await expect(navMenu).toContainText('Logout');

    // Evaluate click via JS
    await page.evaluate(() => {
        const links = document.querySelectorAll('#nav-menu a');
        for (const link of links) {
            if (link.textContent.trim() === 'Logout') {
                link.click();
                break;
            }
        }
    });

    // Check if landing page is visible
    const landingView = page.locator('#view-landing');
    await expect(landingView).not.toHaveClass(/hidden/);

    // Check navbar for visitor state
    navMenu = page.locator('#nav-menu');
    await expect(navMenu).toContainText('Home');
    await expect(navMenu).toContainText('Login');
    await expect(navMenu).not.toContainText('Logout');
  });
});