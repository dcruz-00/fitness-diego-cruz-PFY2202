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

  it('se usa en un teléfono: una columna y sin desplazamiento horizontal', () => {
    cy.viewport('iphone-x')
    cy.visit('/')

    cy.get('main ul > li')
      .should('have.length', 8)
      .then((tarjetas) => {
        const izquierda = (indice) => tarjetas[indice].getBoundingClientRect().left
        expect(izquierda(1)).to.eq(izquierda(0))
      })
    cy.document().its('documentElement.scrollWidth').should('be.lte', 375)

    cy.contains('a', 'Core en 20 minutos').click()
    cy.contains('Calorías estimadas: 150 kcal')
    cy.contains('button', 'Agregar a mi plan').click()
    cy.contains('nav a', 'Mi plan').click()
    cy.contains('label', 'Core en 20 minutos').find('input').check()
    cy.contains('1 de 1 completados')
    cy.document().its('documentElement.scrollWidth').should('be.lte', 375)
  })
})
