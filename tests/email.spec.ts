import { test, expect } from '@playwright/test';

let url = 'https://demoqa.com/automation-practice-form'

test('No permite enviar email sin @', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');

  // Email inválido (sin @)
  await page.fill('#userEmail', 'juan.test.com');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});

test('No permite enviar email sin dominio', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');

  // Email inválido (sin dominio)
  await page.fill('#userEmail', 'juan@');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});

test('No permite enviar email con dominio numérico', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');

  // Email inválido (dominio numérico)
  await page.fill('#userEmail', 'juan@email.123');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});

test('No permite enviar email con dominio de un solo caracter', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');

  // Email inválido (dominio de un solo caracter)
  await page.fill('#userEmail', 'juan@email.a');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});

test('No permite enviar email con dominio de más de 5 caracteres', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');

  // Email inválido (dominio de 6 caracteres)
  await page.fill('#userEmail', 'juan@email.abcdef');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});

