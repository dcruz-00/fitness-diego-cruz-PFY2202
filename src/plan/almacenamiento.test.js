import { afterEach, describe, expect, jest, test } from '@jest/globals'
import { CLAVE_PLAN, guardarPlan, leerPlan } from './almacenamiento.js'

const item = {
  id: '3',
  titulo: 'Fuerza tren superior',
  duracion: 45,
  categoria: 'fuerza',
  completado: false,
}

afterEach(() => jest.restoreAllMocks())

describe('leerPlan', () => {
  test('parte con un plan vacío si no hay nada guardado', () => {
    expect(leerPlan()).toEqual([])
  })

  test('recupera el plan guardado', () => {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify([item]))
    expect(leerPlan()).toEqual([item])
  })

  test('descarta los elementos con una estructura inválida', () => {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify([item, { id: 4 }, null, 'texto']))
    expect(leerPlan()).toEqual([item])
  })

  test('ignora un valor guardado que no es una lista', () => {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify({ id: '3' }))
    expect(leerPlan()).toEqual([])
  })

  test('ignora un JSON dañado', () => {
    localStorage.setItem(CLAVE_PLAN, '{no es json')
    expect(leerPlan()).toEqual([])
  })
})

describe('guardarPlan', () => {
  test('guarda el plan como JSON', () => {
    guardarPlan([item])
    expect(JSON.parse(localStorage.getItem(CLAVE_PLAN))).toEqual([item])
  })

  test('no rompe la app si el almacenamiento falla', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    expect(() => guardarPlan([item])).not.toThrow()
  })
})
