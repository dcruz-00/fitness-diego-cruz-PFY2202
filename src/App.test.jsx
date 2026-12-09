// Integración: rutas y navegación principal.
import { describe, expect, test } from '@jest/globals'
import { screen } from '@testing-library/react'
import { renderizarApp } from './pruebas/renderizar.jsx'

describe('App', () => {
  test('muestra el encabezado y la navegación principal', async () => {
    renderizarApp('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Pulso' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Entrenamientos' })).toHaveAttribute('aria-current', 'page')
    await screen.findByRole('link', { name: 'Circuito cardio' })
  })

  test('muestra una página de error para rutas desconocidas', async () => {
    const { usuario } = renderizarApp('/no-existe')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()

    await usuario.click(screen.getByRole('link', { name: 'Ver entrenamientos' }))
    expect(await screen.findByRole('link', { name: 'Circuito cardio' })).toBeInTheDocument()
  })
})
