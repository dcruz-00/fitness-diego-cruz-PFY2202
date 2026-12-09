import { useEffect, useMemo, useReducer } from 'react'
import { guardarPlan, leerPlan } from './almacenamiento.js'
import { ContextoPlan } from './contexto.js'
import { reductorPlan } from './reductor.js'

export default function ProveedorPlan({ children }) {
  const [plan, despachar] = useReducer(reductorPlan, undefined, leerPlan)

  // Cada cambio del plan se guarda para conservarlo al recargar la página.
  useEffect(() => {
    guardarPlan(plan)
  }, [plan])

  const valor = useMemo(
    () => ({
      plan,
      estaEnPlan: (id) => plan.some((item) => item.id === id),
      agregar: (entrenamiento) => despachar({ tipo: 'agregar', entrenamiento }),
      quitar: (id) => despachar({ tipo: 'quitar', id }),
      alternarCompletado: (id) => despachar({ tipo: 'alternarCompletado', id }),
    }),
    [plan],
  )

  return <ContextoPlan value={valor}>{children}</ContextoPlan>
}
