import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test('contact page loads and form is visible', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('textarea[name="message"]')).toBeVisible();
  });

  test('form validation shows errors for required fields', async ({ page }) => {
    await page.goto('/contact');
    
    // Try to submit empty form
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();
    
    // Check for validation messages or error states
    await expect(page.locator('text=required')).toBeVisible();
  });

  test('form accepts valid input and shows proper feedback', async ({ page }) => {
    await page.goto('/contact');
    
    // Fill form with valid data
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('textarea[name="message"]', 'This is a test message');
    
    // Submit form
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();
    
    // Should show loading state or success message
    await expect(submitButton).toBeDisabled();
  });
});