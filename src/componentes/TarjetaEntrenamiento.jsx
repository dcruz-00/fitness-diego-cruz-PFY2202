import { Link } from 'react-router'
import { formatearDuracion } from '../utilidades/formato.js'
import EtiquetaCategoria from './EtiquetaCategoria.jsx'

export default function TarjetaEntrenamiento({ entrenamiento }) {
  const { id, titulo, duracion, categoria } = entrenamiento
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold">
          <Link to={`/entrenamientos/${id}`} className="hover:text-emerald-700 hover:underline">
            {titulo}
          </Link>
        </h3>
        <EtiquetaCategoria categoria={categoria} />
      </div>
      <p className="text-sm text-slate-600">Duración: {formatearDuracion(duracion)}</p>
    </li>
  )
}
