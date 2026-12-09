import { delay, http, HttpResponse } from 'msw'
import { graphql } from 'msw/graphql'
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

// API GraphQL simulada: detalle con ejercicios, repeticiones y calorías.
export const apiGraphql = graphql.link('/graphql')

export const handlersGraphql = [
  apiGraphql.query('DetalleEntrenamiento', async ({ variables }) => {
    await delay()
    const entrenamiento = buscarEntrenamiento(variables.id)
    return HttpResponse.json({
      data: {
        entrenamiento: entrenamiento
          ? {
              __typename: 'Entrenamiento',
              id: entrenamiento.id,
              calorias: entrenamiento.calorias,
              ejercicios: entrenamiento.ejercicios.map((ejercicio) => ({
                __typename: 'Ejercicio',
                ...ejercicio,
              })),
            }
          : null,
      },
    })
  }),
]

export const handlers = [...handlersRest, ...handlersGraphql]
