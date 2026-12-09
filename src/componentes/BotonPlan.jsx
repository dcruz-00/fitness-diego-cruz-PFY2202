import { usePlan } from '../plan/contexto.js'

export default function BotonPlan({ entrenamiento }) {
  const { estaEnPlan, agregar, quitar } = usePlan()

  if (estaEnPlan(entrenamiento.id)) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-emerald-700">✓ Está en tu plan</span>
        <button
          type="button"
          onClick={() => quitar(entrenamiento.id)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Quitar de mi plan
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => agregar(entrenamiento)}
      className="w-fit rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
    >
      Agregar a mi plan
    </button>
  )
}
