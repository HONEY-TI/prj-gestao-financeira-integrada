import { expect, test } from '@playwright/test';

test.describe('@integration interações gerais do frontend', () => {
  test.beforeEach(async ({ page }) => {
    test.skip(
      !process.env.E2E_EMAIL || !process.env.E2E_PASSWORD,
      'Defina E2E_EMAIL e E2E_PASSWORD para testes de integração.',
    );

    await page.goto('/');
    if (await page.locator('#email').isVisible()) {
      await page.locator('#email').fill(process.env.E2E_EMAIL!);
      await page.locator('#senha').fill(process.env.E2E_PASSWORD!);
      await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    }
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('navega pelo menu principal e retorna ao dashboard', async ({ page }) => {
    const menuItems = [
      { name: /Categorias/, url: /\/categoria$/ },
      { name: /Despesas/, url: /\/despesa$/ },
      { name: /Receitas/, url: /\/receita$/ },
      { name: /Lançamentos/, url: /\/lancamento$/ },
    ];

    for (const item of menuItems) {
      await page.getByRole('button', { name: item.name }).click();
      await expect(page).toHaveURL(item.url);
      await expect(page.locator('app-data-table')).toBeVisible();
    }

    await page.getByRole('button', { name: /Home/ }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('abre perfil e configurações pelo menu do usuário', async ({ page }) => {
    await page.locator('#profileDropdown').click();
    await page.getByRole('menuitem', { name: /Perfil/ }).click();
    await expect(page).toHaveURL(/\/perfil$/);

    await page.locator('#profileDropdown').click();
    await page.getByRole('menuitem', { name: /Configurações/ }).click();
    await expect(page).toHaveURL(/\/configuracoes$/);
  });

  test('abre formulários de criação sem gerar requisição com NaN', async ({ page }) => {
    const invalidRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('/NaN')) invalidRequests.push(request.url());
    });

    for (const item of [
      { name: /Categorias/, url: /\/categoria$/ },
      { name: /Despesas/, url: /\/despesa$/ },
      { name: /Receitas/, url: /\/receita$/ },
    ]) {
      await page.getByRole('button', { name: item.name }).click();
      await expect(page).toHaveURL(item.url);
      await page.getByRole('button', { name: /Novo/ }).click();
      await expect(page.getByRole('button', { name: 'Salvar', exact: true })).toBeVisible();
      await page.getByRole('button', { name: 'Close' }).click();
    }

    expect(invalidRequests).toEqual([]);
  });
});
