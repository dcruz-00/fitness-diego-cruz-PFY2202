export default function Cargando({ texto }) {
  return (
    <p role="status" className="flex items-center gap-2 py-6 text-slate-600">
      <span
        aria-hidden="true"
        className="size-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent"
      />
      {texto}
    </p>
  )
}
