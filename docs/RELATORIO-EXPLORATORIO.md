# Relatório de teste exploratório

**Sessão:** 15/12/2026 · 60 minutos · Chromium, Firefox · testador: Renato

## Charter (objetivo da sessão)
> Explorar **o formulário de lançamentos e a exportação CSV**
> com **entradas no limite, formatos brasileiros e sequências de ações fora do comum**
> para descobrir **dados gravados errados, travamentos e riscos de segurança**.

## Heurísticas usadas
- **Formatos locais:** como um brasileiro digita dinheiro e datas?
- **Valores-limite:** o menor e o maior valor, casas decimais demais, anos extremos.
- **Interrupção de fluxo:** começar uma ação e fazer outra no meio (editar → excluir).
- **Dados hostis:** HTML (`<img onerror>`), fórmulas de planilha (`=HYPERLINK`).
- **Comparação entre navegadores:** o mesmo passo no Chromium e no Firefox.

## Notas da sessão

| # | Ação | Observação | Resultado |
|---|---|---|---|
| 1 | Valor `42,90` digitado tecla a tecla | Chromium descarta a vírgula: grava **R$ 4.290,00**. Firefox grava R$ 42,90 | 🐞 [#3](https://github.com/renatotester/finamoney/issues/3) |
| 2 | Editar um item, excluir o mesmo item, salvar | `TypeError` no console; formulário preso em "Salvar alteração" | 🐞 [#4](https://github.com/renatotester/finamoney/issues/4) |
| 3 | Descrição `=HYPERLINK(...)` e exportar CSV | A célula vira fórmula no Excel | 🐞 [#5](https://github.com/renatotester/finamoney/issues/5) |
| 4 | Valor `0.001` | Aceito, aparece como R$ 0,00 | 🐞 [#6](https://github.com/renatotester/finamoney/issues/6) |
| 5 | Valor `12345678901234` | Aceito, cartões com R$ 12 trilhões | 🐞 [#7](https://github.com/renatotester/finamoney/issues/7) |
| 6 | Data `01/01/0001` | Aceita, seletor de mês vai para `0001-01` | 🐞 [#8](https://github.com/renatotester/finamoney/issues/8) |
| 7 | Descrição `<img src=x onerror=alert(1)>` | Exibida como texto, sem executar | ✅ protegido |
| 8 | Recarregar no meio de uma edição | Edição descartada, dados salvos intactos | ✅ ok |
| 9 | Navegar de dezembro para janeiro | Ano muda corretamente | ✅ ok |

## Resultado
**6 bugs** (2 altos, 2 médios incluindo 1 de segurança, 2 baixos), todos reportados como Issues com passos, esperado × obtido, severidade e ambiente, **corrigidos** e cobertos por **testes de regressão** automatizados (tag `@regressao`).

Para provar que os testes de regressão funcionam, a suíte foi executada contra a versão anterior às correções (commit `bb8edaf`): **10 cenários falharam**, um por variação de bug. Na versão corrigida, todos passam.
