import { describe, expect, test } from '@jest/globals'
import { http, HttpResponse } from 'msw'
import { servidor } from '../mocks/servidor.js'
import { ErrorApi, obtenerJson } from './cliente.js'

describe('obtenerJson', () => {
  test('devuelve el JSON de la API REST simulada', async () => {
    const entrenamientos = await obtenerJson('/api/entrenamientos')
    expect(entrenamientos).toHaveLength(8)
    expect(entrenamientos[0]).toEqual({
      id: '1',
      titulo: 'Circuito cardio',
      duracion: 30,
      categoria: 'cardio',
    })
  })

  test('lanza ErrorApi con estado 404 cuando el recurso no existe', async () => {
    const promesa = obtenerJson('/api/entrenamientos/99')
    await expect(promesa).rejects.toBeInstanceOf(ErrorApi)
    await expect(promesa).rejects.toMatchObject({
      estado: 404,
      message: 'No encontramos lo que buscabas.',
    })
  })

  test('incluye el código HTTP cuando el servidor falla', async () => {
    servidor.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 })))
    await expect(obtenerJson('/api/entrenamientos')).rejects.toMatchObject({
      estado: 500,
      message: 'El servidor respondió con un error (500).',
    })
  })

  test('lanza ErrorApi con estado 0 cuando no hay conexión', async () => {
    servidor.use(http.get('/api/entrenamientos', () => HttpResponse.error()))
    await expect(obtenerJson('/api/entrenamientos')).rejects.toMatchObject({
      estado: 0,
      message: 'No se pudo conectar con el servidor.',
    })
  })

  test('propaga la cancelación sin convertirla en ErrorApi', async () => {
    const controlador = new AbortController()
    controlador.abort()
    await expect(
      obtenerJson('/api/entrenamientos', { signal: controlador.signal }),
    ).rejects.toHaveProperty('name', 'AbortError')
  })
})
