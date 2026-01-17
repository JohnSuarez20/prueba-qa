import { test, expect } from '@playwright/test';

test('Registro exitoso completando el formulario', async ({ page }) => {

  test.setTimeout(60000);

  await page.goto('https://demoqa.com/automation-practice-form');

  // Nombre y Apellido
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');

  // Email
  await page.fill('#userEmail', 'juan.perez@test.com');

  // Género
  await page.click('label[for="gender-radio-1"]');

  // Mobile (10 dígitos)
  await page.fill('#userNumber', '3001234567');

  // Date of Birth (input directo)
  await page.click('#dateOfBirthInput');
  await page.fill('#dateOfBirthInput', '16 Jan 2026');
  await page.keyboard.press('Enter');

  // Hobbies
  await page.click('label[for="hobbies-checkbox-1"]');
  await page.click('label[for="hobbies-checkbox-2"]');

  //Imagen, eviandola directamente al input type='file'
  await page.setInputFiles('#uploadPicture', 'assets/image.jpg');
  await expect(page.locator('#uploadPicture')).toHaveValue(/image.jpg/);

  // Dirección
  await page.fill('#currentAddress', 'Calle 12 #45-67');

  // State
  await page.click('#state');
  await page.getByText('NCR',  { exact: true }).click();

  // City (depende del state)
  await page.click('#city');
  await page.getByText('Delhi',  { exact: true }).click();

  // Enviar formulario
  await page.click('#submit');

  // Validar que el modal aparece
  await expect(page.locator('.modal-content')).toBeVisible();

});
