import { Link } from 'react-router'
import EtiquetaCategoria from '../componentes/EtiquetaCategoria.jsx'
import { usePlan } from '../plan/contexto.js'
import { formatearDuracion } from '../utilidades/formato.js'

export default function MiPlan() {
  const { plan, quitar, alternarCompletado } = usePlan()

  if (plan.length === 0) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Mi plan</h2>
        <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center">
          <p className="text-slate-600">Aún no agregas entrenamientos a tu plan.</p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Ver entrenamientos
          </Link>
        </div>
      </section>
    )
  }

  const completados = plan.filter((item) => item.completado).length
  const porcentaje = Math.round((completados / plan.length) * 100)

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">Mi plan</h2>

      <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4">
        <p id="texto-avance" className="font-medium">
          {completados} de {plan.length} completados
        </p>
        <div
          role="progressbar"
          aria-labelledby="texto-avance"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={porcentaje}
          className="h-2 overflow-hidden rounded-full bg-slate-200"
        >
          <div className="h-full bg-emerald-600" style={{ width: `${porcentaje}%` }} />
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {plan.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={item.completado}
                onChange={() => alternarCompletado(item.id)}
                className="size-5 accent-emerald-600"
              />
              <span className={item.completado ? 'text-slate-500 line-through' : 'font-medium'}>
                {item.titulo}
              </span>
            </label>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <EtiquetaCategoria categoria={item.categoria} />
              <span className="text-slate-600">{formatearDuracion(item.duracion)}</span>
              <Link to={`/entrenamientos/${item.id}`} className="text-emerald-700 hover:underline">
                Ver detalle
              </Link>
              <button
                type="button"
                onClick={() => quitar(item.id)}
                aria-label={`Quitar ${item.titulo} del plan`}
                className="rounded-lg border border-slate-300 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-100"
              >
                Quitar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
