import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'

// Se crea con una función para que cada prueba pueda usar un caché limpio.
export function crearClienteGraphql() {
  return new ApolloClient({
    link: new HttpLink({ uri: `${window.location.origin}/graphql` }),
    cache: new InMemoryCache(),
  })
}
