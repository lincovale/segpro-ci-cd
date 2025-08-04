describe('template spec', () => {

  beforeEach(() => {
    cy.visit('https://devfinance-agilizei.netlify.app/#')
    cy.get('#data-table tbody tr').should('have.length',0)
  });
  afterEach(() => {
    cy.get('#data-table tbody tr').should('have.length',2)
  });
  it('Receitas', () => {
    cy.get('#transaction > .button').click()
    cy.get('#description').type('Salario')
    cy.get('#amount').type('5000')
    cy.get('#date').type('2023-04-29')
    cy.get('button').click()
    cy.get('#transaction > .button').click()
    cy.get('#description').type('Restituição')
    cy.get('#amount').type('1000')
    cy.get('#date').type('2020-04-30')
    cy.get('button').click()  
  })
  it('Saidas', () => {
    cy.get('#transaction > .button').click()
    cy.get('#description').type('Mercado')
    cy.get('#amount').type('-1000')
    cy.get('#date').type('2023-05-01')
    cy.get('button').click()
    cy.get('#transaction > .button').click()
    cy.get('#description').type('Contas')
    cy.get('#amount').type('-1000')
    cy.get('#date').type('2020-05-02')
    cy.get('button').click() 
    
  })
})