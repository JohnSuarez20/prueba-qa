import { test, expect } from '@playwright/test';

let url = 'https://demoqa.com/automation-practice-form'

test('No permite mobile menor a 10 dígitos', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();

  // Mobile inválido (9 dígitos)
  await page.fill('#userNumber', '123456789');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});

test('Mobile envía 10 dígitos cuando se ingresan más', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();

  // Ingresar más de 10 dígitos
  await page.fill('#userNumber', '123456789012345');

  // Validar que el input solo tenga 10
  await expect(page.locator('#userNumber')).toHaveValue('1234567890');

  // Enviar formulario
  await page.click('#submit');

  // El formulario SÍ se envía
  await expect(page.locator('.modal-content')).toBeVisible();

});


test('No permite mobile con caracteres diferentes a números', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();

  // Mobile inválido (10 dígitos, mezcla entre letras y números)
  await page.fill('#userNumber', '1234567abc');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});

test('No permite una cadena vacía', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Campos obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.getByText('Male', { exact: true }).click();

  // Mobile inválido (cadena vacía)
  await page.fill('#userNumber', '');

  // Intentar enviar
  await page.click('#submit');

  // Validación: NO debe aparecer el modal
  await expect(page.locator('.modal-content')).not.toBeVisible();

});



