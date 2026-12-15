# QA do FinaMoney · BDD + regressão visual + bugs rastreados

[![Testes FinaMoney](https://github.com/renatotester/qa-finamoney/actions/workflows/testes.yml/badge.svg)](https://github.com/renatotester/qa-finamoney/actions/workflows/testes.yml)

> **Portfólio QA · Projeto 5 de 5** · [ver todos](https://github.com/renatotester)
>
> **Nome:** QA completo de um produto (manual + automação)  
> **Função:** Mostrar o ciclo inteiro de QA em um app real: planejar, explorar, reportar bugs, automatizar e impedir que os bugs voltem.  
> **Habilidades:** Plano de teste · teste exploratório · Issues · BDD/Gherkin · cross-browser · regressão visual · rastreabilidade

O ciclo completo de QA de um produto real, o meu app [FinaMoney](https://renatotester.github.io/finamoney/): **planejar → explorar → reportar bugs → automatizar → evitar que voltem**.

**[▶ Ver o último relatório de testes](https://renatotester.github.io/qa-finamoney/)** · **[🐞 Ver os bugs reportados](https://github.com/renatotester/finamoney/issues?q=label%3Abug+is%3Aclosed)**

## O ciclo, do começo ao fim

| Etapa | O que foi feito | Onde ver |
|---|---|---|
| 1. Planejar | Plano de teste com escopo, técnicas (valor-limite, partição de equivalência, transição de estado), ambientes, critérios e riscos | [PLANO-DE-TESTE.md](docs/PLANO-DE-TESTE.md) |
| 2. Explorar | Sessão de teste exploratório com charter e heurísticas: **6 bugs reais** | [RELATORIO-EXPLORATORIO.md](docs/RELATORIO-EXPLORATORIO.md) |
| 3. Reportar | Cada bug virou uma Issue com passos, esperado × obtido, severidade e ambiente, e um modelo de Issue para os próximos | [Issues #3 a #8](https://github.com/renatotester/finamoney/issues?q=label%3Abug+is%3Aclosed) |
| 4. Corrigir | Um commit por bug, com teste unitário, fechando a Issue automaticamente (`Fixes #3`) | [commits do FinaMoney](https://github.com/renatotester/finamoney/commits/main) |
| 5. Automatizar | 17 casos em **Gherkin em português, executados pelo Playwright**, em 3 navegadores e no celular | [features/](features) |
| 6. Proteger | Cenários `@regressao` para cada bug e **regressão visual** com prints de referência | [tests/visual.spec.js](tests/visual.spec.js) |
| 7. Rastrear | Requisito → caso de teste → automação → bug | [MATRIZ-DE-RASTREABILIDADE.md](docs/MATRIZ-DE-RASTREABILIDADE.md) |

## Bugs encontrados

| # | Bug | Severidade |
|---|---|---|
| [#3](https://github.com/renatotester/finamoney/issues/3) | Valor digitado com vírgula (42,90) gravado 100 vezes maior (R$ 4.290,00) no Chromium | 🔴 Alta |
| [#4](https://github.com/renatotester/finamoney/issues/4) | Erro de JavaScript ao excluir o lançamento que estava sendo editado | 🔴 Alta |
| [#5](https://github.com/renatotester/finamoney/issues/5) | Exportar CSV permitia injeção de fórmula (OWASP CSV Injection) | 🟠 Média · segurança |
| [#6](https://github.com/renatotester/finamoney/issues/6) | Valor abaixo de R$ 0,01 aceito | 🟠 Média |
| [#7](https://github.com/renatotester/finamoney/issues/7) | Sem limite máximo de valor | ⚪ Baixa |
| [#8](https://github.com/renatotester/finamoney/issues/8) | Data aceitava o ano 0001 | ⚪ Baixa |

**Os testes de regressão funcionam?** A suíte foi executada contra a versão anterior às correções: **10 cenários `@regressao` falharam**. Na versão corrigida, todos passam.

## Exemplo de cenário (é isto que roda)

```gherkin
# language: pt
@CT-03 @regressao @issue-3
Esquema do Cenário: Valor digitado do jeito brasileiro é gravado corretamente
  Quando digito o valor "<digitado>" na despesa "Farmácia"
  Então a lista mostra "Farmácia" com "<gravado>"

  Exemplos:
    | digitado | gravado     |
    | 42,90    | R$ 42,90    |
    | 42.90    | R$ 42,90    |
    | 1.234,56 | R$ 1.234,56 |
```

## Destaques técnicos

- **BDD executável** com `playwright-bdd`: o mesmo texto que o time de negócio lê é o que roda
- **Page Object** (`pages/FinaMoneyPage.js`) usado pelos passos e pelos testes visuais
- **Data congelada** com `page.clock` e dados injetados no `localStorage`: os testes dão sempre o mesmo resultado
- **Cross-browser:** Chromium, Firefox e WebKit (Safari), mais o smoke no celular (Pixel 7)
- **Regressão visual:** os prints de referência são gerados no Linux do CI por um workflow próprio, então não dependem da máquina de quem roda
- **Tags** para rodar por objetivo: `@smoke`, `@regressao`, `@seguranca`, `@CT-xx`, `@issue-x`

## Como rodar

```bash
npm install
npx playwright install chromium firefox
npm test                                  # BDD em Chromium, Firefox e celular
npx bddgen && npx playwright test --grep @regressao   # só os testes de regressão
WEBKIT=1 npm test                         # incluir o Safari (WebKit)
```
