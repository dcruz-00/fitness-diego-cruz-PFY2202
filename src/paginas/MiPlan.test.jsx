// Integración: registrar entrenamientos en el plan y seguir el avance.
import { describe, expect, test } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import { CLAVE_PLAN } from '../plan/almacenamiento.js'
import { renderizarApp } from '../pruebas/renderizar.jsx'

const planGuardado = [
  { id: '3', titulo: 'Fuerza tren superior', duracion: 45, categoria: 'fuerza', completado: false },
  { id: '7', titulo: 'Core en 20 minutos', duracion: 20, categoria: 'core', completado: true },
]

function enlaceMiPlan() {
  return within(screen.getByRole('navigation', { name: 'Principal' })).getByRole('link', {
    name: /Mi plan/,
  })
}

describe('Mi plan', () => {
  test('invita a agregar entrenamientos cuando el plan está vacío', async () => {
    const { usuario } = renderizarApp('/plan')
    expect(screen.getByText('Aún no agregas entrenamientos a tu plan.')).toBeInTheDocument()
    expect(enlaceMiPlan()).toHaveTextContent('Mi plan 0')

    await usuario.click(screen.getByRole('link', { name: 'Ver entrenamientos' }))
    expect(await screen.findByRole('link', { name: 'Circuito cardio' })).toBeInTheDocument()
  })

  test('agrega y quita un entrenamiento desde su detalle', async () => {
    const { usuario } = renderizarApp('/entrenamientos/5')

    await usuario.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }))
    expect(screen.getByText('✓ Está en tu plan')).toBeInTheDocument()
    expect(enlaceMiPlan()).toHaveTextContent('Mi plan 1')

    await usuario.click(screen.getByRole('button', { name: 'Quitar de mi plan' }))
    expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeInTheDocument()
    expect(enlaceMiPlan()).toHaveTextContent('Mi plan 0')
  })

  test('muestra el entrenamiento agregado en Mi plan y lo guarda', async () => {
    const { usuario } = renderizarApp('/entrenamientos/5')
    await usuario.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }))
    await usuario.click(enlaceMiPlan())

    expect(screen.getByRole('heading', { level: 2, name: 'Mi plan' })).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Yoga para principiantes' })).not.toBeChecked()
    expect(screen.getByText('0 de 1 completados')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(CLAVE_PLAN))).toEqual([
      expect.objectContaining({ id: '5', completado: false }),
    ])
  })

  test('recupera el plan guardado y muestra el avance', () => {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify(planGuardado))
    renderizarApp('/plan')

    expect(screen.getByText('1 de 2 completados')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: '1 de 2 completados' })).toHaveAttribute(
      'aria-valuenow',
      '50',
    )
    expect(screen.getByRole('checkbox', { name: 'Core en 20 minutos' })).toBeChecked()
    expect(screen.getAllByRole('link', { name: 'Ver detalle' })).toHaveLength(2)
  })

  test('marca y desmarca entrenamientos como completados', async () => {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify(planGuardado))
    const { usuario } = renderizarApp('/plan')

    await usuario.click(screen.getByRole('checkbox', { name: 'Fuerza tren superior' }))
    expect(screen.getByText('2 de 2 completados')).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')

    await usuario.click(screen.getByRole('checkbox', { name: 'Core en 20 minutos' }))
    expect(screen.getByText('1 de 2 completados')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(CLAVE_PLAN)).map((item) => item.completado)).toEqual([
      true,
      false,
    ])
  })

  test('quita entrenamientos del plan hasta dejarlo vacío', async () => {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify(planGuardado))
    const { usuario } = renderizarApp('/plan')

    await usuario.click(screen.getByRole('button', { name: 'Quitar Fuerza tren superior del plan' }))
    expect(screen.queryByText('Fuerza tren superior')).not.toBeInTheDocument()
    expect(screen.getByText('1 de 1 completados')).toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Quitar Core en 20 minutos del plan' }))
    expect(screen.getByText('Aún no agregas entrenamientos a tu plan.')).toBeInTheDocument()
  })

  test('abre el detalle de un entrenamiento del plan', async () => {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify(planGuardado))
    const { usuario } = renderizarApp('/plan')

    await usuario.click(screen.getAllByRole('link', { name: 'Ver detalle' })[1])
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Core en 20 minutos' }),
    ).toBeInTheDocument()
    expect(screen.getByText('✓ Está en tu plan')).toBeInTheDocument()
  })
})
