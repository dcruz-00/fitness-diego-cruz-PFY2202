import { textoCantidad } from '../utilidades/formato.js'

export default function ListaEjercicios({ ejercicios }) {
  return (
    <ol className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {ejercicios.map((ejercicio, indice) => (
        <li
          key={ejercicio.nombre}
          className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="font-medium">
            {indice + 1}. {ejercicio.nombre}
          </span>
          <span className="text-sm text-slate-600">
            {textoCantidad(ejercicio.series, 'serie', 'series')} ×{' '}
            {textoCantidad(ejercicio.repeticiones, 'repetición', 'repeticiones')}
          </span>
        </li>
      ))}
    </ol>
  )
}
