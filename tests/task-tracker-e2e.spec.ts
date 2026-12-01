// Modulul 10 – Primul tău test E2E scris manual (fără Codegen!)
import { test, expect } from '@playwright/test';

test.describe('Task Tracker - Teste E2E Manuale (Modulul 10)', () => {

  test.beforeEach(async ({ page }) => {
    // Înregistrăm handler-ul pentru pop-up-ul Chaos Mode ÎNAINTE de navigare,
    // ca Playwright să-l închidă automat de câte ori apare, fără wait hardcodat.
    await page.addLocatorHandler(
      page.getByTestId('close-promo-btn'),
      async (locator) => {
        await locator.click();
      }
    );

    await page.goto('/');
  });

  test('completează formularul, salvează un task cu prioritate high și verifică lista', async ({ page }) => {
    const taskNameInput = page.getByTestId('input-task-name');
    const submitBtn = page.getByTestId('submit-task-btn');

    // Butonul pornește dezactivat
    await expect(submitBtn).toBeDisabled();

    // Completăm numele task-ului și alegem prioritatea
    await taskNameInput.fill('Task manual Modulul 10');
    await page.getByTestId('select-task-priority').selectOption('high');

    // Butonul devine activ după completarea input-ului
    await expect(submitBtn).toBeEnabled();

    await submitBtn.click();

    // Lista conține noul task, iar input-ul s-a golit
    await expect(page.getByTestId('task-list')).toContainText('Task manual Modulul 10');
    await expect(taskNameInput).toHaveValue('');
  });

  test('bifează și debifează checkbox-ul primului task din listă', async ({ page }) => {
    const checkbox = page.getByTestId('checkbox-task-1');

    await checkbox.check();
    await expect(checkbox).toBeChecked();

    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  });

  test('șterge primul task din listă și confirmă dispariția lui', async ({ page }) => {
    const taskItems = page.getByTestId('task-list').locator('.task-item');

    await page.getByTestId('delete-btn-1').click();

    await expect(page.getByTestId('delete-btn-1')).not.toBeAttached();
    await expect(taskItems).toHaveCount(4);
  });

});