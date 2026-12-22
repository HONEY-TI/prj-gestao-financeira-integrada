import { test } from '@playwright/test';
import { expectGuidAction, prepareFinancialPage } from '../../support/financial-page';

test('edita despesa usando o Guid real, sem enviar NaN', async ({ page }) => {
  const id = '22222222-2222-2222-2222-222222222222';
  const categoria = { id: '33333333-3333-3333-3333-333333333333', descricao: 'Moradia', idTipoCategoria: 1 };
  const despesa = { id, data: '2026-12-01', dataVencimento: '2026-12-10', descricao: 'Aluguel', valor: 1200, categoria };
  await prepareFinancialPage(page);
  await page.route(/\/api\/categoria\/GetByTipoCategoria\/1$/i, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([categoria]) }));
  await expectGuidAction(page, 'despesa', id, [despesa], despesa, '/despesa');
});
