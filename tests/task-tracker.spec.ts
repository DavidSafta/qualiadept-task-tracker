import { test, expect } from '@playwright/test';

test('adaugă un task nou prin formular după închiderea pop-up-ului promo', async ({ page }) => {
  // 8. Navigare relativă (baseURL vine din playwright.config.ts)
  await page.goto('/');

  // Chaos Mode: pop-up-ul apare cu întârziere aleatorie (2-6s, vezi Sesiunea 6).
  // click() așteaptă automat ca elementul să devină vizibil - fără wait hardcodat.
  await page.getByTestId('close-promo-btn').click();

  // 9. Completează input-ul și salvează task-ul
  await page.getByTestId('input-task-name').fill('Primul meu test');
  await page.getByTestId('submit-task-btn').click();

  // 10. Asertiune web-first: Playwright reîncearcă automat până apare textul
  await expect(page.getByTestId('task-list')).toContainText('Primul meu test');
});