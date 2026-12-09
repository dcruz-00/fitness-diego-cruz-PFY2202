// Flujo 2: abrir un entrenamiento y ver sus detalles (REST + GraphQL).
describe('Detalle de un entrenamiento', () => {
  it('muestra ejercicios, repeticiones y calorías del entrenamiento elegido', () => {
    cy.visit('/?categoria=fuerza')
    cy.contains('a', 'Piernas y glúteos').click()

    cy.location('pathname').should('eq', '/entrenamientos/4')
    cy.contains('h2', 'Piernas y glúteos')
    cy.contains('Duración: 40 min')
    cy.contains('header', 'Fuerza')

    cy.contains('Calorías estimadas: 300 kcal')
    cy.get('main ol li').should('have.length', 4)
    cy.get('main ol li')
      .first()
      .should('contain', '1. Sentadillas')
      .and('contain', '4 series × 15 repeticiones')

    cy.go('back')
    cy.location('search').should('eq', '?categoria=fuerza')
    cy.get('main h3').should('have.length', 2)

    cy.contains('a', 'Piernas y glúteos').click()
    cy.contains('a', '← Volver a entrenamientos').click()
    cy.location('pathname').should('eq', '/')
    cy.get('main h3').should('have.length', 8)
  })
})
