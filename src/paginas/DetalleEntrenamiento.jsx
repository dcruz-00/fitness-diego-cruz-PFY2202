import { Link, useParams } from 'react-router'
import BotonPlan from '../componentes/BotonPlan.jsx'
import Cargando from '../componentes/Cargando.jsx'
import DetallesGraphql from '../componentes/DetallesGraphql.jsx'
import EtiquetaCategoria from '../componentes/EtiquetaCategoria.jsx'
import MensajeError from '../componentes/MensajeError.jsx'
import { usePeticion } from '../hooks/usePeticion.js'
import { formatearDuracion } from '../utilidades/formato.js'

export default function DetalleEntrenamiento() {
  const { id } = useParams()
  // Resumen desde la API REST; los ejercicios los carga DetallesGraphql.
  const { datos, cargando, error, reintentar } = usePeticion(`/api/entrenamientos/${id}`)

  let contenido
  if (cargando) {
    contenido = <Cargando texto="Cargando entrenamiento…" />
  } else if (error?.estado === 404) {
    contenido = (
      <MensajeError
        titulo="Entrenamiento no encontrado"
        mensaje="El entrenamiento que buscas no existe o fue eliminado."
      />
    )
  } else if (error) {
    contenido = (
      <MensajeError
        titulo="No pudimos cargar el entrenamiento"
        mensaje={error.message}
        alReintentar={reintentar}
      />
    )
  } else {
    contenido = (
      <article className="flex flex-col gap-6">
        <header className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold">{datos.titulo}</h2>
            <EtiquetaCategoria categoria={datos.categoria} />
          </div>
          <p className="text-slate-600">Duración: {formatearDuracion(datos.duracion)}</p>
          <BotonPlan entrenamiento={datos} />
        </header>
        <DetallesGraphql id={datos.id} />
      </article>
    )
  }

  return (
    <section className="flex flex-col gap-4">
      <Link to="/" className="w-fit text-sm text-emerald-700 hover:underline">
        ← Volver a entrenamientos
      </Link>
      {contenido}
    </section>
  )
}
