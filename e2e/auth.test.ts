import { test, expect } from '@playwright/test';
test.describe('Authentication flow', () => {
	const uniqueEmail = `example${Date.now()}@mail.com`;
	test('should allow a visitor to sign up', async ({ page }) => {
		// should visit /auth/signup page
		await page.goto('/auth/signup');
		await page.fill('input[name="username"]', 'Test User');
		await page.fill('input[name="email"]', uniqueEmail);
		await page.fill('input[name="password"]', 'Something123@');
		await page.fill('input[name="confirmPassword"]', 'Something123@');

		await page.click('button[type="submit"]');

		// await expect(page).toHaveURL('/auth/login');
		await expect(page).toHaveURL(/\/auth\/login/);

		// await page.fill('input[name="email"]', uniqueEmail);
		// await page.fill('input[name="password"]', 'Something123@');
		// await page.click('button[type="submit"]');

		// await expect(page).toHaveURL('/');

		//Ensure the user is acutally logged in
		// await expect(page.locator('text=Sign Out')).toBeVisible();
	});
});
