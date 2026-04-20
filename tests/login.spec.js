import { test, expect } from '@playwright/test';

test('valid login', async ({ page }) => {
    await page.goto('https://www.facebook.com');
    await expect(page).toHaveTitle(/Facebook/);
});