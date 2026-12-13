// Mensajes de error que comparten la API REST y la API GraphQL.
export const MENSAJE_SIN_CONEXION = 'No se pudo conectar con el servidor.'
export const MENSAJE_NO_ENCONTRADO = 'No encontramos lo que buscabas.'

export function mensajeErrorHttp(estado) {
  if (estado === 404) return MENSAJE_NO_ENCONTRADO
  return `El servidor respondió con un error (${estado}).`
}
