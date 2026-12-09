import { ApolloProvider } from '@apollo/client/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { crearClienteGraphql } from './graphql/cliente.js'
import ProveedorPlan from './plan/ProveedorPlan.jsx'
import './index.css'

// Inicia MSW antes de montar la app para que las primeras peticiones
// ya lleguen a la API simulada.
async function iniciarApiSimulada() {
  const { worker } = await import('./mocks/browser.js')
  await worker.start({
    onUnhandledFrame: 'bypass',
    quiet: import.meta.env.PROD,
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  })
}

function montarApp() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={crearClienteGraphql()}>
        <ProveedorPlan>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ProveedorPlan>
      </ApolloProvider>
    </StrictMode>,
  )
}

iniciarApiSimulada()
  .catch((error) => console.error('No se pudo iniciar la API simulada:', error))
  .finally(montarApp)
