# language: pt
@busca
Funcionalidade: Buscar, filtrar e exportar

  Contexto:
    Dado que tenho os lançamentos:
      | tipo    | descricao    | categoria   | valor | data       |
      | receita | Freela site  | Freelance   | 800   | 2026-12-01 |
      | despesa | Mercado      | Alimentação | 230.5 | 2026-12-02 |
      | despesa | Feira        | Alimentação | 45    | 2026-12-06 |

  @CT-11
  Cenário: Buscar pela categoria
    Quando busco por "alimen"
    Então vejo 2 lançamentos na lista

  @CT-12
  Cenário: Filtrar só receitas
    Quando filtro por "Receitas"
    Então vejo 1 lançamento na lista
    E a lista mostra "Freela site" com "R$ 800,00"

  @smoke @CT-13
  Cenário: Exportar o mês em CSV no formato brasileiro
    Quando exporto o CSV
    Então o arquivo se chama "finamoney-2026-12.csv"
    E o CSV contém a linha "data;tipo;descricao;categoria;valor"
    E o CSV contém a linha '2026-12-02;despesa;"Mercado";"Alimentação";230,50'

  @CT-14 @regressao @issue-5 @seguranca
  Cenário: Fórmulas na descrição não viram fórmulas no Excel
    Quando adiciono a despesa "=HYPERLINK(1)" de "5,00" na categoria "Lazer"
    E exporto o CSV
    Então a descrição "=HYPERLINK(1)" vai para o CSV como texto, começando com apóstrofo
