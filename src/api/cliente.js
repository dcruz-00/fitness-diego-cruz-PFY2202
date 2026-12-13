import { MENSAJE_SIN_CONEXION, mensajeErrorHttp } from './mensajes.js'

// Error con un mensaje listo para mostrar y el código HTTP (0 si no hubo respuesta).
export class ErrorApi extends Error {
  constructor(mensaje, estado) {
    super(mensaje)
    this.name = 'ErrorApi'
    this.estado = estado
  }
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
    throw new ErrorApi(MENSAJE_SIN_CONEXION, 0)
  }

  if (!respuesta.ok) {
    throw new ErrorApi(mensajeErrorHttp(respuesta.status), respuesta.status)
  }
  return respuesta.json()
}
