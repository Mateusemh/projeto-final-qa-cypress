describe('SauceDemo - Login e logout', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('abre o catálogo com usuário e senha válidos', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.location('pathname').should('eq', '/inventory.html')
    cy.get('.inventory_item').should('have.length.greaterThan', 0)
  })

  it('mostra um erro quando a senha está incorreta', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('senha-incorreta')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match')
  })

  it('pede o usuário quando o campo está vazio', () => {
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username is required')
  })

  it('pede a senha quando o campo está vazio', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Password is required')
  })

  it('volta para a tela de login ao sair da conta', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()

    cy.location('pathname').should('eq', '/')
    cy.get('[data-test="login-button"]').should('be.visible')
  })
})
