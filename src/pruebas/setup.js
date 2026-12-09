import '@testing-library/jest-dom/jest-globals'
import { afterAll, afterEach, beforeAll } from '@jest/globals'
import { configure } from '@testing-library/react'
import { createServer } from 'node:http'
import { servidor } from '../mocks/servidor.js'

// La primera petición de cada proceso de Jest hace que undici (el fetch de Node)
// prepare su parser HTTP. Si eso ocurre con MSW activo, el interceptor a veces
// deja pasar la petición a la red real y la prueba falla al azar. Por eso se
// hace una petición real a un servidor local antes de activar MSW.
async function precalentarFetch() {
  const servidorLocal = createServer((_peticion, respuesta) => respuesta.end('ok'))
  await new Promise((resolver) => servidorLocal.listen(0, '127.0.0.1', resolver))
  const { port } = servidorLocal.address()
  await fetch(`http://127.0.0.1:${port}/`).then((respuesta) => respuesta.text())
  await new Promise((resolver) => servidorLocal.close(resolver))
}

// Margen para findBy/waitFor en equipos lentos (por defecto es 1 s).
configure({ asyncUtilTimeout: 3000 })

// Peticiones en curso: Apollo no cancela sus consultas al desmontar, y una
// petición atrasada podría usar los handlers de la prueba siguiente.
const pendientes = new Set()
servidor.events.on('request:start', ({ requestId }) => pendientes.add(requestId))
servidor.events.on('request:end', ({ requestId }) => pendientes.delete(requestId))

async function esperarPeticionesPendientes(limiteMs = 1000) {
  const inicio = Date.now()
  while (pendientes.size > 0 && Date.now() - inicio < limiteMs) {
    await new Promise((resolver) => setTimeout(resolver, 5))
  }
}

beforeAll(async () => {
  await precalentarFetch()
  // Cualquier petición sin handler hace fallar la prueba.
  servidor.listen({ onUnhandledFrame: 'error' })
})

// React Testing Library desmonta los componentes después de cada prueba;
// luego se espera a la red y se reinicia el estado compartido.
afterEach(async () => {
  await esperarPeticionesPendientes()
  servidor.resetHandlers()
  localStorage.clear()
})

afterAll(() => servidor.close())
