import { describe, expect, test } from '@jest/globals'
import { formatearDuracion, nombreCategoria, textoCantidad } from './formato.js'

describe('formatearDuracion', () => {
  test('muestra solo minutos cuando dura menos de una hora', () => {
    expect(formatearDuracion(45)).toBe('45 min')
  })

  test('muestra horas exactas sin minutos', () => {
    expect(formatearDuracion(120)).toBe('2 h')
  })

  test('muestra horas y minutos cuando sobra tiempo', () => {
    expect(formatearDuracion(75)).toBe('1 h 15 min')
  })
})

describe('nombreCategoria', () => {
  test('traduce las categorías conocidas', () => {
    expect(nombreCategoria('fuerza')).toBe('Fuerza')
  })

  test('devuelve el valor original si la categoría no existe', () => {
    expect(nombreCategoria('pilates')).toBe('pilates')
  })
})

describe('textoCantidad', () => {
  test('usa singular para una unidad y plural para el resto', () => {
    expect(textoCantidad(1, 'serie', 'series')).toBe('1 serie')
    expect(textoCantidad(0, 'serie', 'series')).toBe('0 series')
    expect(textoCantidad(4, 'serie', 'series')).toBe('4 series')
  })
})
