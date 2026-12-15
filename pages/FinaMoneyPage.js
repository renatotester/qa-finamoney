// Page Object do FinaMoney: os passos do BDD e os testes visuais falam com a tela por aqui.
const { expect } = require('@playwright/test');

const CHAVE = 'finamoney-v1';
// Data fixa: os testes não dependem do dia em que rodam.
const HOJE = new Date('2026-12-15T12:00:00-03:00');

class FinaMoneyPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.form = {
      despesa: page.getByRole('radio', { name: 'Despesa' }),
      receita: page.getByRole('radio', { name: 'Receita' }),
      descricao: page.getByLabel('Descrição'),
      valor: page.getByLabel('Valor (R$)'),
      data: page.getByLabel('Data', { exact: true }),
      categoria: page.getByLabel('Categoria', { exact: true }),
      salvar: page.locator('#salvar'),
      cancelar: page.getByRole('button', { name: 'Cancelar edição' }),
      erros: page.getByRole('alert'),
    };
    this.itens = page.locator('#lista > li.item');
    this.vazio = page.locator('#lista > li.vazio');
    this.mes = page.locator('#mes');
    this.aviso = page.locator('#aviso-exemplo');
    this.busca = page.getByLabel('Buscar');
    this.filtroTipo = page.getByLabel('Tipo', { exact: true });
  }

  /** Abre o app com a data fixa. dados: 'exemplo' (padrão do app), 'vazio' ou uma lista de lançamentos. */
  async abrir(dados = 'vazio') {
    const valor = (lista) => JSON.stringify({ lancamentos: lista, exemplo: false });
    if (this.aberto) { // já aberto (ex.: pelo Contexto do .feature): troca os dados e recarrega
      await this.page.evaluate(([chave, v]) => (v ? localStorage.setItem(chave, v) : localStorage.removeItem(chave)),
        [CHAVE, dados === 'exemplo' ? null : valor(dados === 'vazio' ? [] : dados)]);
      await this.page.reload();
      return;
    }
    this.aberto = true;
    await this.page.clock.setFixedTime(HOJE);
    if (dados !== 'exemplo') {
      const lancamentos = dados === 'vazio' ? [] : dados;
      await this.page.addInitScript(([chave, valor]) => {
        if (!sessionStorage.getItem('semeado')) { // só na primeira carga: recarregar mantém o que o teste fez
          localStorage.setItem(chave, valor);
          sessionStorage.setItem('semeado', '1');
        }
      }, [CHAVE, valor(lancamentos)]);
    }
    this.page.on('dialog', (d) => d.accept());
    await this.page.goto('./');
    await expect(this.page.getByRole('heading', { name: 'FinaMoney', level: 1 })).toBeVisible();
  }

  async preencher({ tipo = 'despesa', descricao, valor, data, categoria }) {
    await this.form[tipo].check();
    if (descricao !== undefined) await this.form.descricao.fill(descricao);
    if (valor !== undefined) await this.form.valor.fill(String(valor));
    if (data) await this.form.data.fill(data);
    if (categoria) await this.form.categoria.selectOption(categoria);
  }

  async adicionar(lancamento) {
    await this.preencher(lancamento);
    await this.form.salvar.click();
  }

  item(descricao) {
    return this.itens.filter({ has: this.page.locator('.desc b', { hasText: descricao }) });
  }

  cartao(nome) {
    const id = { Receitas: 'c-receitas', Despesas: 'c-despesas', 'Resultado do mês': 'c-resultado', 'Saldo acumulado': 'c-saldo' }[nome];
    return this.page.locator(`#${id}`);
  }

  async editar(descricao) { await this.page.getByRole('button', { name: `Editar ${descricao}` }).click(); }
  async excluir(descricao) { await this.page.getByRole('button', { name: `Excluir ${descricao}` }).click(); }
  async irParaMes(mes) { await this.mes.fill(mes); await this.mes.dispatchEvent('change'); }

  async exportarCsv() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.page.getByRole('button', { name: 'Exportar CSV' }).click(),
    ]);
    const fs = require('fs');
    return { nome: download.suggestedFilename(), conteudo: fs.readFileSync(await download.path(), 'utf8').replace(/^﻿/, '') };
  }
}

module.exports = { FinaMoneyPage, HOJE };
