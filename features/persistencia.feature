# language: pt
@persistencia
Funcionalidade: Dados salvos no navegador

  @CT-15
  Cenário: Primeira visita mostra dados de exemplo com aviso
    Dado que abro o FinaMoney pela primeira vez
    Então o aviso de dados de exemplo está visível

  @CT-16
  Cenário: Começar do zero apaga os dados de exemplo
    Dado que abro o FinaMoney pela primeira vez
    Quando clico em "Começar do zero"
    Então vejo 0 lançamentos na lista
    E o aviso de dados de exemplo está escondido

  @smoke @CT-17
  Cenário: Lançamentos continuam lá depois de recarregar
    Dado que abro o FinaMoney sem lançamentos
    Quando adiciono a despesa "Internet" de "99,90" na categoria "Assinaturas"
    E recarrego a página
    Então a lista mostra "Internet" com "R$ 99,90"
