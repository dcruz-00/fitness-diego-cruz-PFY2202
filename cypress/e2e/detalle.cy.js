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

  it('abre un entrenamiento desde un enlace directo', () => {
    cy.visit('/entrenamientos/3')

    cy.contains('h2', 'Fuerza tren superior')
    cy.contains('Duración: 45 min')
    cy.contains('Calorías estimadas: 280 kcal')
    cy.get('main ol li').should('have.length', 4)

    cy.contains('a', '← Volver a entrenamientos').click()
    cy.get('main h3').should('have.length', 8)
  })

  it('muestra el error de la API GraphQL y se recupera con Reintentar', () => {
    cy.visit('/plan')
    cy.window()
      .its('msw')
      .then(({ worker, apiGraphql, HttpResponse }) => {
        worker.use(
          apiGraphql.query('DetalleEntrenamiento', () =>
            HttpResponse.json({ errors: [{ message: 'Servicio de ejercicios en mantención' }] }),
          ),
        )
      })

    cy.contains('nav a', 'Entrenamientos').click()
    cy.contains('a', 'Cuerda y saltos').click()

    cy.contains('[role="alert"]', 'No pudimos cargar los ejercicios').should(
      'contain',
      'Servicio de ejercicios en mantención',
    )
    // El resumen de la API REST se muestra aunque falle GraphQL.
    cy.contains('h2', 'Cuerda y saltos')

    cy.window().its('msw.worker').invoke('resetHandlers')
    cy.contains('button', 'Reintentar').click()
    cy.contains('Calorías estimadas: 250 kcal')
    cy.get('[role="alert"]').should('not.exist')
  })
})
