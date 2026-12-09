import { useEffect, useState } from 'react'
import { obtenerJson } from '../api/cliente.js'

// Carga una ruta de la API REST con useState y useEffect.
// El estado guarda la clave de la petición que respondió: si no coincide con
// la actual, la petición sigue en curso (así no hace falta un setState
// síncrono dentro del efecto).
export function usePeticion(ruta) {
  const [intento, setIntento] = useState(0)
  const [resultado, setResultado] = useState({ clave: null, datos: null, error: null })
  const clave = `${ruta}#${intento}`

  useEffect(() => {
    const controlador = new AbortController()
    obtenerJson(ruta, { signal: controlador.signal }).then(
      (datos) => setResultado({ clave, datos, error: null }),
      (error) => {
        if (!controlador.signal.aborted) setResultado({ clave, datos: null, error })
      },
    )
    return () => controlador.abort()
  }, [ruta, clave])

  const vigente = resultado.clave === clave
  return {
    cargando: !vigente,
    datos: vigente ? resultado.datos : null,
    error: vigente ? resultado.error : null,
    reintentar: () => setIntento((valor) => valor + 1),
  }
}
