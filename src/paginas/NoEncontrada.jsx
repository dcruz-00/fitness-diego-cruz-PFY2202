import { Link } from 'react-router'

export default function NoEncontrada() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 text-center">
      <h2 className="text-2xl font-bold">Página no encontrada</h2>
      <p className="mt-2 text-slate-600">La dirección que abriste no existe.</p>
      <Link
        to="/"
        className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
      >
        Ver entrenamientos
      </Link>
    </section>
  )
}
