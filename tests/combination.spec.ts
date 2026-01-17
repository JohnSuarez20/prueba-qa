import { test, expect } from '@playwright/test';

let url = 'https://demoqa.com/automation-practice-form'

test('Combinacion: Male, Sports, NCR', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.fill('#userNumber', '3001234567');

  // Género

  await page.getByText('Male', { exact: true }).click();

  // Hobbies
  await page.getByText('Sports', { exact: true }).click();

  // State
  await page.click('#state');
  await page.getByText('NCR',  { exact: true }).click();

  await page.click('#city');
  await page.getByText('Delhi', { exact: true }).click();

  // Enviar formulario
  await page.click('#submit');

  // Validar que el modal aparece
  await expect(page.locator('.modal-content')).toBeVisible();

});

test('Combinacion: Female, Reading, Music, Haryana', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.fill('#userNumber', '3001234567');

  // Género

  await page.getByText('Female', { exact: true }).click();

  // Hobbies
  await page.getByText('Reading', { exact: true }).click();
  await page.getByText('Music', { exact: true }).click();

  // State
  await page.click('#state');
  await page.getByText('Haryana',  { exact: true }).click();

  await page.click('#city');
  await page.getByText('Panipat', { exact: true }).click();

  // Enviar formulario
  await page.click('#submit');

  // Validar que el modal aparece
  await expect(page.locator('.modal-content')).toBeVisible();

});

test('Combinacion: Other, Music, Rajasthan', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(url);

  // Obligatorios
  await page.fill('#firstName', 'Juan');
  await page.fill('#lastName', 'Perez');
  await page.fill('#userNumber', '3001234567');

  // Género

  await page.getByText('Other', { exact: true }).click();

  // Hobbies
  await page.getByText('Music', { exact: true }).click();

  // State
  await page.click('#state');
  await page.getByText('Rajasthan',  { exact: true }).click();

  await page.click('#city');
  await page.getByText('Jaipur', { exact: true }).click();

  // Enviar formulario
  await page.click('#submit');

  // Validar que el modal aparece
  await expect(page.locator('.modal-content')).toBeVisible();

});