import { test, expect } from '@playwright/test';

test.describe('Legal Pages', () => {
  const legalPages = [
    { path: '/legal/privacy', title: 'Privacy' },
    { path: '/legal/eeo', title: 'EEO' },
    { path: '/legal/accessibility', title: 'Accessibility' },
    { path: '/legal/terms', title: 'Terms' }
  ];

  for (const page_info of legalPages) {
    test(`${page_info.title} page loads without 404`, async ({ page }) => {
      await page.goto(page_info.path);
      await expect(page.locator('text=404')).not.toBeVisible();
      await expect(page.locator('h1')).toBeVisible();
      await page.waitForLoadState('networkidle');
    });
  }

  test('legal pages are accessible from /legal route', async ({ page }) => {
    await page.goto('/legal/privacy');
    await expect(page).toHaveURL(/\/legal\/privacy/);
    
    await page.goto('/legal/eeo');
    await expect(page).toHaveURL(/\/legal\/eeo/);
    
    await page.goto('/legal/accessibility');  
    await expect(page).toHaveURL(/\/legal\/accessibility/);
    
    await page.goto('/legal/terms');
    await expect(page).toHaveURL(/\/legal\/terms/);
  });
});