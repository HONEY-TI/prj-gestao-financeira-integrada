import { test } from '@playwright/test';
import { validateRealFinancialPage } from '../../support/financial-integration';

test('@integration valida despesas contra o backend real', async ({ page }) => {
  await validateRealFinancialPage(page, '/despesa', /Despesas/);
});
