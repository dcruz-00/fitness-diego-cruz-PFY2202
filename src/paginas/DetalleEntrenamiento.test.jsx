// Integración: detalle con la API REST (resumen) y la API GraphQL (ejercicios).
import { describe, expect, test } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { apiGraphql } from '../mocks/handlers.js'
import { servidor } from '../mocks/servidor.js'
import { renderizarApp } from '../pruebas/renderizar.jsx'

describe('Detalle de un entrenamiento', () => {
  test('muestra el resumen REST y los detalles GraphQL', async () => {
    renderizarApp('/entrenamientos/3')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamiento…')

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Fuerza tren superior' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Duración: 45 min')).toBeInTheDocument()
    expect(screen.getByText('Fuerza')).toBeInTheDocument()

    expect(await screen.findByText('280 kcal')).toBeInTheDocument()
    const ejercicios = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(ejercicios).toHaveLength(4)
    expect(ejercicios[0]).toHaveTextContent('1. Flexiones de brazos4 series × 12 repeticiones')
  })

  test('informa cuando el entrenamiento no existe', async () => {
    renderizarApp('/entrenamientos/99')
    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('Entrenamiento no encontrado')
    expect(within(alerta).queryByRole('button')).not.toBeInTheDocument()
  })

  test('permite reintentar si falla la API REST', async () => {
    servidor.use(
      http.get('/api/entrenamientos/1', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    const { usuario } = renderizarApp('/entrenamientos/1')

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No pudimos cargar el entrenamiento')
    await usuario.click(within(alerta).getByRole('button', { name: 'Reintentar' }))

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Circuito cardio' }),
    ).toBeInTheDocument()
  })

  test('muestra el error de la API GraphQL y se recupera al reintentar', async () => {
    // Falla solo la primera consulta del entrenamiento 2. No se usa { once: true }
    // porque una consulta atrasada de otra prueba podría consumir ese handler.
    let fallasPendientes = 1
    servidor.use(
      apiGraphql.query('DetalleEntrenamiento', ({ variables }) => {
        if (variables.id !== '2' || fallasPendientes === 0) return undefined
        fallasPendientes -= 1
        return HttpResponse.json({ errors: [{ message: 'Servicio de ejercicios en mantención' }] })
      }),
    )
    const { usuario } = renderizarApp('/entrenamientos/2')

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No pudimos cargar los ejercicios')
    expect(alerta).toHaveTextContent('Servicio de ejercicios en mantención')
    // El resumen REST sigue visible aunque falle GraphQL.
    expect(screen.getByRole('heading', { level: 2, name: 'Cuerda y saltos' })).toBeInTheDocument()

    await usuario.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByText('250 kcal')).toBeInTheDocument()
  })

  test('mantiene el error si el reintento de GraphQL también falla', async () => {
    servidor.use(
      apiGraphql.query('DetalleEntrenamiento', () =>
        HttpResponse.json({ errors: [{ message: 'Servicio de ejercicios en mantención' }] }),
      ),
    )
    const { usuario } = renderizarApp('/entrenamientos/2')

    await usuario.click(await screen.findByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Servicio de ejercicios en mantención',
    )
    expect(screen.queryByText('250 kcal')).not.toBeInTheDocument()
  })

  test('muestra el código HTTP si el servidor GraphQL responde con error', async () => {
    servidor.use(
      apiGraphql.query('DetalleEntrenamiento', () => new HttpResponse(null, { status: 502 })),
    )
    renderizarApp('/entrenamientos/2')
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'El servidor respondió con un error (502).',
    )
  })

  test('avisa si no hay conexión con la API GraphQL', async () => {
    servidor.use(apiGraphql.query('DetalleEntrenamiento', () => HttpResponse.error()))
    renderizarApp('/entrenamientos/2')
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo conectar con el servidor.',
    )
  })

  test('avisa cuando GraphQL no tiene ejercicios para el entrenamiento', async () => {
    servidor.use(
      apiGraphql.query('DetalleEntrenamiento', () =>
        HttpResponse.json({ data: { entrenamiento: null } }),
      ),
    )
    renderizarApp('/entrenamientos/6')
    expect(
      await screen.findByText('Este entrenamiento aún no tiene ejercicios registrados.'),
    ).toBeInTheDocument()
  })

  test('vuelve al listado con el enlace de regreso', async () => {
    const { usuario } = renderizarApp('/entrenamientos/3')
    await usuario.click(screen.getByRole('link', { name: '← Volver a entrenamientos' }))
    expect(await screen.findByRole('heading', { level: 2, name: 'Entrenamientos' })).toBeInTheDocument()
  })
})
