import { useQuery } from '@apollo/client/react'
import { mensajeErrorGraphql } from '../graphql/errores.js'
import { DETALLE_ENTRENAMIENTO } from '../graphql/consultas.js'
import Cargando from './Cargando.jsx'
import ListaEjercicios from './ListaEjercicios.jsx'
import MensajeError from './MensajeError.jsx'

// Ejercicios, repeticiones y calorías del entrenamiento (API GraphQL).
export default function DetallesGraphql({ id }) {
  const { data, loading, error, refetch } = useQuery(DETALLE_ENTRENAMIENTO, {
    variables: { id },
  })

  if (loading) return <Cargando texto="Cargando ejercicios…" />

  if (error) {
    return (
      <MensajeError
        titulo="No pudimos cargar los ejercicios"
        mensaje={mensajeErrorGraphql(error)}
        alReintentar={() => refetch().catch(() => {})}
      />
    )
  }

  const detalle = data?.entrenamiento
  if (!detalle) {
    return <p className="text-slate-600">Este entrenamiento aún no tiene ejercicios registrados.</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="w-fit rounded-xl bg-emerald-50 px-4 py-3 text-emerald-900">
        Calorías estimadas: <strong>{detalle.calorias} kcal</strong>
      </p>
      <section aria-labelledby="titulo-ejercicios" className="flex flex-col gap-2">
        <h3 id="titulo-ejercicios" className="text-lg font-semibold">
          Ejercicios
        </h3>
        <ListaEjercicios ejercicios={detalle.ejercicios} />
      </section>
    </div>
  )
}
