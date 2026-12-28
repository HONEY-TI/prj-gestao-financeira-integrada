import { test } from '@playwright/test';
import { expectGuidAction, prepareFinancialPage } from '../../support/financial-page';

test('edita receita usando o Guid real, sem enviar NaN', async ({ page }) => {
  const id = '44444444-4444-4444-4444-444444444444';
  const categoria = { id: '55555555-5555-5555-5555-555555555555', descricao: 'Salário', idTipoCategoria: 2 };
  const receita = { id, data: '2026-12-05', descricao: 'Salário mensal', valor: 5000, categoria };
  await prepareFinancialPage(page);
  await page.route(/\/api\/categoria\/GetByTipoCategoria\/2$/i, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([categoria]) }));
  await expectGuidAction(page, 'receita', id, [receita], receita, '/receita');
});
