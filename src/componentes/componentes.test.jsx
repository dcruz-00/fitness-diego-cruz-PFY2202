// Pruebas de componentes de presentación aislados (sin llamadas a la API).
import { describe, expect, jest, test } from '@jest/globals'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import EtiquetaCategoria from './EtiquetaCategoria.jsx'
import FiltroCategoria from './FiltroCategoria.jsx'
import ListaEjercicios from './ListaEjercicios.jsx'
import MensajeError from './MensajeError.jsx'
import TarjetaEntrenamiento from './TarjetaEntrenamiento.jsx'

describe('TarjetaEntrenamiento', () => {
  test('muestra título, duración y categoría con enlace al detalle', () => {
    render(
      <MemoryRouter>
        <ul>
          <TarjetaEntrenamiento
            entrenamiento={{ id: '4', titulo: 'Piernas y glúteos', duracion: 40, categoria: 'fuerza' }}
          />
        </ul>
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Piernas y glúteos' })).toHaveAttribute(
      'href',
      '/entrenamientos/4',
    )
    expect(screen.getByText('Duración: 40 min')).toBeInTheDocument()
    expect(screen.getByText('Fuerza')).toBeInTheDocument()
  })
})

describe('EtiquetaCategoria', () => {
  test('muestra el valor original cuando la categoría no es conocida', () => {
    render(<EtiquetaCategoria categoria="pilates" />)
    expect(screen.getByText('pilates')).toHaveClass('bg-slate-100')
  })
})

describe('FiltroCategoria', () => {
  test('marca como presionada la categoría activa', () => {
    render(<FiltroCategoria valor="cardio" alCambiar={() => {}} />)
    expect(screen.getByRole('button', { name: 'Cardio' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Todas' })).toHaveAttribute('aria-pressed', 'false')
  })

  test('avisa la categoría elegida, con cadena vacía para "Todas"', async () => {
    const usuario = userEvent.setup()
    const alCambiar = jest.fn()
    render(<FiltroCategoria valor="cardio" alCambiar={alCambiar} />)

    await usuario.click(screen.getByRole('button', { name: 'Flexibilidad' }))
    await usuario.click(screen.getByRole('button', { name: 'Todas' }))

    expect(alCambiar.mock.calls).toEqual([['flexibilidad'], ['']])
  })
})

describe('ListaEjercicios', () => {
  test('lista los ejercicios en orden con series y repeticiones', () => {
    render(
      <ListaEjercicios
        ejercicios={[
          { nombre: 'Sentadillas', series: 4, repeticiones: 15 },
          { nombre: 'Plancha', series: 1, repeticiones: 1 },
        ]}
      />,
    )
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(within(items[0]).getByText('1. Sentadillas')).toBeInTheDocument()
    expect(items[0]).toHaveTextContent('4 series × 15 repeticiones')
    expect(items[1]).toHaveTextContent('1 serie × 1 repetición')
  })
})

describe('MensajeError', () => {
  test('muestra título y mensaje sin botón cuando no se puede reintentar', () => {
    render(<MensajeError titulo="Algo falló" mensaje="Detalle del error" />)
    const alerta = screen.getByRole('alert')
    expect(alerta).toHaveTextContent('Algo falló')
    expect(alerta).toHaveTextContent('Detalle del error')
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
  })

  test('llama a alReintentar al presionar el botón', async () => {
    const usuario = userEvent.setup()
    const alReintentar = jest.fn()
    render(<MensajeError titulo="Algo falló" mensaje="Detalle" alReintentar={alReintentar} />)

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(alReintentar).toHaveBeenCalledTimes(1)
  })
})
