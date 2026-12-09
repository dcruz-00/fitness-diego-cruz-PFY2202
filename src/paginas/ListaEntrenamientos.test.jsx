// Integración: listado con la API REST simulada por MSW.
import { describe, expect, test } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { servidor } from '../mocks/servidor.js'
import { renderizarApp } from '../pruebas/renderizar.jsx'

function tarjetas() {
  return within(screen.getByRole('main')).getAllByRole('heading', { level: 3 })
}

describe('Lista de entrenamientos', () => {
  test('muestra un aviso de carga y luego los 8 entrenamientos', async () => {
    renderizarApp('/')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…')

    expect(await screen.findByRole('link', { name: 'Circuito cardio' })).toBeInTheDocument()
    expect(tarjetas()).toHaveLength(8)
    expect(screen.getByText('8 entrenamientos')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  test('filtra por categoría y vuelve a mostrar todas', async () => {
    const { usuario } = renderizarApp('/')
    await screen.findByRole('link', { name: 'Circuito cardio' })

    await usuario.click(screen.getByRole('button', { name: 'Fuerza' }))
    expect(tarjetas().map((t) => t.textContent)).toEqual([
      'Fuerza tren superior',
      'Piernas y glúteos',
    ])
    expect(screen.getByText('2 entrenamientos')).toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Todas' }))
    expect(tarjetas()).toHaveLength(8)
  })

  test('aplica la categoría que viene en la URL', async () => {
    renderizarApp('/?categoria=core')
    expect(await screen.findByRole('link', { name: 'Core en 20 minutos' })).toBeInTheDocument()
    expect(tarjetas()).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Core' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('avisa cuando una categoría no tiene entrenamientos', async () => {
    renderizarApp('/?categoria=pilates')
    expect(
      await screen.findByText('No hay entrenamientos en esta categoría.'),
    ).toBeInTheDocument()
    expect(screen.getByText('0 entrenamientos')).toBeInTheDocument()
  })

  test('muestra el error de la API y se recupera al reintentar', async () => {
    servidor.use(
      http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    const { usuario } = renderizarApp('/')

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No pudimos cargar los entrenamientos')
    expect(alerta).toHaveTextContent('El servidor respondió con un error (500).')

    await usuario.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByRole('link', { name: 'Circuito cardio' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('navega al detalle al elegir un entrenamiento', async () => {
    const { usuario } = renderizarApp('/')
    await usuario.click(await screen.findByRole('link', { name: 'Yoga para principiantes' }))
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Yoga para principiantes' }),
    ).toBeInTheDocument()
  })
})
