const { Before } = require('./fixtures');

// Guarda erros de JavaScript da página para o passo "a página não tem erros de JavaScript".
Before(async ({ page }) => {
  page.__erros = [];
  page.on('pageerror', (e) => page.__erros.push(e.message));
});
