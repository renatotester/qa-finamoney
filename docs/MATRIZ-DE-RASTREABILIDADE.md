# Matriz de rastreabilidade

Liga cada requisito aos casos de teste, ao arquivo automatizado e aos bugs encontrados.

| Requisito | Casos de teste | Automação | Bugs |
|---|---|---|---|
| RF01 Registrar despesa | CT-01 | `features/lancamentos.feature` | |
| RF02 Registrar receita | CT-02 | `features/lancamentos.feature` | |
| RF03 Aceitar valor no formato brasileiro | CT-03 (4 exemplos) | `features/lancamentos.feature` | [#3](https://github.com/renatotester/finamoney/issues/3) |
| RF04 Validar descrição, valor e data | CT-04 (7 exemplos), visual "formulário com erro" | `features/lancamentos.feature`, `tests/visual.spec.js` | [#6](https://github.com/renatotester/finamoney/issues/6), [#7](https://github.com/renatotester/finamoney/issues/7), [#8](https://github.com/renatotester/finamoney/issues/8) |
| RF05 Editar lançamento | CT-05 | `features/lancamentos.feature` | |
| RF06 Excluir lançamento | CT-06, CT-07 | `features/lancamentos.feature` | [#4](https://github.com/renatotester/finamoney/issues/4) |
| RF07 Resumo do mês sem erro de centavos | CT-08, CT-09, CT-10 | `features/resumo.feature` | |
| RF08 Buscar e filtrar | CT-11, CT-12 | `features/busca-e-exportacao.feature` | |
| RF09 Exportar CSV seguro | CT-13, CT-14 | `features/busca-e-exportacao.feature` | [#5](https://github.com/renatotester/finamoney/issues/5) |
| RF10 Salvar no navegador | CT-15, CT-16, CT-17 | `features/persistencia.feature` | |
| RNF01 Layout estável | 4 prints × 2 telas | `tests/visual.spec.js` | |
| RNF02 Funcionar em Chrome, Firefox, Safari e celular | todos os CT | projetos do `playwright.config.js` | #3 só no Chromium |

**Cobertura:** 10 de 10 requisitos funcionais com teste automatizado.
