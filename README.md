# Projeto Final — QA com Cypress

Projeto de automação de testes E2E desenvolvido com **Cypress** e **Mocha** para validar funcionalidades do sistema **Sauce Demo**.

- **Sistema alvo:** [Sauce Demo](https://www.saucedemo.com/)
- **Ambiente:** https://www.saucedemo.com/
- **Arquivo principal dos testes:** `cypress/e2e/projetoFinal/saucedemo-carrinho-checkout.cy.js`
- **Framework:** Cypress

## Objetivo

Validar o fluxo de compra por meio das funcionalidades de **Carrinho** e **Checkout**, garantindo que os produtos possam ser incluídos, removidos e consultados, além de que os dados obrigatórios sejam validados antes da conclusão da compra.

## Regras de Negócio

### Acesso ao sistema

- O usuário deve informar um usuário e uma senha válidos para acessar o catálogo.
- Neste projeto, os testes utilizam o usuário `standard_user` e a senha `secret_sauce`.
- Após o login bem-sucedido, o sistema deve redirecionar o usuário para a página `/inventory.html`.

### Carrinho

- Ao adicionar produtos ao catálogo, o sistema deve atualizar o contador do carrinho.
- Ao abrir o carrinho, todos os produtos adicionados devem ser exibidos.
- A remoção de um produto deve retirar o item da lista e atualizar o indicador do carrinho.
- Quando não houver produtos no carrinho, o contador não deve ser exibido.
- Ao retornar ao catálogo, os produtos previamente adicionados devem permanecer no carrinho.

### Checkout

- Para iniciar o checkout, o usuário deve acessar o carrinho e selecionar a opção de finalização da compra.
- O nome, o sobrenome e o CEP são dados obrigatórios na etapa de informações.
- Quando o CEP não estiver preenchido, o sistema deve impedir o avanço e exibir a mensagem de erro `Postal Code is required`.
- Ao informar todos os dados obrigatórios, o sistema deve avançar para o resumo da compra.
- O resumo deve apresentar os produtos selecionados e o valor total da compra.

## Mapeamento dos Casos de Teste

| ID | Funcionalidade | Cenário testado | Resultado esperado |
|---|---|---|---|
| CT-01 | Carrinho | Adicionar dois produtos e abrir o carrinho | O contador deve mostrar `2`; o carrinho deve conter Backpack e Bike Light |
| CT-02 | Carrinho | Remover o único produto do carrinho | O produto deve desaparecer da lista e o contador do carrinho não deve existir |
| CT-03 | Carrinho | Voltar ao catálogo com um produto no carrinho | A aplicação deve permanecer com o contador `1` e o produto ainda deve estar no carrinho |
| CT-04 | Checkout | Tentar avançar sem preencher o CEP | A aplicação deve permanecer em `/checkout-step-one.html` e mostrar `Postal Code is required` |
| CT-05 | Checkout | Preencher os dados obrigatórios e continuar | A aplicação deve avançar para `/checkout-step-two.html`, mostrar o produto e exibir o resumo do total |
| CT-06 | Catálogo | Ordenar por nome de A a Z | Produtos em ordem alfabética |
| CT-07 | Catálogo | Ordenar por nome de Z a A | Produtos em ordem alfabética inversa |
| CT-08 | Catálogo | Ordenar por menor preço | Preços em ordem crescente |
| CT-09 | Detalhes | Abrir os detalhes da Backpack | Mesmo preço do catálogo |
| CT-10 | Detalhes | Voltar dos detalhes da Bike Light | Retorno a `/inventory.html` |


## Tecnologias e Recursos

- Cypress 16.4.0
- JavaScript
- Mocha nativo, com `describe`, `context` e `it`
- Seletores por atributos `data-test` e classes específicas
- Asserções do Cypress e seus mecanismos de retry
- Sem uso de Cucumber/Gherkin
- Sem uso de esperas fixas como `cy.wait()`

## Pré-requisitos

Antes de executar o projeto, instale:

- [Node.js](https://nodejs.org/) versão compatível com o Cypress
- npm, instalado junto com o Node.js
- Acesso à internet para executar o [Sauce Demo](https://www.saucedemo.com/)

## Instalação

Na raiz do projeto, execute:

```bash
npm install
```

Esse comando instala o Cypress e as demais dependências registradas no `package.json`.

## Executando os testes

### Interface gráfica do Cypress

```bash
npx cypress open
```

Na janela do Cypress:

1. Selecione **E2E Testing**.
2. Selecione um navegador disponível.
3. Clique no arquivo `saucedemo-carrinho-checkout.cy.js`.

### Execução em modo headless

```bash
npx cypress run
```

Para executar somente a especificação deste projeto:

```bash
npx cypress run --spec "cypress/e2e/projetoFinal/saucedemo-carrinho-checkout.cy.js"
```

## Estrutura do Projeto

```text
projeto-final-qa-cypress/
├── cypress/
│   ├── e2e/
│   │   └── projetoFinal/
│   │       └── saucedemo-carrinho-checkout.cy.js
│   │       └── saucedemo-catalogo-produtos.cy.js
│   ├── fixtures/
│   │   └── example.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

- **Sistema alvo:** Sauce Demo, disponível em https://www.saucedemo.com/