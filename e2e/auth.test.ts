import { test, expect } from '@playwright/test';
test.describe('Authentication flow', () => {
	test('should allow a visitor to sign up', async ({ page }) => {
		const uniqueEmail = `example${Date.now()}@mail.com`;
		// should visit /auth/signup page
		await page.goto('/auth/signup');
		await page.fill('input[name="username"]', 'Test User');
		await page.fill('input[name="email"]', uniqueEmail);
		await page.fill('input[name="password"]', 'Something123@');
		await page.fill('input[name="confirmPassword"]', 'Something123@');

		await page.click('button[type="submit"]');

		await expect(page).toHaveURL('/');

		await expect(page.locator('text=Sign Out')).toBeVisible();
	});
	test('should allow an existing user to login', async ({ page }) => {
		await page.goto('/auth/login');
		await page.fill('input[name="email"]', 'example1769429206359@mail.com');
		await page.fill('input[name="password"]', 'Something123@');
		await page.click('button[type="submit"]');

		await expect(page).toHaveURL('/');
	});
});
