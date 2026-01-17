import { test, expect } from '@playwright/test';

let url = 'https://demoqa.com/automation-practice-form'

test('El tests permite números en nombre y apellido', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto(url);

  // Mobile inválido (9 dígitos)
  await page.fill('#firstName', '10000');
  await page.fill('#lastName', '110000');

  // Campos obligatorios
  await page.getByText('Male', { exact: true }).click();
  await page.fill('#userNumber', '1234567890');
  
  // Intentar enviar
  await page.click('#submit');

  // Validación: Aparece el modal
  await expect(page.locator('.modal-content')).toBeVisible();

});

