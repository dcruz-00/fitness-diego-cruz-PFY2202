// Error con un mensaje listo para mostrar y el código HTTP (0 si no hubo respuesta).
export class ErrorApi extends Error {
  constructor(mensaje, estado) {
    super(mensaje)
    this.name = 'ErrorApi'
    this.estado = estado
  }
}

function mensajePorEstado(estado) {
  if (estado === 404) return 'No encontramos lo que buscabas.'
  return `El servidor respondió con un error (${estado}).`
}

// Hace una petición GET a la API REST y devuelve el JSON de la respuesta.
export async function obtenerJson(ruta, { signal } = {}) {
  let respuesta
  try {
    respuesta = await fetch(new URL(ruta, window.location.origin), {
      headers: { Accept: 'application/json' },
      signal,
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ErrorApi('No se pudo conectar con el servidor.', 0)
  }

  if (!respuesta.ok) {
    throw new ErrorApi(mensajePorEstado(respuesta.status), respuesta.status)
  }
  return respuesta.json()
}
