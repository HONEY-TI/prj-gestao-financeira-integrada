import { expect, test } from '@playwright/test';

function getAccessTokenExpiration(token: string): number {
  const payload = token.split('.')[1];
  const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { exp: number };
  return claims.exp * 1000;
}

async function getStoredAccessToken(page: import('@playwright/test').Page): Promise<string> {
  return page.evaluate(() => localStorage.getItem('@access-token') ?? '');
}

async function getStoredRefreshToken(page: import('@playwright/test').Page): Promise<string> {
  return page.evaluate(() => {
    const cookie = document.cookie
      .split('; ')
      .find((entry) => entry.startsWith('_gi_refresh_token='));
    return cookie ? decodeURIComponent(cookie.substring(cookie.indexOf('=') + 1)) : '';
  });
}

async function waitForRefreshResponse(page: import('@playwright/test').Page) {
  return page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' &&
      response.url().toLowerCase().includes('/api/acesso/refreshtoken'),
    { timeout: 30_000 },
  );
}

test('persiste a rotação do refresh e renova após a expiração original', async ({ page }) => {
  const refreshLifetimeSeconds = Number(
    process.env.E2E_REFRESH_TOKEN_SECONDS ?? (process.env.E2E_EXTERNAL ? '120' : '90'),
  );
  const accessLifetimeSeconds = Number(
    process.env.E2E_ACCESS_TOKEN_SECONDS ?? '60',
  );
  expect(accessLifetimeSeconds).toBeGreaterThan(20);
  expect(refreshLifetimeSeconds).toBeGreaterThan(10);
  expect(refreshLifetimeSeconds).toBeGreaterThan(accessLifetimeSeconds);
  test.setTimeout((accessLifetimeSeconds + refreshLifetimeSeconds + 90) * 1000);

  const email = `refresh-e2e-${Date.now()}@example.com`;
  const password = 'TesteE2E123!';

  await page.goto('/register');
  await page.locator('#email').fill(email);
  await page.locator('#nome').fill('Teste');
  await page.locator('#sobreNome').fill('Integracao');
  await page.locator('#telefone').fill('1198765432');
  await page.locator('#senha').fill(password);
  await page.locator('#confirmaSenha').fill(password);

  const registrationResponse = page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' &&
      new URL(response.url()).pathname.toLowerCase() === '/api/acesso',
  );
  await page.getByRole('button', { name: 'Criar Conta' }).click();
  expect((await registrationResponse).status()).toBe(200);
  await expect(page).toHaveURL(/\/login$/);
  await page.getByRole('button', { name: 'Close' }).click();

  await page.locator('#email').fill(email);
  await page.locator('#senha').fill(password);
  const loginResponsePromise = page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' &&
      new URL(response.url()).pathname.toLowerCase() === '/api/acesso/signin',
  );
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  const loginResponse = await loginResponsePromise;
  expect(loginResponse.status()).toBe(200);
  const loginCompletedAt = Date.now();
  await expect(page).toHaveURL(/\/dashboard$/);

  const initialAccessToken = await getStoredAccessToken(page);
  const initialRefreshToken = await getStoredRefreshToken(page);
  expect(initialAccessToken).not.toBe('');
  expect(initialRefreshToken).not.toBe('');
  const initialAccessExpiration = getAccessTokenExpiration(initialAccessToken);
  expect(initialAccessExpiration - loginCompletedAt).toBeGreaterThan(
    (accessLifetimeSeconds - 2) * 1_000,
  );
  expect(initialAccessExpiration - loginCompletedAt).toBeLessThan(
    (accessLifetimeSeconds + 1) * 1_000,
  );

  await page.goto('about:blank');
  await page.waitForTimeout(Math.max(0, initialAccessExpiration + 1_000 - Date.now()));
  const firstRefreshResponsePromise = waitForRefreshResponse(page);
  await page.goto('/dashboard');
  const firstRefreshResponse = await firstRefreshResponsePromise;
  const firstRefreshBody = await firstRefreshResponse.text();
  expect(firstRefreshResponse.status(), firstRefreshBody).toBe(200);
  const firstRefresh = JSON.parse(firstRefreshBody);
  expect(firstRefresh.authenticated).toBe(true);
  expect(firstRefresh.accessToken).toBeTruthy();
  expect(firstRefresh.refreshToken).toBeTruthy();
  await expect(page).toHaveURL(/\/dashboard$/);

  const firstRotatedAccessToken = await getStoredAccessToken(page);
  const firstRotatedRefreshToken = await getStoredRefreshToken(page);
  expect(firstRotatedAccessToken).not.toBe(initialAccessToken);
  expect(firstRotatedRefreshToken).not.toBe(initialRefreshToken);

  const originalRefreshExpiration = loginCompletedAt + refreshLifetimeSeconds * 1000;
  await page.goto('about:blank');
  await page.waitForTimeout(
    Math.max(
      0,
      Math.max(
        getAccessTokenExpiration(firstRotatedAccessToken) + 1_000,
        originalRefreshExpiration + 500,
      ) - Date.now(),
    ),
  );

  const secondRefreshResponsePromise = waitForRefreshResponse(page);
  await page.goto('/dashboard');
  const secondRefreshResponse = await secondRefreshResponsePromise;
  expect(secondRefreshResponse.status()).toBe(200);
  await expect(page).toHaveURL(/\/dashboard$/);

  expect(await getStoredAccessToken(page)).not.toBe(firstRotatedAccessToken);
  const activeRefreshToken = await getStoredRefreshToken(page);
  expect(activeRefreshToken).not.toBe(firstRotatedRefreshToken);

  const revokeResponse = await page.request.post(
    new URL('/api/acesso/RevokeToken', page.url()).toString(),
    { data: { refreshToken: activeRefreshToken } },
  );
  expect(revokeResponse.status()).toBe(204);

  const refreshAfterRevoke = await page.request.post(
    new URL('/api/acesso/refreshtoken', page.url()).toString(),
    { data: { refreshToken: activeRefreshToken } },
  );
  expect(refreshAfterRevoke.status()).toBe(401);
});
