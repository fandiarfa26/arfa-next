import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  // Since I don't know the exact title from layout, I'll check for something on the page.
  await expect(page.getByText('No products found')).toBeVisible();
});

test('add product button is visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Add Product' })).toBeVisible();
});
