// Arranque de la API simulada en el navegador, con un worker de prueba.
import { afterEach, describe, expect, jest, test } from '@jest/globals'
import { arrancarApp, iniciarApiSimulada } from './arranque.js'

function crearWorkerFalso() {
  return { start: jest.fn(() => Promise.resolve()) }
}

afterEach(() => {
  delete window.msw
  jest.restoreAllMocks()
})

describe('iniciarApiSimulada', () => {
  test('inicia el worker con la ruta del service worker y el modo silencioso', async () => {
    const worker = crearWorkerFalso()
    await iniciarApiSimulada(worker, { baseUrl: '/app/', silencioso: true })

    expect(worker.start).toHaveBeenCalledWith({
      onUnhandledFrame: 'bypass',
      quiet: true,
      serviceWorker: { url: '/app/mockServiceWorker.js' },
    })
  })

  test('usa la raíz del sitio y muestra los mensajes de MSW por defecto', async () => {
    const worker = crearWorkerFalso()
    await iniciarApiSimulada(worker)

    expect(worker.start).toHaveBeenCalledWith(
      expect.objectContaining({ quiet: false, serviceWorker: { url: '/mockServiceWorker.js' } }),
    )
    expect(window.msw).toBeUndefined()
  })

  test('expone MSW en window solo cuando se pide (desarrollo)', async () => {
    const worker = crearWorkerFalso()
    await iniciarApiSimulada(worker, { exponerEnVentana: true })

    expect(window.msw.worker).toBe(worker)
    expect(window.msw).toHaveProperty('http')
    expect(window.msw).toHaveProperty('HttpResponse')
    expect(window.msw).toHaveProperty('apiGraphql')
  })
})

describe('arrancarApp', () => {
  test('monta la app después de iniciar la API simulada', async () => {
    const orden = []
    await arrancarApp({
      iniciarApi: async () => orden.push('api'),
      montar: () => orden.push('app'),
    })
    expect(orden).toEqual(['api', 'app'])
  })

  test('monta la app y registra el error si la API simulada no inicia', async () => {
    const consola = jest.spyOn(console, 'error').mockImplementation(() => {})
    const montar = jest.fn()
    const error = new Error('Service workers no disponibles')

    await arrancarApp({ iniciarApi: () => Promise.reject(error), montar })

    expect(montar).toHaveBeenCalledTimes(1)
    expect(consola).toHaveBeenCalledWith('No se pudo iniciar la API simulada:', error)
  })
})
