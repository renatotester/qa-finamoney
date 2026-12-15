# language: pt
@lancamentos
Funcionalidade: Registrar receitas e despesas
  Como pessoa que controla o próprio dinheiro
  Quero registrar o que entra e o que sai
  Para saber quanto sobra no mês

  Contexto:
    Dado que abro o FinaMoney sem lançamentos

  @smoke @CT-01
  Cenário: Adicionar uma despesa atualiza a lista e o resumo
    Quando adiciono a despesa "Supermercado" de "350,00" na categoria "Alimentação"
    Então vejo 1 lançamento na lista
    E a lista mostra "Supermercado" com "R$ 350,00"
    E o cartão "Despesas" mostra "R$ 350,00"
    E o cartão "Resultado do mês" mostra "-R$ 350,00"

  @smoke @CT-02
  Cenário: Adicionar uma receita
    Quando adiciono a receita "Salário" de "4.800,00" na categoria "Salário"
    Então o cartão "Receitas" mostra "R$ 4.800,00"
    E o cartão "Saldo acumulado" mostra "R$ 4.800,00"

  @CT-03 @regressao @issue-3
  Esquema do Cenário: Valor digitado do jeito brasileiro é gravado corretamente
    Quando digito o valor "<digitado>" na despesa "Farmácia"
    Então a lista mostra "Farmácia" com "<gravado>"

    Exemplos:
      | digitado | gravado     |
      | 42,90    | R$ 42,90    |
      | 42.90    | R$ 42,90    |
      | 1.234,56 | R$ 1.234,56 |
      | 7        | R$ 7,00     |

  @CT-04 @regressao @issue-6 @issue-7 @issue-8
  Esquema do Cenário: Dados inválidos são recusados com uma mensagem clara
    Quando tento adicionar a despesa "<descricao>" de "<valor>" com data "<data>"
    Então vejo o erro "<erro>"
    E vejo 0 lançamentos na lista

    Exemplos:
      | descricao | valor         | data       | erro                                      |
      |           | 10            | 2026-12-15 | Escreva uma descrição.                    |
      | Café      | 0             | 2026-12-15 | O valor precisa ser de pelo menos R$ 0,01 |
      | Café      | 0,001         | 2026-12-15 | O valor precisa ser de pelo menos R$ 0,01 |
      | Café      | abc           | 2026-12-15 | O valor precisa ser de pelo menos R$ 0,01 |
      | Café      | 2000000000    | 2026-12-15 | O valor máximo é R$ 1.000.000.000,00      |
      | Café      | 10,999        | 2026-12-15 | Use no máximo 2 casas decimais            |
      | Café      | 10            | 0001-01-01 | Informe uma data entre 2000 e 2100        |

  @CT-05
  Cenário: Editar um lançamento
    Dado que tenho os lançamentos:
      | tipo    | descricao | categoria | valor | data       |
      | despesa | Academia  | Saúde     | 99.9  | 2026-12-05 |
    Quando edito "Academia" mudando o valor para "120,00"
    Então a lista mostra "Academia" com "R$ 120,00"
    E o formulário volta para o modo "Adicionar"

  @CT-06
  Cenário: Excluir um lançamento
    Dado que tenho os lançamentos:
      | tipo    | descricao | categoria   | valor | data       |
      | despesa | Cinema    | Lazer       | 60    | 2026-12-03 |
      | despesa | Padaria   | Alimentação | 25    | 2026-12-04 |
    Quando excluo "Cinema"
    Então vejo 1 lançamento na lista
    E a lista não mostra "Cinema"

  @CT-07 @regressao @issue-4
  Cenário: Excluir o lançamento que está sendo editado
    Dado que tenho os lançamentos:
      | tipo    | descricao | categoria | valor | data       |
      | despesa | Uber      | Transporte| 30    | 2026-12-10 |
    Quando começo a editar "Uber"
    E excluo "Uber"
    Então o formulário volta para o modo "Adicionar"
    Quando adiciono a despesa "Ônibus" de "5,00" na categoria "Transporte"
    Então a lista mostra "Ônibus" com "R$ 5,00"
    E a página não tem erros de JavaScript
