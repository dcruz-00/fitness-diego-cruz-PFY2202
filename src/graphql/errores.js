import { CombinedGraphQLErrors, ServerError } from '@apollo/client'

// Traduce los errores de Apollo Client a un mensaje para el usuario.
export function mensajeErrorGraphql(error) {
  if (CombinedGraphQLErrors.is(error)) {
    return error.errors[0]?.message ?? 'La API GraphQL devolvió un error.'
  }
  if (ServerError.is(error)) {
    return `El servidor respondió con un error (${error.statusCode}).`
  }
  return 'No se pudo conectar con el servidor.'
}
