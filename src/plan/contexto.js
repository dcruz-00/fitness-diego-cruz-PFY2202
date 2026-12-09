import { createContext, useContext } from 'react'

export const ContextoPlan = createContext(null)

export function usePlan() {
  const contexto = useContext(ContextoPlan)
  if (!contexto) throw new Error('usePlan debe usarse dentro de <ProveedorPlan>')
  return contexto
}
