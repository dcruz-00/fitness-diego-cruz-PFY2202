export default function MensajeError({ titulo, mensaje, alReintentar }) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-900">
      <p className="font-semibold">{titulo}</p>
      <p className="mt-1 text-sm">{mensaje}</p>
      {alReintentar && (
        <button
          type="button"
          onClick={alReintentar}
          className="mt-3 rounded-lg bg-red-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800"
        >
          Reintentar
        </button>
      )}
    </div>
  )
}
