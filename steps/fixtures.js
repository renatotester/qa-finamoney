const { test: base } = require('playwright-bdd');
const { createBdd } = require('playwright-bdd');
const { FinaMoneyPage } = require('../pages/FinaMoneyPage');

const test = base.extend({
  app: async ({ page }, use) => { await use(new FinaMoneyPage(page)); },
  ctx: async ({}, use) => { await use({}); }, // memória entre passos do mesmo cenário
});

module.exports = { test, ...createBdd(test) };
