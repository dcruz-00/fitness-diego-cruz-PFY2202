// Contrato de las APIs simuladas: lo que la app espera de cada endpoint.
import { describe, expect, test } from '@jest/globals'

async function consultarGraphql(id) {
  const respuesta = await fetch('http://localhost/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'DetalleEntrenamiento',
      query:
        'query DetalleEntrenamiento($id: ID!) { entrenamiento(id: $id) { id calorias ejercicios { nombre series repeticiones } } }',
      variables: { id },
    }),
  })
  return respuesta.json()
}

describe('API REST simulada', () => {
  test('el listado entrega solo título, duración y categoría', async () => {
    const respuesta = await fetch('http://localhost/api/entrenamientos')
    const entrenamientos = await respuesta.json()
    for (const entrenamiento of entrenamientos) {
      expect(Object.keys(entrenamiento).sort()).toEqual(['categoria', 'duracion', 'id', 'titulo'])
    }
  })

  test('responde 404 para un entrenamiento inexistente', async () => {
    const respuesta = await fetch('http://localhost/api/entrenamientos/99')
    expect(respuesta.status).toBe(404)
  })
})

describe('API GraphQL simulada', () => {
  test('entrega ejercicios, repeticiones y calorías', async () => {
    const { data } = await consultarGraphql('4')
    expect(data.entrenamiento).toMatchObject({ id: '4', calorias: 300 })
    expect(data.entrenamiento.ejercicios[0]).toMatchObject({
      nombre: 'Sentadillas',
      series: 4,
      repeticiones: 15,
    })
  })

  test('devuelve null para un entrenamiento inexistente', async () => {
    const { data } = await consultarGraphql('99')
    expect(data.entrenamiento).toBeNull()
  })
})
