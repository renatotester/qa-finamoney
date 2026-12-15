// Passos em português usados pelos arquivos .feature.
const { expect } = require('@playwright/test');
const { Given, When, Then } = require('./fixtures');

const brl = (n) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n);
const tabela = (dataTable) => dataTable.hashes().map((l) => ({ ...l, valor: Number(l.valor) }));

// ---------- Dado ----------
Given('que abro o FinaMoney sem lançamentos', async ({ app }) => {
  await app.abrir('vazio');
});

Given('que abro o FinaMoney pela primeira vez', async ({ app }) => {
  await app.abrir('exemplo');
});

Given('que tenho os lançamentos:', async ({ app }, dataTable) => {
  await app.abrir(tabela(dataTable).map((l, i) => ({ id: `t${i}`, criadoEm: i, ...l })));
});

// ---------- Quando ----------
When('adiciono a despesa {string} de {string} na categoria {string}', async ({ app }, descricao, valor, categoria) => {
  await app.adicionar({ tipo: 'despesa', descricao, valor, categoria });
});

When('adiciono a receita {string} de {string} na categoria {string}', async ({ app }, descricao, valor, categoria) => {
  await app.adicionar({ tipo: 'receita', descricao, valor, categoria });
});

When('tento adicionar a despesa {string} de {string} com data {string}', async ({ app }, descricao, valor, data) => {
  await app.adicionar({ tipo: 'despesa', descricao, valor, data });
});

When('digito o valor {string} na despesa {string}', async ({ app }, valor, descricao) => {
  await app.form.descricao.fill(descricao);
  await app.form.valor.pressSequentially(valor); // digitação tecla a tecla, como o usuário
  await app.form.salvar.click();
});

When('edito {string} mudando o valor para {string}', async ({ app }, descricao, valor) => {
  await app.editar(descricao);
  await app.form.valor.fill(valor);
  await app.form.salvar.click();
});

When('começo a editar {string}', async ({ app }, descricao) => {
  await app.editar(descricao);
});

When('excluo {string}', async ({ app }, descricao) => {
  await app.excluir(descricao);
});

When('vou para o mês {string}', async ({ app }, mes) => {
  await app.irParaMes(mes);
});

When('busco por {string}', async ({ app }, termo) => {
  await app.busca.fill(termo);
});

When('filtro por {string}', async ({ app }, tipo) => {
  await app.filtroTipo.selectOption({ label: tipo });
});

When('exporto o CSV', async ({ app, ctx }) => {
  ctx.csv = await app.exportarCsv();
});

When('recarrego a página', async ({ page }) => {
  await page.reload();
});

When('clico em {string}', async ({ page }, nome) => {
  await page.getByRole('button', { name: nome }).click();
});

// ---------- Então ----------
Then('vejo {int} lançamento(s) na lista', async ({ app }, n) => {
  await expect(app.itens).toHaveCount(n);
});

Then('a lista mostra {string} com {string}', async ({ app }, descricao, valor) => {
  await expect(app.item(descricao)).toContainText(valor);
});

Then('a lista não mostra {string}', async ({ app }, descricao) => {
  await expect(app.item(descricao)).toHaveCount(0);
});

Then('o cartão {string} mostra {string}', async ({ app }, cartao, valor) => {
  await expect(app.cartao(cartao)).toHaveText(valor.replace(/ /g, ' ').replace('-R$', '-R$'));
});

Then('vejo o erro {string}', async ({ app }, mensagem) => {
  await expect(app.form.erros).toContainText(mensagem);
});

Then('o formulário volta para o modo {string}', async ({ app }, texto) => {
  await expect(app.form.salvar).toHaveText(texto);
  await expect(app.form.cancelar).toBeHidden();
});

Then('a página não tem erros de JavaScript', async ({ page }) => {
  // registrado no hook abaixo; aqui só confirma
  expect(page.__erros || []).toEqual([]);
});

Then('o arquivo se chama {string}', async ({ ctx }, nome) => {
  expect(ctx.csv.nome).toBe(nome);
});

Then('o CSV contém a linha {string}', async ({ ctx }, linha) => {
  expect(ctx.csv.conteudo.split('\n')).toContain(linha);
});

Then('a descrição {string} vai para o CSV como texto, começando com apóstrofo', async ({ ctx }, descricao) => {
  const linha = ctx.csv.conteudo.split('\n').find((l) => l.includes(descricao));
  expect(linha).toContain(`;"'${descricao}";`);
});

Then('o aviso de dados de exemplo está {word}', async ({ app }, estado) => {
  if (estado === 'visível') await expect(app.aviso).toBeVisible();
  else await expect(app.aviso).toBeHidden();
});

module.exports = { brl };
