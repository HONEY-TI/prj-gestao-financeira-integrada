import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

const profileImagePath = resolve(process.env.E2E_PROFILE_IMAGE ?? '../.copilot/perfil.jpg');

function isProfileImageResponse(
  response: import('@playwright/test').Response,
  method: 'GET' | 'PUT',
): boolean {
  return (
    response.request().method() === method &&
    new URL(response.url()).pathname.toLowerCase().includes('/usuario/') &&
    new URL(response.url()).pathname.toLowerCase().includes('profileimage')
  );
}

test('mantém a imagem de perfil salva após logout e novo login', async ({ page }) => {
  test.skip(!existsSync(profileImagePath), 'Defina E2E_PROFILE_IMAGE ou disponibilize .copilot/perfil.jpg.');
  test.setTimeout(60_000);

  const expectedImage = await readFile(profileImagePath);
  const email = `profile-image-e2e-${Date.now()}@example.com`;
  const password = 'TesteE2E123!';

  await page.goto('/register');
  await page.locator('#email').fill(email);
  await page.locator('#nome').fill('Teste');
  await page.locator('#sobreNome').fill('Imagem');
  await page.locator('#telefone').fill('1198765432');
  await page.locator('#senha').fill(password);
  await page.locator('#confirmaSenha').fill(password);

  const registrationResponsePromise = page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' &&
      new URL(response.url()).pathname.toLowerCase() === '/api/acesso',
  );
  await page.getByRole('button', { name: 'Criar Conta' }).click();
  expect((await registrationResponsePromise).status()).toBe(200);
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
  expect((await loginResponsePromise).status()).toBe(200);
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.locator('#profileDropdown').click();
  await page.getByRole('button', { name: /Configurações/ }).click();
  await expect(page).toHaveURL(/\/configuracoes$/);
  await page.locator('#upload-photo').setInputFiles(profileImagePath);
  await expect(page.getByText('Nova imagem carregada com sucesso!')).toBeVisible();

  const uploadResponsePromise = page.waitForResponse((response) =>
    isProfileImageResponse(response, 'PUT'),
  );
  await page.locator('app-change-avatar').getByRole('button', { name: 'Salvar' }).click();
  const uploadResponse = await uploadResponsePromise;
  expect(uploadResponse.status()).toBe(200);
  expect(Buffer.from(await uploadResponse.body())).toEqual(expectedImage);
  await expect(page.getByText('Imagem de perfil usuário alterada com sucesso!')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();

  await page.locator('#profileDropdown').click();
  await page.getByRole('button', { name: /Sair/ }).click();
  await expect(page).toHaveURL(/\/login$/);

  await page.locator('#email').fill(email);
  await page.locator('#senha').fill(password);
  const persistedImageResponsePromise = page.waitForResponse((response) =>
    isProfileImageResponse(response, 'GET'),
  );
  const secondLoginResponsePromise = page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' &&
      new URL(response.url()).pathname.toLowerCase() === '/api/acesso/signin',
  );
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  expect((await secondLoginResponsePromise).status()).toBe(200);
  await expect(page).toHaveURL(/\/dashboard$/);

  const persistedImageResponse = await persistedImageResponsePromise;
  expect(persistedImageResponse.status()).toBe(200);
  expect(Buffer.from(await persistedImageResponse.body())).toEqual(expectedImage);

  const profileAvatar = page.locator('#profileDropdown img[alt="Perfil"]');
  await expect(profileAvatar).toBeVisible();
  await expect(profileAvatar).toHaveAttribute('src', /^blob:/);
  await expect
    .poll(() =>
      profileAvatar.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0),
    )
    .toBe(true);
});
