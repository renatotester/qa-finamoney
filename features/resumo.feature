# language: pt
@resumo
Funcionalidade: Resumo do mês e saldo acumulado

  Contexto:
    Dado que tenho os lançamentos:
      | tipo    | descricao | categoria   | valor  | data       |
      | receita | Salário   | Salário     | 3000   | 2026-11-05 |
      | despesa | Aluguel   | Moradia     | 1200   | 2026-11-08 |
      | despesa | Mercado   | Alimentação | 0.1    | 2026-11-10 |
      | despesa | Padaria   | Alimentação | 0.2    | 2026-11-11 |
      | receita | Freela    | Freelance   | 500    | 2026-12-02 |
      | despesa | Cinema    | Lazer       | 60     | 2026-12-03 |

  @smoke @CT-08
  Cenário: O mês atual mostra só os lançamentos dele e o saldo de todos os meses
    Então vejo 2 lançamentos na lista
    E o cartão "Receitas" mostra "R$ 500,00"
    E o cartão "Despesas" mostra "R$ 60,00"
    E o cartão "Resultado do mês" mostra "R$ 440,00"
    E o cartão "Saldo acumulado" mostra "R$ 2.239,70"

  @CT-09
  Cenário: Mês anterior, sem erro de arredondamento em centavos
    Quando vou para o mês "2026-11"
    Então vejo 4 lançamentos na lista
    E o cartão "Despesas" mostra "R$ 1.200,30"
    E o cartão "Resultado do mês" mostra "R$ 1.799,70"
    E o cartão "Saldo acumulado" mostra "R$ 1.799,70"

  @CT-10
  Cenário: Mês sem lançamentos
    Quando vou para o mês "2026-06"
    Então vejo 0 lançamentos na lista
    E o cartão "Resultado do mês" mostra "R$ 0,00"
