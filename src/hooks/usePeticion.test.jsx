import { describe, expect, jest, test } from '@jest/globals'
import { act, renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { servidor } from '../mocks/servidor.js'
import { usePeticion } from './usePeticion.js'

describe('usePeticion', () => {
  test('inicia cargando y luego entrega los datos', async () => {
    const { result } = renderHook(() => usePeticion('/api/entrenamientos/3'))
    expect(result.current).toMatchObject({ cargando: true, datos: null, error: null })

    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.datos).toMatchObject({ id: '3', titulo: 'Fuerza tren superior' })
    expect(result.current.error).toBeNull()
  })

  test('entrega el error cuando la API falla', async () => {
    servidor.use(
      http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 503 }), {
        once: true,
      }),
    )
    const { result } = renderHook(() => usePeticion('/api/entrenamientos'))

    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.datos).toBeNull()
    expect(result.current.error).toMatchObject({ estado: 503 })
  })

  test('reintentar vuelve a pedir los datos', async () => {
    servidor.use(
      http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    const { result } = renderHook(() => usePeticion('/api/entrenamientos'))
    await waitFor(() => expect(result.current.error).not.toBeNull())

    act(() => result.current.reintentar())
    expect(result.current.cargando).toBe(true)

    await waitFor(() => expect(result.current.datos).toHaveLength(8))
    expect(result.current.error).toBeNull()
  })

  test('vuelve a cargar cuando cambia la ruta', async () => {
    const { result, rerender } = renderHook(({ ruta }) => usePeticion(ruta), {
      initialProps: { ruta: '/api/entrenamientos/1' },
    })
    await waitFor(() => expect(result.current.datos?.id).toBe('1'))

    rerender({ ruta: '/api/entrenamientos/2' })
    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.datos?.id).toBe('2'))
  })

  test('cancela la petición pendiente al desmontar', async () => {
    const abortar = jest.spyOn(AbortController.prototype, 'abort')
    const { result, unmount } = renderHook(() => usePeticion('/api/entrenamientos'))
    expect(result.current.cargando).toBe(true)

    // Fetch y MSW también usan AbortController; basta con que el desmontaje lo llame.
    const llamadasAntes = abortar.mock.calls.length
    unmount()
    expect(abortar.mock.calls.length).toBeGreaterThan(llamadasAntes)
    // La petición cancelada se rechaza; el hook la ignora sin actualizar el estado.
    await act(() => new Promise((resolver) => setTimeout(resolver, 20)))
    abortar.mockRestore()
  })
})
