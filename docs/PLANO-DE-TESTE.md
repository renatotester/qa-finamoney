# Plano de teste: FinaMoney

| | |
|---|---|
| Produto | [FinaMoney](https://renatotester.github.io/finamoney/), controle financeiro pessoal (web, dados salvos no navegador) |
| Versão testada | `main` de 15/12/2026 |
| Responsável | Renato (QA) |
| Modelo | baseado na IEEE 829, em versão enxuta |

## 1. Objetivo
Garantir que o usuário consiga registrar receitas e despesas e confiar nos números do resumo, em qualquer navegador moderno, no computador e no celular.

## 2. Escopo

| Funcionalidade | Dentro do escopo |
|---|---|
| Cadastro, edição e exclusão de lançamentos | ✅ |
| Validação dos campos (descrição, valor, data, categoria) | ✅ |
| Resumo do mês, resultado e saldo acumulado | ✅ |
| Navegação entre meses | ✅ |
| Busca, filtro por tipo e exportação CSV | ✅ |
| Dados salvos no navegador e dados de exemplo | ✅ |
| Gráfico e layout (regressão visual) | ✅ |
| Acessibilidade e performance | coberto pelos projetos [qa-acessibilidade](https://github.com/renatotester/qa-acessibilidade) e [qa-performance](https://github.com/renatotester/qa-performance) |
| Sincronização entre dispositivos | ❌ (o produto não tem) |

## 3. Estratégia

| Nível | Ferramenta | Onde |
|---|---|---|
| Unitário (regras de negócio) | `node:test` | repositório do [FinaMoney](https://github.com/renatotester/finamoney/tree/main/tests) |
| Aceitação (BDD) | Gherkin em português executado pelo Playwright (`playwright-bdd`) | `features/` |
| Regressão visual | `toHaveScreenshot` do Playwright | `tests/visual.spec.js` |
| Exploratório | sessões com objetivo definido (charter) | [RELATORIO-EXPLORATORIO.md](RELATORIO-EXPLORATORIO.md) |

**Técnicas de projeto de teste usadas**
- **Particionamento de equivalência:** valores válidos e inválidos (texto, zero, negativo).
- **Análise de valor-limite:** R$ 0,001 × R$ 0,01; R$ 1 bilhão × R$ 2 bilhões; anos 1999, 2000, 2100 e 2101; 2 × 3 casas decimais.
- **Tabela de decisão:** tipo × categoria (cada tipo tem as suas categorias).
- **Transição de estado:** modo Adicionar → Editar → (Salvar | Cancelar | Excluir o item em edição) → Adicionar.
- **Teste baseado em risco:** prioridade para o que grava dinheiro errado e para segurança (CSV).

## 4. Ambientes

| Navegador | Desktop | Celular |
|---|---|---|
| Chromium (Chrome, Edge) | ✅ | ✅ Pixel 7 (smoke) |
| Firefox | ✅ | |
| WebKit (Safari) | ✅ no CI | |

Data fixa nos testes (`page.clock`: 15/12/2026, fuso de São Paulo): os resultados não dependem do dia da execução.

## 5. Critérios
- **Entrada:** build publicado no GitHub Pages e testes unitários passando.
- **Saída:** 100% dos cenários `@smoke` e `@regressao` passando nos 3 navegadores; nenhum bug de severidade alta aberto.
- **Suspensão:** site fora do ar ou mais de 20% dos cenários falhando por motivo de ambiente.

## 6. Riscos

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| Valor gravado errado (formato brasileiro) | Alta | Alto | Esquema de cenário com 4 formatos + teste unitário |
| Perder dados ao recarregar | Média | Alto | CT-17 |
| Planilha exportada executar fórmula | Baixa | Alto | CT-14 e teste unitário |
| Mudança visual não intencional | Média | Médio | Regressão visual em desktop e celular |

## 7. Entregáveis
Plano de teste · [casos de teste em Gherkin](../features) · [matriz de rastreabilidade](MATRIZ-DE-RASTREABILIDADE.md) · [relatório exploratório](RELATORIO-EXPLORATORIO.md) · [bugs no GitHub Issues](https://github.com/renatotester/finamoney/issues?q=label%3Abug) · [relatório de execução](https://renatotester.github.io/qa-finamoney/)
