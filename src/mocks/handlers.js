import { delay, http, HttpResponse } from 'msw'
import { buscarEntrenamiento, entrenamientos, resumenEntrenamiento } from './datos.js'

// API REST simulada: listado y resumen de entrenamientos.
export const handlersRest = [
  http.get('/api/entrenamientos', async () => {
    await delay()
    return HttpResponse.json(entrenamientos.map(resumenEntrenamiento))
  }),

  http.get('/api/entrenamientos/:id', async ({ params }) => {
    await delay()
    const entrenamiento = buscarEntrenamiento(params.id)
    if (!entrenamiento) {
      return HttpResponse.json({ mensaje: 'Entrenamiento no encontrado' }, { status: 404 })
    }
    return HttpResponse.json(resumenEntrenamiento(entrenamiento))
  }),
]

export const handlers = [...handlersRest]
