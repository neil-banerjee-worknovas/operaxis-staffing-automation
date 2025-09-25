import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('home page loads and has correct title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/WorkNovas Technologies/);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('all navbar links are clickable and navigate correctly', async ({ page }) => {
    await page.goto('/');
    
    // Test main navigation links
    const navLinks = [
      { text: 'For Employers', path: '/employers' },
      { text: 'For Candidates', path: '/candidates' },
      { text: 'Services', path: '/services' },
      { text: 'Jobs', path: '/jobs' },
      { text: 'About', path: '/about' },
      { text: 'Contact', path: '/contact' }
    ];

    for (const link of navLinks) {
      await page.goto('/');
      await page.click(`text=${link.text}`);
      await expect(page).toHaveURL(new RegExp(link.path));
      await page.waitForLoadState('networkidle');
    }
  });

  test('footer links navigate correctly', async ({ page }) => {
    await page.goto('/');
    
    // Test legal footer links
    const legalLinks = [
      { selector: '[data-testid="footer-legal-privacy-policy"]', path: '/legal/privacy' },
      { selector: '[data-testid="footer-legal-eeo-statement"]', path: '/legal/eeo' },
      { selector: '[data-testid="footer-legal-accessibility"]', path: '/legal/accessibility' },
      { selector: '[data-testid="footer-legal-terms-of-service"]', path: '/legal/terms' }
    ];

    for (const link of legalLinks) {
      await page.goto('/');
      const linkElement = page.locator(link.selector);
      if (await linkElement.isVisible()) {
        await linkElement.click();
        await expect(page).toHaveURL(new RegExp(link.path));
      }
    }
  });

  test('404 page shows for unknown routes', async ({ page }) => {
    await page.goto('/nonexistent-page');
    await expect(page.locator('text=404')).toBeVisible();
    await expect(page.locator('text=Back to Home')).toBeVisible();
  });
});