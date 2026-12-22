import { expect, test } from '@playwright/test';

const profileImage = 'mock-profile-image-bytes';

const user = {
  id: 1,
  email: 'usuario@example.com',
  nome: 'Nome Original',
  sobreNome: 'Sobrenome Original',
  telefone: '11999999999',
};

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('@access-token', 'playwright-layout-token');
  });

  await page.route(/\/api\/usuario\/GetProfileImage$/i, (route) =>
    route.fulfill({ status: 200, contentType: 'image/png', body: profileImage }),
  );

  await page.route(/\/api\/usuario\/Theme$/i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({}) }),
  );

  await page.route(/\/api\/usuario$/i, async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(user) });
      return;
    }

    if (route.request().method() === 'PUT') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: route.request().postData() ?? JSON.stringify(user) });
      return;
    }

    await route.fallback();
  });

  await page.route(/\/api\/saldo\//i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ saldo: 0 }) }),
  );

  await page.route(/\/api\/graficos\//i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ labels: [], datasets: [] }) }),
  );
});

test('navega pelos itens do layout e carrega a imagem do perfil', async ({ page }) => {
  await page.goto('/dashboard');

  const profileImageLocator = page.locator('app-layout img[alt="Perfil"]');
  await expect(profileImageLocator).toBeVisible();
  await expect(profileImageLocator).toHaveAttribute('src', /^(blob:|.*perfil_static\.png)$/);

  const menuItems = [
    { name: /Categorias/, path: '/categoria' },
    { name: /Despesas/, path: '/despesa' },
    { name: /Receitas/, path: '/receita' },
    { name: /Lançamentos/, path: '/lancamento' },
  ];

  for (const item of menuItems) {
    await page.getByRole('button', { name: item.name }).click();
    await expect(page).toHaveURL(new RegExp(`${item.path}$`));
  }

  await page.locator('#profileDropdown').click();
  await page.getByRole('menuitem', { name: /Perfil/ }).click();
  await expect(page).toHaveURL(/\/perfil$/);

  await page.locator('#profileDropdown').click();
  await page.getByRole('menuitem', { name: /Configurações/ }).click();
  await expect(page).toHaveURL(/\/configuracoes$/);
});

test('persiste os dados do perfil ao clicar em Salvar', async ({ page }) => {
  let savedUser: typeof user | undefined;
  await page.route(/\/api\/usuario$/i, async (route) => {
    if (route.request().method() === 'PUT') {
      savedUser = JSON.parse(route.request().postData() ?? '{}') as typeof user;
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(savedUser) });
      return;
    }
    await route.fallback();
  });

  await page.goto('/perfil');
  await page.locator('#nome').fill('Nome Persistido');
  await page.locator('#sobreNome').fill('Sobrenome Persistido');
  await page.locator('#telefone').fill('11988887777');

  await page.getByRole('button', { name: 'Salvar', exact: true }).click();

  await expect.poll(() => savedUser?.nome).toBe('Nome Persistido');
  expect(savedUser?.sobreNome).toBe('Sobrenome Persistido');
  expect(savedUser?.telefone).toContain('11988887777');
  await expect(page.getByText('Dados atualizados com Sucesso.')).toBeVisible();
});
