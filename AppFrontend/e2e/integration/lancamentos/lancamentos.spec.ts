import { test } from '@playwright/test';
import { validateRealFinancialPage } from '../../support/financial-integration';

test('@integration valida lançamentos contra o backend real', async ({ page }) => {
  await validateRealFinancialPage(page, '/lancamento', /Lançamentos/);
});
