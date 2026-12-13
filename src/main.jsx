import { ApolloProvider } from '@apollo/client/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { crearClienteGraphql } from './graphql/cliente.js'
import { arrancarApp, iniciarApiSimulada } from './mocks/arranque.js'
import ProveedorPlan from './plan/ProveedorPlan.jsx'
import './index.css'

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

// MSW se inicia antes de montar la app para que las primeras peticiones
// ya lleguen a la API simulada.
arrancarApp({
  iniciarApi: async () => {
    const { worker } = await import('./mocks/browser.js')
    await iniciarApiSimulada(worker, {
      baseUrl: import.meta.env.BASE_URL,
      silencioso: import.meta.env.PROD,
      exponerEnVentana: import.meta.env.DEV,
    })
  },
  montar: montarApp,
})
