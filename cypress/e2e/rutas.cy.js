// Flujo 4: direcciones que no existen (entrenamiento inexistente y ruta desconocida).
describe('Rutas inexistentes', () => {
  it('avisa cuando el entrenamiento o la página no existen y permite volver', () => {
    cy.visit('/entrenamientos/99')
    cy.contains('[role="alert"]', 'Entrenamiento no encontrado')
    cy.contains('a', '← Volver a entrenamientos').click()
    cy.get('main h3').should('have.length', 8)

    cy.visit('/rutinas')
    cy.contains('h2', 'Página no encontrada')
    cy.contains('a', 'Ver entrenamientos').click()
    cy.location('pathname').should('eq', '/')
    cy.get('main h3').should('have.length', 8)
  })
})
