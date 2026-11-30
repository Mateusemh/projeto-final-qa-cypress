describe('SauceDemo - Catálogo e detalhes dos produtos', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
  })

  it('mostra os produtos em ordem alfabética de A a Z', () => {
    cy.get('.product_sort_container').select('az')
    cy.get('.inventory_item_name').should(($nomes) => {
      const nomes = Array.from($nomes, (item) => item.textContent.trim())
      const ordemEsperada = [...nomes].sort((a, b) => a.localeCompare(b))

      expect(nomes).to.deep.equal(ordemEsperada)
    })
  })

  it('mostra os produtos em ordem alfabética de Z a A', () => {
    cy.get('.product_sort_container').select('za')
    cy.get('.inventory_item_name').should(($nomes) => {
      const nomes = Array.from($nomes, (item) => item.textContent.trim())
      const ordemEsperada = [...nomes].sort((a, b) => b.localeCompare(a))

      expect(nomes).to.deep.equal(ordemEsperada)
    })
  })

  it('ordena os produtos do menor para o maior preço', () => {
    cy.get('.product_sort_container').select('lohi')
    cy.get('.inventory_item_price').should(($precos) => {
      const precos = Array.from($precos, (item) =>
        Number(item.textContent.replace('$', '').trim())
      )
      const ordemEsperada = [...precos].sort((a, b) => a - b)

      expect(precos).to.deep.equal(ordemEsperada)
    })
  })

  it('mostra nos detalhes o mesmo preço exibido no catálogo', () => {
    cy.contains('.inventory_item', 'Sauce Labs Backpack')
      .find('.inventory_item_price')
      .invoke('text')
      .then((precoNoCatalogo) => {
        cy.contains('.inventory_item_name', 'Sauce Labs Backpack').click()
        cy.get('.inventory_details_name').should('have.text', 'Sauce Labs Backpack')
        cy.get('.inventory_details_price').should('have.text', precoNoCatalogo)
      })
  })

  it('volta ao catálogo pela página de detalhes do produto', () => {
    cy.contains('.inventory_item_name', 'Sauce Labs Bike Light').click()
    cy.get('.inventory_details_name').should('have.text', 'Sauce Labs Bike Light')
    cy.get('[data-test="back-to-products"]').click()

    cy.location('pathname').should('eq', '/inventory.html')
    cy.contains('.inventory_item_name', 'Sauce Labs Bike Light').should('be.visible')
  })
})