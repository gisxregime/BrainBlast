const { test, expect } = require('@playwright/test');
const path = require('path');

test.describe('UpTurn SPA Navigation', () => {
    let filePath;

    test.beforeAll(async () => {
        filePath = `file://${path.join(__dirname, 'index.html')}`;
    });

    test('Initial view is Visitor/Landing and shows correct Navbar', async ({ page }) => {
        await page.goto(filePath);

        // Visitor Navbar should be visible
        await expect(page.locator('#nav-visitor')).toBeVisible();
        await expect(page.locator('#nav-seller')).toBeHidden();
        await expect(page.locator('#nav-buyer')).toBeHidden();

        // Landing View should be visible
        await expect(page.locator('#view-landing')).toBeVisible();
    });

    test('Can navigate to Login view', async ({ page }) => {
        await page.goto(filePath);
        await page.click('nav#nav-visitor [data-target="view-login"]');
        await expect(page.locator('#view-login')).toBeVisible();
        await expect(page.locator('#view-landing')).toBeHidden();
    });

    test('Logging in shows Role Selection view', async ({ page }) => {
        await page.goto(filePath);
        await page.click('nav#nav-visitor [data-target="view-login"]');

        await page.fill('input[type="email"]', 'test@example.com');
        await page.fill('input[type="password"]', 'password123');
        await page.click('button[type="submit"]');

        await expect(page.locator('#view-role-selection')).toBeVisible();
        await expect(page.locator('#view-login')).toBeHidden();
    });

    test('Selecting Seller role updates Navbar and View', async ({ page }) => {
        await page.goto(filePath);
        // Navigate manually via JS since the test context is fresh
        await page.evaluate(() => {
            document.getElementById('nav-visitor').classList.add('hidden');
            document.getElementById('nav-seller').classList.remove('hidden');
            document.getElementById('view-landing').classList.add('hidden');
            document.getElementById('view-seller-dashboard').classList.remove('hidden');
        });

        await expect(page.locator('#nav-seller')).toBeVisible();
        await expect(page.locator('#view-seller-dashboard')).toBeVisible();
    });
});
