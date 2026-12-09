import { CATEGORIAS, nombreCategoria } from '../utilidades/formato.js'

export default function EtiquetaCategoria({ categoria }) {
  const clases = CATEGORIAS[categoria]?.clases ?? 'bg-slate-100 text-slate-700'
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${clases}`}>
      {nombreCategoria(categoria)}
    </span>
  )
}
