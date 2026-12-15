// Regressão visual: compara a tela com um print de referência aprovado.
// Qualquer mudança visual (cor, espaçamento, fonte, quebra de layout) faz o teste falhar
// e o relatório mostra lado a lado: esperado, obtido e a diferença.
const { test, expect } = require('@playwright/test');
const { FinaMoneyPage } = require('../pages/FinaMoneyPage');

test.describe('Regressão visual', () => {
  test.beforeEach(async ({ page }) => {
    await new FinaMoneyPage(page).abrir('exemplo'); // dados de exemplo + data fixa = tela sempre igual
  });

  test('tela inicial completa @visual', async ({ page }) => {
    await expect(page).toHaveScreenshot('tela-inicial.png', { fullPage: true });
  });

  test('resumo do mês @visual', async ({ page }) => {
    await expect(page.getByRole('region', { name: 'Resumo do mês' })).toHaveScreenshot('resumo.png');
  });

  test('gráfico dos últimos 6 meses @visual', async ({ page }) => {
    await expect(page.locator('.painel', { has: page.locator('#grafico-historico') })).toHaveScreenshot('grafico.png');
  });

  test('formulário com erro de validação @visual', async ({ page }) => {
    await page.locator('#salvar').click();
    await expect(page.getByRole('region', { name: 'Novo lançamento' })).toHaveScreenshot('formulario-erro.png');
  });
});
