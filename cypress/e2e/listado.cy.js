// Flujo 1: ver el listado de entrenamientos (API REST) y filtrarlo por categoría.
describe('Listado de entrenamientos', () => {
  it('muestra los entrenamientos y permite filtrarlos por categoría', () => {
    cy.visit('/')

    cy.get('main h3').should('have.length', 8)
    cy.contains('8 entrenamientos')
    cy.contains('li', 'Circuito cardio').within(() => {
      cy.contains('Duración: 30 min')
      cy.contains('Cardio')
    })

    cy.contains('button', 'Fuerza').click()
    cy.location('search').should('eq', '?categoria=fuerza')
    cy.contains('button', 'Fuerza').should('have.attr', 'aria-pressed', 'true')
    cy.get('main h3').should('have.length', 2)
    cy.contains('main h3', 'Fuerza tren superior')
    cy.contains('main h3', 'Piernas y glúteos')

    cy.contains('button', 'Todas').click()
    cy.location('search').should('eq', '')
    cy.get('main h3').should('have.length', 8)
  })
})
