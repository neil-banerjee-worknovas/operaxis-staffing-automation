import { test, expect } from '@playwright/test';

test.describe('Admin Authentication', () => {
  test('accessing /admin redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('admin login page loads correctly', async ({ page }) => {
    await page.goto('/admin/login');
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('admin login form validates required fields', async ({ page }) => {
    await page.goto('/admin/login');
    
    // Try to submit empty form
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();
    
    // Should show validation errors
    await expect(page.locator('text=required')).toBeVisible();
  });

  test('admin routes are protected', async ({ page }) => {
    const protectedRoutes = [
      '/admin',
      '/admin/analytics', 
      '/admin/contacts',
      '/admin/jobs',
      '/admin/ai-optimizer'
    ];

    for (const route of protectedRoutes) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/admin\/login/);
    }
  });
});