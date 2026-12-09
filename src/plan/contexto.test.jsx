import { afterEach, describe, expect, jest, test } from '@jest/globals'
import { renderHook } from '@testing-library/react'
import { usePlan } from './contexto.js'

afterEach(() => jest.restoreAllMocks())

describe('usePlan', () => {
  test('avisa si se usa fuera de ProveedorPlan', () => {
    // React registra el error en consola; se silencia para no ensuciar la salida.
    jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => usePlan())).toThrow(
      'usePlan debe usarse dentro de <ProveedorPlan>',
    )
  })
})
