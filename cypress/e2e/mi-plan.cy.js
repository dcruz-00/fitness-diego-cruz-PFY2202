// Flujo 3: registrar entrenamientos en el plan y seguir el avance.
describe('Mi plan', () => {
  it('agrega entrenamientos, marca el avance y lo conserva al recargar', () => {
    cy.visit('/plan')
    cy.contains('Aún no agregas entrenamientos a tu plan.')

    cy.contains('a', 'Ver entrenamientos').click()
    cy.contains('a', 'Yoga para principiantes').click()
    cy.contains('button', 'Agregar a mi plan').click()
    cy.contains('✓ Está en tu plan')

    cy.contains('a', '← Volver a entrenamientos').click()
    cy.contains('a', 'Core en 20 minutos').click()
    cy.contains('button', 'Agregar a mi plan').click()

    cy.contains('nav a', 'Mi plan').should('contain', '2').click()
    cy.contains('0 de 2 completados')

    cy.contains('label', 'Core en 20 minutos').find('input[type="checkbox"]').check()
    cy.contains('1 de 2 completados')
    cy.get('[role="progressbar"]').should('have.attr', 'aria-valuenow', '50')

    cy.reload()
    cy.contains('1 de 2 completados')
    cy.contains('label', 'Core en 20 minutos').find('input').should('be.checked')

    cy.get('button[aria-label="Quitar Yoga para principiantes del plan"]').click()
    cy.contains('1 de 1 completados')
    cy.contains('nav a', 'Mi plan').should('contain', '1')
  })
})
