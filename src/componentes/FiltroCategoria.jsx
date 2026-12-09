import { CATEGORIAS } from '../utilidades/formato.js'

const OPCIONES = [{ valor: '', nombre: 'Todas' }].concat(
  Object.entries(CATEGORIAS).map(([valor, { nombre }]) => ({ valor, nombre })),
)

export default function FiltroCategoria({ valor, alCambiar }) {
  return (
    <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
      {OPCIONES.map((opcion) => {
        const activa = opcion.valor === valor
        return (
          <button
            key={opcion.valor || 'todas'}
            type="button"
            aria-pressed={activa}
            onClick={() => alCambiar(opcion.valor)}
            className={`rounded-full border px-3 py-1 text-sm font-medium ${
              activa
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-600'
            }`}
          >
            {opcion.nombre}
          </button>
        )
      })}
    </div>
  )
}
