describe('Sauce Demo — carrinho e checkout', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.location('pathname').should('eq', '/inventory.html')
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
  })

  context('Carrinho', () => {
    it('exibe os dois produtos adicionados ao carrinho', () => {
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
      cy.get('.shopping_cart_badge').should('have.text', '2')
      cy.get('.shopping_cart_link').click()

      cy.get('.cart_item').should('have.length', 2)
      cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible')
      cy.contains('.inventory_item_name', 'Sauce Labs Bike Light').should('be.visible')
    })

    it('esvazia o carrinho ao remover o único produto', () => {
      cy.get('.shopping_cart_link').click()
      cy.get('.cart_item').should('have.length', 1)
      cy.get('[data-test="remove-sauce-labs-backpack"]').click()

      cy.get('.cart_item').should('not.exist')
      cy.get('.shopping_cart_badge').should('not.exist')
    })

    it('mantém o produto no carrinho ao voltar ao catálogo', () => {
      cy.get('.shopping_cart_link').click()
      cy.get('[data-test="continue-shopping"]').click()

      cy.location('pathname').should('eq', '/inventory.html')
      cy.get('.shopping_cart_badge').should('have.text', '1')
      cy.get('.shopping_cart_link').click()
      cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible')
    })
  })

  context('Checkout', () => {
    beforeEach(() => {
      cy.get('.shopping_cart_link').click()
      cy.get('[data-test="checkout"]').click()
      cy.get('[data-test="firstName"]').type('Marina')
      cy.get('[data-test="lastName"]').type('Costa')
    })

    it('bloqueia o avanço quando o CEP está vazio', () => {
      cy.get('[data-test="continue"]').click()

      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain.text', 'Postal Code is required')
      cy.location('pathname').should('eq', '/checkout-step-one.html')
    })

    it('exibe o produto no resumo após preencher os dados obrigatórios', () => {
      cy.get('[data-test="postalCode"]').type('58000000')
      cy.get('[data-test="continue"]').click()

      cy.location('pathname').should('eq', '/checkout-step-two.html')
      cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible')
      cy.get('.summary_total_label').should('be.visible')
    })
  })
})