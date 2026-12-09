import { useSearchParams } from 'react-router'
import Cargando from '../componentes/Cargando.jsx'
import FiltroCategoria from '../componentes/FiltroCategoria.jsx'
import MensajeError from '../componentes/MensajeError.jsx'
import TarjetaEntrenamiento from '../componentes/TarjetaEntrenamiento.jsx'
import { usePeticion } from '../hooks/usePeticion.js'
import { textoCantidad } from '../utilidades/formato.js'

export default function ListaEntrenamientos() {
  const { datos, cargando, error, reintentar } = usePeticion('/api/entrenamientos')
  // La categoría vive en la URL (?categoria=fuerza) para conservarla al volver.
  const [parametros, setParametros] = useSearchParams()
  const categoria = parametros.get('categoria') ?? ''

  function cambiarCategoria(valor) {
    setParametros(valor ? { categoria: valor } : {})
  }

  const visibles = (datos ?? []).filter((e) => !categoria || e.categoria === categoria)

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-2xl font-bold">Entrenamientos</h2>
        <p className="text-slate-600">Elige un entrenamiento para ver sus ejercicios.</p>
      </div>

      <FiltroCategoria valor={categoria} alCambiar={cambiarCategoria} />

      {cargando && <Cargando texto="Cargando entrenamientos…" />}

      {error && (
        <MensajeError
          titulo="No pudimos cargar los entrenamientos"
          mensaje={error.message}
          alReintentar={reintentar}
        />
      )}

      {datos && (
        <>
          <p className="text-sm text-slate-500">
            {textoCantidad(visibles.length, 'entrenamiento', 'entrenamientos')}
          </p>
          {visibles.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-600">
              No hay entrenamientos en esta categoría.
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibles.map((entrenamiento) => (
                <TarjetaEntrenamiento key={entrenamiento.id} entrenamiento={entrenamiento} />
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
