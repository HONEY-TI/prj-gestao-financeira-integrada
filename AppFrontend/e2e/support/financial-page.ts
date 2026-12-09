import { expect, Page } from '@playwright/test';

export async function prepareFinancialPage(page: Page): Promise<void> {
  await page.addInitScript(() => sessionStorage.setItem('@access-token', 'e2e-guid-token'));
  await page.route('**/api/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '[]' }),
  );
  await page.route(/\/api\/usuario\/GetProfileImage$/i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/octet-stream', body: '' }),
  );
  await page.route(/\/api\/saldo\//i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ saldo: 0 }) }),
  );
  await page.route(/\/api\/graficos\//i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ labels: [], datasets: [] }) }),
  );
}

export async function expectGuidAction(
  page: Page,
  path: string,
  id: string,
  collection: unknown[],
  byIdResponse: unknown,
  pagePath: string,
  deleteResponse: unknown = true,
): Promise<void> {
  const resource = path.charAt(0).toUpperCase() + path.slice(1);
  await page.route(`**/api/${resource}**`, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(collection) }),
  );
  await page.route(new RegExp(`/api/${resource}/GetById/${id}/?$`, 'i'), (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(byIdResponse) }),
  );
  await page.route(new RegExp(`/api/${resource}/${id}/?$`, 'i'), (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(deleteResponse) }),
  );

  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes(`/api/${path}/`)) requests.push(request.url());
  });
  await page.goto('/');
  await expect(page).toHaveURL(/\/dashboard$/);
  const menuName = pagePath === '/categoria' ? /Categorias/ : pagePath === '/despesa' ? /Despesas/ : pagePath === '/receita' ? /Receitas/ : /Lançamentos/;
  await page.getByRole('button', { name: menuName }).click();
  await expect(page).toHaveURL(new RegExp(`${pagePath}$`));
  await expect(page.locator('#dataTableComponent tbody tr')).toHaveCount(1);
  await page.locator('#dataTableComponent tbody tr button[aria-label="Editar registro"]').click();
  await expect.poll(() => requests).toContain(`${page.url().split('/').slice(0, 3).join('/')}/api/${path}/GetById/${id}`);
  expect(requests.some((request) => request.endsWith('/NaN'))).toBe(false);

  await page.getByRole('button', { name: 'Close' }).click();
  await page.locator('#dataTableComponent tbody tr button[aria-label="Excluir registro"]').click();
  await page.getByRole('button', { name: 'Confirmar' }).click();
  await expect.poll(() => requests).toContain(`${page.url().split('/').slice(0, 3).join('/')}/api/${path}/${id}`);
  expect(requests.some((request) => request.endsWith('/NaN'))).toBe(false);
}
