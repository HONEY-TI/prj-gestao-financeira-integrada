import { expect, Page, test } from '@playwright/test';

export async function validateRealFinancialPage(
  page: Page,
  route: '/categoria' | '/despesa' | '/receita' | '/lancamento',
  menu: RegExp,
): Promise<void> {
  const email = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;
  test.skip(!email || !password, 'Defina E2E_EMAIL e E2E_PASSWORD para testes de integração.');

  const invalidRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().endsWith('/NaN') || request.url().includes('/NaN?')) {
      invalidRequests.push(request.url());
    }
  });

  await page.goto('/');
  if (await page.locator('#email').isVisible()) {
    await page.locator('#email').fill(email!);
    await page.locator('#senha').fill(password!);
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  }

  await expect(page).toHaveURL(/\/dashboard$/);
  await page.getByRole('button', { name: menu }).click();
  await expect(page).toHaveURL(new RegExp(`${route}$`));
  await expect(page.locator('app-data-table')).toBeVisible();

  const rows = page.locator('#dataTableComponent tbody tr');
  if (await rows.count() > 0) {
    const getById = page.waitForRequest((request) =>
      /\/api\/[^/]+\/GetById\/.+/.test(request.url()) && !request.url().endsWith('/NaN'),
    );
    await rows.first().getByRole('button', { name: 'Editar registro' }).click();
    await getById;
    await expect(page.getByRole('button', { name: 'Close' })).toBeVisible();
    await page.getByRole('button', { name: 'Close' }).click();

    await rows.first().getByRole('button', { name: 'Excluir registro' }).click();
    await expect(page.getByRole('button', { name: 'Confirmar' })).toBeVisible();
    await page.getByRole('button', { name: 'Fehcar' }).click();
  }

  expect(invalidRequests).toEqual([]);
}
