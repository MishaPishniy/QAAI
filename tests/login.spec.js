const { test, expect } = require('@playwright/test');

test('FR-001 | TC-FR-001-01 | Успішна авторизація валідним користувачем', async ({ page }) => {
  // Входимо з даними валідного користувача з docs/test-data.md.
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Перевіряємо адресу каталогу, видимість і текст його заголовка.
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  const title = page.locator('[data-test="title"]');
  await expect(title).toBeVisible();
  await expect(title).toHaveText('Products');
});
