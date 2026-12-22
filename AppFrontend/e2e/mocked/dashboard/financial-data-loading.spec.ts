import { expect, test } from '@playwright/test';

const categories = [
  { id: 1, descricao: 'Moradia', idTipoCategoria: 1 },
  { id: 2, descricao: 'Salário', idTipoCategoria: 2 },
];

const expenses = [
  {
    id: 10,
    data: '2026-12-01',
    dataVencimento: '2026-12-10',
    descricao: 'Aluguel',
    valor: 1200,
    categoria: categories[0],
  },
];

const revenues = [
  {
    id: 20,
    data: '2026-12-05',
    descricao: 'Salário mensal',
    valor: 5000,
    categoria: categories[1],
  },
];

const entries = [
  {
    idDespesa: 10,
    idReceita: null,
    data: '01/12/2026',
    tipoCategoria: 'Despesa',
    categoria: 'Moradia',
    descricao: 'Aluguel',
    valor: 1200,
  },
  {
    idDespesa: null,
    idReceita: 20,
    data: '05/12/2026',
    tipoCategoria: 'Receita',
    categoria: 'Salário',
    descricao: 'Salário mensal',
    valor: 5000,
  },
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('@access-token', 'playwright-test-token');
  });

  await page.route('**/api/usuario/GetProfileImage', (route) =>
    route.fulfill({ status: 200, contentType: 'application/octet-stream', body: '' }),
  );

  await page.route('**/api/usuario/Theme', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({}) }),
  );

  await page.route('**/api/saldo/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ saldo: 0 }) }),
  );

  await page.route('**/api/categoria**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(categories) }),
  );

  await page.route('**/api/despesa**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(expenses) }),
  );

  await page.route('**/api/receita**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(revenues) }),
  );

  await page.route('**/api/lancamento/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(entries) }),
  );
});

test('carrega categorias, despesas, receitas e lançamentos', async ({ page }) => {
  await page.goto('/lancamento');
  await expect(page.locator('app-layout')).toHaveCount(1);

  const pages = [
    { label: /Categorias/, path: '/categoria', text: 'Moradia', count: 2 },
    { label: /Despesas/, path: '/despesa', text: 'Aluguel', count: 1 },
    { label: /Receitas/, path: '/receita', text: 'Salário mensal', count: 1 },
    { label: /Lançamentos/, path: '/lancamento', text: 'Salário mensal', count: 2 },
  ];

  for (const item of pages) {
    await page.getByRole('button', { name: item.label }).click();
    await expect(page).toHaveURL(new RegExp(`${item.path}$`));
    await expect(page.locator('app-barra-ferramenta')).toHaveCount(1);
    await expect(page.locator('app-data-table')).toHaveCount(1);
    const rows = page.locator('#dataTableComponent tbody tr');
    await expect(rows).toHaveCount(item.count);
    await expect(rows.filter({ hasText: item.text })).toHaveCount(1);
  }
});

test('menu navega para as telas financeiras', async ({ page }) => {
  await page.goto('/lancamento');

  await page.getByRole('button', { name: /Categorias/ }).click();
  await expect(page).toHaveURL(/\/categoria$/);
  await expect(page.locator('#dataTableComponent tbody tr').filter({ hasText: 'Moradia' })).toHaveCount(1);

  await page.getByRole('button', { name: /Despesas/ }).click();
  await expect(page).toHaveURL(/\/despesa$/);
  await expect(page.locator('#dataTableComponent tbody tr').filter({ hasText: 'Aluguel' })).toHaveCount(1);

  await page.getByRole('button', { name: /Receitas/ }).click();
  await expect(page).toHaveURL(/\/receita$/);
  await expect(page.locator('#dataTableComponent tbody tr').filter({ hasText: 'Salário mensal' })).toHaveCount(1);

  await page.getByRole('button', { name: /Lançamentos/ }).click();
  await expect(page).toHaveURL(/\/lancamento$/);
  await expect(page.locator('#dataTableComponent tbody tr')).toHaveCount(2);
});

test('data table pesquisa e pagina os registros', async ({ page }) => {
  const manyCategories = Array.from({ length: 7 }, (_, index) => ({
    id: index + 1,
    descricao: `Categoria ${index + 1}`,
    idTipoCategoria: index % 2 === 0 ? 1 : 2,
  }));

  await page.unroute('**/api/categoria**');
  await page.route('**/api/categoria**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(manyCategories) }),
  );

  await page.goto('/lancamento');
  await page.getByRole('button', { name: /Categorias/ }).click();
  await expect(page).toHaveURL(/\/categoria$/);
  const rows = page.locator('#dataTableComponent tbody tr');
  await expect(rows).toHaveCount(5);
  await expect(page.getByText('Mostrando 1 a 5 de 7 registros')).toBeVisible();

  await page.getByRole('button', { name: 'Próxima página' }).click();
  await expect(rows).toHaveCount(2);
  await expect(page.getByText('Mostrando 6 a 7 de 7 registros')).toBeVisible();

  await page.getByRole('button', { name: 'Página anterior' }).click();
  await page.getByRole('combobox', { name: 'Registros por página' }).selectOption('-1');
  await expect(rows).toHaveCount(7);

  await page.getByRole('searchbox', { name: 'Pesquisar' }).fill('Categoria 7');
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText('Categoria 7');
});
