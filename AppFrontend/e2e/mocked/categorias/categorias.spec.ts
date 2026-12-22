import { expect, test } from '@playwright/test';
import { expectGuidAction, prepareFinancialPage } from '../../support/financial-page';

test('edita categoria usando o Guid real, sem enviar NaN', async ({ page }) => {
  const id = '11111111-1111-1111-1111-111111111111';
  const categoria = { id, descricao: 'Moradia', idTipoCategoria: 1 };
  await prepareFinancialPage(page);
  await expectGuidAction(page, 'categoria', id, [categoria], categoria, '/categoria');
});
