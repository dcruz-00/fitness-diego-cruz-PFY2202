// Flujo 4: direcciones que no existen.
describe('Rutas inexistentes', () => {
  it('avisa cuando el entrenamiento no existe y permite volver al listado', () => {
    cy.visit('/entrenamientos/99')
    cy.contains('[role="alert"]', 'Entrenamiento no encontrado')
    cy.contains('a', '← Volver a entrenamientos').click()
    cy.location('pathname').should('eq', '/')
    cy.get('main h3').should('have.length', 8)
  })

  it('muestra una página de error para una ruta desconocida', () => {
    cy.visit('/rutinas')
    cy.contains('h2', 'Página no encontrada')
    cy.contains('a', 'Ver entrenamientos').click()
    cy.location('pathname').should('eq', '/')
    cy.get('main h3').should('have.length', 8)
  })
})
