import { test, expect, type Page } from '@playwright/test';

const checkoutUrl = 'https://minimoda-navy.vercel.app/checkout';

async function completarCheckout(page: Page, cvv: string) {
  await page.goto(checkoutUrl);
  // Esperar una respuesta funcional del checkout, no solo el HTML inicial.
  // Repetir únicamente esta acción de preparación si precedió a la hidratación.
  const idioma = page.getByRole('combobox', { name: 'Idioma', exact: true });
  await expect(async () => {
    await idioma.selectOption({ label: 'EN' });
    await expect(page.getByRole('heading', {
      name: '1. Details and shipping', exact: true,
    })).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 10_000 });
  await idioma.selectOption({ label: 'ES' });
  await expect(page.getByRole('heading', {
    name: '1. Datos y envío', exact: true,
  })).toBeVisible();

  await page.getByLabel('Dirección', { exact: true }).fill('Calle Ficticia 123');
  await page.getByLabel('Email', { exact: true }).fill('pago@example.test');
  await page.getByLabel('País de envío', { exact: true }).selectOption({ label: 'Argentina' });
  // Tarjeta aprobada publicada en «Tarjetas de prueba (bypass)» de la demo.
  await page.getByLabel('Número de tarjeta', { exact: true }).fill('4242424242424242');
  await page.getByLabel('Vencimiento (MM/AA)', { exact: true }).fill('12/30');
  await page.getByLabel('CVV', { exact: true }).fill(cvv);
  await page.getByLabel('Nombre', { exact: true }).fill('Persona Prueba');

  // Verificar las precondiciones antes de enviar, también en el caso negativo.
  await expect(page.getByLabel('Nombre', { exact: true })).toHaveValue('Persona Prueba');
  await expect(page.getByLabel('Dirección', { exact: true })).toHaveValue('Calle Ficticia 123');
  await expect(page.getByLabel('Email', { exact: true })).toHaveValue('pago@example.test');
  await expect(page.getByLabel('País de envío', { exact: true })).toHaveValue('AR');
  await expect(page.getByLabel('Número de tarjeta', { exact: true })).toHaveValue('4242424242424242');
  await expect(page.getByLabel('Vencimiento (MM/AA)', { exact: true })).toHaveValue('12/30');
  await expect(page.getByLabel('CVV', { exact: true })).toHaveValue(cvv);
}

test('PAGO-01: confirma la compra y muestra una orden MM- dinámica', async ({ page }) => {
  // Valida que la compra muestre una confirmación visible con una orden MM- seguida de dígitos.
  await completarCheckout(page, '123');
  await page.getByRole('button', { name: 'Confirmar compra', exact: true }).click();

  const confirmacion = page.getByRole('status');
  await expect(confirmacion).toBeVisible();
  await expect(confirmacion).toContainText('Compra confirmada');
  await expect(confirmacion).toContainText(/Orden\s+MM-\d+\b/);
});

test('PAGO-02: rechaza el CVV de dos dígitos y permanece en checkout', async ({ page }) => {
  await completarCheckout(page, '12');
  await page.getByRole('button', { name: 'Confirmar compra', exact: true }).click();

  const errorCvv = page.getByRole('alert').filter({ hasText: 'El CVV debe tener 3 o 4 dígitos.' });
  await expect(errorCvv).toBeVisible();
  await expect(errorCvv).toHaveText('El CVV debe tener 3 o 4 dígitos.');
  await expect(page.getByLabel('CVV', { exact: true })).toHaveAttribute('aria-invalid', 'true');
  await expect(page).toHaveURL(checkoutUrl);
  await expect(page.getByRole('heading', { name: 'Checkout', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Confirmar compra', exact: true })).toBeVisible();
  await expect(page.getByRole('status')).toHaveCount(0);
});
// Estos casos cubren la confirmación de compra y la validación del CVV.
