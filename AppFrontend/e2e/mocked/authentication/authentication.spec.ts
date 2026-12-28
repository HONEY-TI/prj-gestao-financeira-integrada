import { expect, test } from '@playwright/test';

test('redireciona o usuário autenticado para o dashboard', async ({ page }) => {
  const email = `usuario-${Date.now()}@example.com`;
  const accessToken = `e2e-access-${Date.now()}`;
  const refreshToken = `e2e-refresh-${Date.now()}`;

  await page.route('**/api/acesso/SignIn', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        authenticated: true,
        accessToken,
        refreshToken,
        created: '2026-12-03T00:00:00Z',
        expiration: '2026-12-04T00:00:00Z',
      }),
    }),
  );

  await page.route('**/api/usuario/GetProfileImage', (route) =>
    route.fulfill({ status: 200, contentType: 'application/octet-stream', body: '' }),
  );

  await page.route('**/api/dashboard/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ labels: [], datasets: [] }),
    }),
  );

  await page.route(/\/api\/usuario\/theme$/i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }),
  );
  await page.route(/\/api\/graficos\//i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ labels: [], datasets: [] }) }),
  );
  await page.route(/\/api\/saldo\//i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ saldo: 0 }) }),
  );

  await page.goto('/');
  await page.locator('#email').fill(email);
  await page.locator('#senha').fill(`senha-${Date.now()}`);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page).not.toHaveURL(/\/configuracoes$/);
});

test('renova o access token expirado usando o refresh token ao abrir a aplicação', async ({ page }) => {
  const expiredPayload = btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) - 1 }))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  let refreshRequests = 0;

  await page.addInitScript(({ accessToken, refreshToken }) => {
    localStorage.setItem('@access-token', accessToken);
    document.cookie = `_gi_refresh_token=${encodeURIComponent(refreshToken)}; path=/`;
  }, {
    accessToken: `header.${expiredPayload}.signature`,
    refreshToken: 'refresh-token-valid',
  });

  await page.route(/\/api\/acesso\/refreshtoken$/i, (route) => {
    refreshRequests += 1;
    expect(route.request().method()).toBe('POST');
    expect(route.request().postDataJSON()).toEqual({ refreshToken: 'refresh-token-valid' });
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        authenticated: true,
        accessToken: 'renewed-access-token',
        refreshToken: 'rotated-refresh-token',
        created: '2026-12-03T00:00:00Z',
        expiration: '2026-12-04T00:00:00Z',
      }),
    });
  });

  await page.route('**/api/**', (route) => {
    if (route.request().url().toLowerCase().endsWith('/acesso/refreshtoken')) {
      refreshRequests += 1;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          authenticated: true,
          accessToken: 'renewed-access-token',
          refreshToken: 'rotated-refresh-token',
          created: '2026-12-03T00:00:00Z',
          expiration: '2026-12-04T00:00:00Z',
        }),
      });
    }

    return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  });

  await page.goto('/');

  await expect(page).toHaveURL(/\/dashboard$/);
  expect(refreshRequests).toBe(1);
});

