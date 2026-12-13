import { http, HttpResponse } from 'msw'
import { apiGraphql } from './handlers.js'

// Inicia el service worker de MSW con las opciones de cada entorno.
export async function iniciarApiSimulada(
  worker,
  { baseUrl = '/', silencioso = false, exponerEnVentana = false } = {},
) {
  await worker.start({
    onUnhandledFrame: 'bypass',
    quiet: silencioso,
    serviceWorker: { url: `${baseUrl}mockServiceWorker.js` },
  })

  // Solo en desarrollo: Cypress usa window.msw para simular fallas de la API
  // sin agregar controles visibles a la interfaz.
  if (exponerEnVentana) {
    window.msw = { worker, http, HttpResponse, apiGraphql }
  }
}

// Monta la app aunque la API simulada no logre iniciar: en ese caso cada
// sección muestra su mensaje de error con la opción de reintentar.
export async function arrancarApp({ iniciarApi, montar }) {
  try {
    await iniciarApi()
  } catch (error) {
    console.error('No se pudo iniciar la API simulada:', error)
  } finally {
    montar()
  }
}
