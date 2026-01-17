import { test, expect } from '@playwright/test';

let url = 'https://demoqa.com/automation-practice-form'

test('Permite enviar fechas de nacimiento anteriores a 1900', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');

  // Date extrema, menor al limite de las cajas de selección
  await page.fill('#dateOfBirthInput', '31 Dec 1899');
  await page.keyboard.press('Enter');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).toBeVisible();

});

test('Permite enviar fechas de nacimiento superiores a 2026 (futuras)', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');

  // fecha futura
  await page.fill('#dateOfBirthInput', '31 Dec 2100');
  await page.keyboard.press('Enter');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).toBeVisible();

});
