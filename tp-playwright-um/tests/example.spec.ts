import { test, expect } from '@playwright/test';

test('Buscar UML y Patrones en biblioteca UM', async ({ page }) => {
  await page.goto('https://biblioteca.um.edu.ar/');
  await page.locator('#translControl1').fill('UML y Patrones');
  await page.locator('#translControl1').press('Enter');

  // Comprueba que aparece en los resultados y hace clic para abrir la ficha
  const primerResultado = page.getByText('UML y patrones').first();
  await expect(primerResultado).toBeVisible();
  await primerResultado.click();

  // Comprueba que adentro de la ficha figura el autor
  await expect(page.getByText(/Larman/i).first()).toBeVisible();
});
