import { CombinedGraphQLErrors, ServerError } from '@apollo/client'
import { MENSAJE_SIN_CONEXION, mensajeErrorHttp } from '../api/mensajes.js'

// Traduce los errores de Apollo Client con los mismos mensajes que la API REST.
export function mensajeErrorGraphql(error) {
  if (CombinedGraphQLErrors.is(error)) {
    return error.errors[0]?.message ?? 'La API GraphQL devolvió un error.'
  }
  if (ServerError.is(error)) return mensajeErrorHttp(error.statusCode)
  return MENSAJE_SIN_CONEXION
}