test('atualiza os saldos ao abrir o dashboard e ao trocar o ano', async ({ page }) => {
  const accessToken = `e2e-access-${Date.now()}`;
  const annualRequests: string[] = [];
  const monthlyRequests: string[] = [];

  await page.route(/\/acesso\/SignIn$/i, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        authenticated: true,
        accessToken,
        refreshToken: `e2e-refresh-${Date.now()}`,
        created: '2026-12-03T00:00:00Z',
        expiration: '2026-12-04T00:00:00Z',
      }),
    }),
  );
  await page.route('**/*', async (route) => {
    const pathname = new URL(route.request().url()).pathname.toLowerCase();
    if (pathname.endsWith('/acesso/signin')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          authenticated: true,
          accessToken,
          refreshToken: `e2e-refresh-${Date.now()}`,
          created: '2026-12-03T00:00:00Z',
          expiration: '2026-12-04T00:00:00Z',
        }),
      });
    } else if (pathname.includes('/graficos/bar/')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ labels: [], datasets: [] }),
      });
    } else if (pathname.includes('/saldo/byano/')) {
      annualRequests.push(pathname);
      const saldo = pathname.includes('/2025-') ? 567.89 : 123.45;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ saldo }),
      });
    } else if (pathname.includes('/saldo/bymesano/')) {
      monthlyRequests.push(pathname);
      const saldo = pathname.includes('/2025-02-') ? 22.02 : pathname.includes('/2025-') ? 89.01 : 45.67;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ saldo }),
      });
    } else if (pathname.includes('/usuario/getprofileimage')) {
      await route.fulfill({ status: 200, contentType: 'application/octet-stream', body: '' });
    } else if (pathname.startsWith('/api/')) {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
    } else {
      await route.fallback();
    }
  });

  await page.goto('/');
  await page.locator('#email').fill(`usuario-${Date.now()}@example.com`);
  await page.locator('#senha').fill(`senha-${Date.now()}`);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  expect(annualRequests).toHaveLength(1);
  expect(monthlyRequests).toHaveLength(1);
  await expect(page.locator('#saldoAnual .textSaldo')).toContainText('123,45');
  await expect(page.locator('#ddbSaldoMensal .textSaldo')).toContainText('45,67');

  const yearInput = page.locator('#filterDataAno');
  await yearInput.fill('2025');
  await yearInput.press('Tab');

  await expect(page.locator('#saldoAnual .textSaldo')).toContainText('567,89');
  await expect(page.locator('#ddbSaldoMensal .textSaldo')).toContainText('89,01');
  expect(annualRequests.some((url) => url.includes('/2025-01-01'))).toBe(true);
  expect(monthlyRequests.some((url) => url.includes('/2025-'))).toBe(true);

  await page.locator('#ddbSaldoMensal').click();
  await expect(page.locator('#saldoMensalOptions')).toBeVisible();
  await page.getByRole('button', { name: 'Fevereiro' }).click();
  await expect(page.locator('#ddbSaldoMensal')).toContainText('fevereiro');
  await expect(page.locator('#ddbSaldoMensal .textSaldo')).toContainText('22,02');
  expect(monthlyRequests).toContain('/api/saldo/bymesano/2025-02-01');
  await expect(page.locator('#saldoMensalOptions')).toBeHidden();
});

test('permite clicar no menu e navegar após o login', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  await page.route('**/*', async (route) => {
    const pathname = new URL(route.request().url()).pathname.toLowerCase();
    if (pathname.endsWith('/acesso/signin')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          authenticated: true,
          accessToken: `e2e-access-${Date.now()}`,
          refreshToken: `e2e-refresh-${Date.now()}`,
          created: '2026-12-03T00:00:00Z',
          expiration: '2026-12-04T00:00:00Z',
        }),
      });
    } else if (pathname.includes('/graficos/bar/')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ labels: [], datasets: [] }),
      });
    } else if (pathname.includes('/saldo/byano/') || pathname.includes('/saldo/bymesano/')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ saldo: 100 }),
      });
    } else if (pathname.includes('/usuario/getprofileimage')) {
      await route.fulfill({ status: 200, contentType: 'application/octet-stream', body: '' });
    } else if (pathname.startsWith('/api/')) {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
    } else {
      await route.fallback();
    }
  });

  await page.goto('/');
  await page.locator('#email').fill(`usuario-${Date.now()}@example.com`);
  await page.locator('#senha').fill(`senha-${Date.now()}`);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.locator('.modal-backdrop')).toHaveCount(0);
  await expect(page.locator('.offcanvas-backdrop')).toHaveCount(0);
  await page.locator('button.navbar-toggler').click();
  await expect(page.locator('#offcanvasDarkNavbar')).toHaveClass(/show|menu-open/);

  for (const item of [
    { name: /Categorias/, url: /\/categoria$/ },
    { name: /Despesas/, url: /\/despesa$/ },
    { name: /Receitas/, url: /\/receita$/ },
    { name: /Lançamentos/, url: /\/lancamento$/ },
  ]) {
    await page.getByRole('button', { name: item.name }).click();
    await expect(page).toHaveURL(item.url);
    await page.locator('button.navbar-toggler').click();
    await expect(page.locator('#offcanvasDarkNavbar')).toHaveClass(/show|menu-open/);
  }

  await expect(page.locator('#offcanvasDarkNavbar')).toHaveClass(/show|menu-open/);
});
