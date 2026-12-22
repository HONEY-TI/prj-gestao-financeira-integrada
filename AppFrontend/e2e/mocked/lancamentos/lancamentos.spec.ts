import { test } from '@playwright/test';
import { expectGuidAction, prepareFinancialPage } from '../../support/financial-page';

test('edita lançamento usando o Guid real, sem enviar NaN', async ({ page }) => {
  const id = '66666666-6666-6666-6666-666666666666';
  const lancamento = { idDespesa: id, idReceita: null, data: '01/12/2026', tipoCategoria: 'Despesa', categoria: 'Moradia', descricao: 'Aluguel', valor: 1200 };
  await prepareFinancialPage(page);
  await page.route(/\/api\/lancamento\//i, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([lancamento]) }));
  await expectGuidAction(page, 'despesa', id, [ { id, data: '2026-12-01', dataVencimento: '2026-12-10', descricao: 'Aluguel', valor: 1200, categoria: { id: '77777777-7777-7777-7777-777777777777', descricao: 'Moradia', idTipoCategoria: 1 } } ], {}, '/lancamento');
});
