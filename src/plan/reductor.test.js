import { describe, expect, test } from '@jest/globals'
import { reductorPlan } from './reductor.js'

const yoga = { id: '5', titulo: 'Yoga para principiantes', duracion: 35, categoria: 'flexibilidad' }
const core = { id: '7', titulo: 'Core en 20 minutos', duracion: 20, categoria: 'core' }

describe('reductorPlan', () => {
  test('agrega un entrenamiento como pendiente', () => {
    expect(reductorPlan([], { tipo: 'agregar', entrenamiento: yoga })).toEqual([
      { ...yoga, completado: false },
    ])
  })

  test('guarda solo los datos del resumen', () => {
    const conExtras = { ...yoga, calorias: 140, ejercicios: [] }
    const [item] = reductorPlan([], { tipo: 'agregar', entrenamiento: conExtras })
    expect(item).not.toHaveProperty('calorias')
    expect(item).not.toHaveProperty('ejercicios')
  })

  test('no duplica un entrenamiento que ya está en el plan', () => {
    const plan = [{ ...yoga, completado: true }]
    expect(reductorPlan(plan, { tipo: 'agregar', entrenamiento: yoga })).toBe(plan)
  })

  test('quita un entrenamiento por id', () => {
    const plan = [
      { ...yoga, completado: false },
      { ...core, completado: false },
    ]
    expect(reductorPlan(plan, { tipo: 'quitar', id: '5' })).toEqual([{ ...core, completado: false }])
  })

  test('alterna el estado completado solo del entrenamiento indicado', () => {
    const plan = [
      { ...yoga, completado: false },
      { ...core, completado: false },
    ]
    const marcado = reductorPlan(plan, { tipo: 'alternarCompletado', id: '7' })
    expect(marcado.map((item) => item.completado)).toEqual([false, true])
    const desmarcado = reductorPlan(marcado, { tipo: 'alternarCompletado', id: '7' })
    expect(desmarcado.map((item) => item.completado)).toEqual([false, false])
  })

  test('rechaza acciones desconocidas', () => {
    expect(() => reductorPlan([], { tipo: 'borrarTodo' })).toThrow('Acción desconocida: borrarTodo')
  })
})
