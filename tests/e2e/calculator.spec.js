import { test, expect } from '@playwright/test';

test.describe('Калькулятор — E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/calculator.html');
  });

  test('отображает начальное значение 0', async ({ page }) => {
    await expect(page.locator('#display')).toHaveText('0');
  });

  test('ввод чисел через кнопки', async ({ page }) => {
    await page.getByRole('button', { name: '1' }).click();
    await page.getByRole('button', { name: '2' }).click();
    await page.getByRole('button', { name: '3' }).click();
    await expect(page.locator('#display')).toHaveText('123');
  });

  test('сложение: 2 + 3 = 5', async ({ page }) => {
    await page.getByRole('button', { name: '2' }).click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '3' }).click();
    await page.getByRole('button', { name: '=' }).click();
    await expect(page.locator('#display')).toHaveText('5');
  });

  test('вычитание: 9 - 4 = 5', async ({ page }) => {
    await page.getByRole('button', { name: '9' }).click();
    await page.getByRole('button', { name: '-' }).click();
    await page.getByRole('button', { name: '4' }).click();
    await page.getByRole('button', { name: '=' }).click();
    await expect(page.locator('#display')).toHaveText('5');
  });

  test('умножение: 6 × 7 = 42', async ({ page }) => {
    await page.getByRole('button', { name: '6' }).click();
    await page.getByRole('button', { name: '×' }).click();
    await page.getByRole('button', { name: '7' }).click();
    await page.getByRole('button', { name: '=' }).click();
    await expect(page.locator('#display')).toHaveText('42');
  });

  test('деление: 8 / 2 = 4', async ({ page }) => {
    await page.getByRole('button', { name: '8' }).click();
    await page.getByRole('button', { name: '/' }).click();
    await page.getByRole('button', { name: '2' }).click();
    await page.getByRole('button', { name: '=' }).click();
    await expect(page.locator('#display')).toHaveText('4');
  });

  test('деление на ноль показывает Ошибка', async ({ page }) => {
    await page.getByRole('button', { name: '5' }).click();
    await page.getByRole('button', { name: '/' }).click();
    await page.getByRole('button', { name: '0', exact: true }).click();
    await page.getByRole('button', { name: '=' }).click();
    await expect(page.locator('#display')).toHaveText('Ошибка');
  });

  test('кнопка C очищает дисплей', async ({ page }) => {
    await page.getByRole('button', { name: '7' }).click();
    await page.getByRole('button', { name: '8' }).click();
    await page.getByRole('button', { name: 'C' }).click();
    await expect(page.locator('#display')).toHaveText('0');
  });

  test('отображение промежуточного выражения', async ({ page }) => {
    await page.getByRole('button', { name: '1' }).click();
    await page.getByRole('button', { name: '5' }).click();
    await page.getByRole('button', { name: '+' }).click();
    await expect(page.locator('#display')).toHaveText('15+');
  });
});
