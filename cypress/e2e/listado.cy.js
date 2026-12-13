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

  it('muestra el error de la API REST y se recupera con Reintentar', () => {
    // Se parte en Mi plan (sin peticiones) y se hace fallar el listado.
    // window.msw solo existe en desarrollo (ver src/mocks/arranque.js).
    // No se usa { once: true }: en desarrollo StrictMode repite la primera petición.
    cy.visit('/plan')
    cy.window()
      .its('msw')
      .then(({ worker, http, HttpResponse }) => {
        worker.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 })))
      })

    cy.contains('nav a', 'Entrenamientos').click()
    cy.contains('[role="alert"]', 'No pudimos cargar los entrenamientos').should(
      'contain',
      'El servidor respondió con un error (500).',
    )

    // El servidor se recupera: se vuelve a los handlers normales y se reintenta.
    cy.window().its('msw.worker').invoke('resetHandlers')
    cy.contains('button', 'Reintentar').click()
    cy.get('main h3').should('have.length', 8)
    cy.get('[role="alert"]').should('not.exist')
  })
})
