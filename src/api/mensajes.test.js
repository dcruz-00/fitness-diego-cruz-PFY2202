import { describe, expect, test } from '@jest/globals'
import { MENSAJE_NO_ENCONTRADO, mensajeErrorHttp } from './mensajes.js'

describe('mensajeErrorHttp', () => {
  test('usa un mensaje propio para el 404', () => {
    expect(mensajeErrorHttp(404)).toBe(MENSAJE_NO_ENCONTRADO)
  })

  test('incluye el código HTTP en los demás errores', () => {
    expect(mensajeErrorHttp(503)).toBe('El servidor respondió con un error (503).')
  })
})
