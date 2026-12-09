import { ApolloProvider } from '@apollo/client/react'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from '../App.jsx'
import { crearClienteGraphql } from '../graphql/cliente.js'
import ProveedorPlan from '../plan/ProveedorPlan.jsx'

// Renderiza la app completa en una ruta, con los mismos proveedores que main.jsx
// (un cliente de Apollo nuevo en cada prueba para no compartir caché).
export function renderizarApp(ruta = '/') {
  const usuario = userEvent.setup()
  const utils = render(
    <ApolloProvider client={crearClienteGraphql()}>
      <ProveedorPlan>
        <MemoryRouter initialEntries={[ruta]}>
          <App />
        </MemoryRouter>
      </ProveedorPlan>
    </ApolloProvider>,
  )
  return { usuario, ...utils }
}
