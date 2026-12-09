// Datos de ejemplo que comparten la API REST y la API GraphQL simuladas.
// La API REST entrega solo el resumen (título, duración y categoría);
// la API GraphQL entrega los ejercicios y las calorías de cada entrenamiento.
export const entrenamientos = [
  {
    id: '1',
    titulo: 'Circuito cardio',
    duracion: 30,
    categoria: 'cardio',
    calorias: 320,
    ejercicios: [
      { nombre: 'Burpees', series: 4, repeticiones: 10 },
      { nombre: 'Escaladores', series: 4, repeticiones: 20 },
      { nombre: 'Saltos de tijera', series: 4, repeticiones: 30 },
    ],
  },
  {
    id: '2',
    titulo: 'Cuerda y saltos',
    duracion: 20,
    categoria: 'cardio',
    calorias: 250,
    ejercicios: [
      { nombre: 'Saltos de cuerda', series: 5, repeticiones: 60 },
      { nombre: 'Saltos al cajón', series: 4, repeticiones: 10 },
      { nombre: 'Rodillas al pecho', series: 4, repeticiones: 20 },
    ],
  },
  {
    id: '3',
    titulo: 'Fuerza tren superior',
    duracion: 45,
    categoria: 'fuerza',
    calorias: 280,
    ejercicios: [
      { nombre: 'Flexiones de brazos', series: 4, repeticiones: 12 },
      { nombre: 'Remo con mancuerna', series: 4, repeticiones: 10 },
      { nombre: 'Press de hombros', series: 3, repeticiones: 12 },
      { nombre: 'Fondos en banco', series: 3, repeticiones: 15 },
    ],
  },
  {
    id: '4',
    titulo: 'Piernas y glúteos',
    duracion: 40,
    categoria: 'fuerza',
    calorias: 300,
    ejercicios: [
      { nombre: 'Sentadillas', series: 4, repeticiones: 15 },
      { nombre: 'Zancadas alternadas', series: 3, repeticiones: 12 },
      { nombre: 'Puente de glúteos', series: 3, repeticiones: 15 },
      { nombre: 'Elevación de talones', series: 3, repeticiones: 20 },
    ],
  },
  {
    id: '5',
    titulo: 'Yoga para principiantes',
    duracion: 35,
    categoria: 'flexibilidad',
    calorias: 140,
    ejercicios: [
      { nombre: 'Saludo al sol', series: 3, repeticiones: 5 },
      { nombre: 'Gato-vaca', series: 3, repeticiones: 10 },
      { nombre: 'Guerrero I por lado', series: 2, repeticiones: 5 },
    ],
  },
  {
    id: '6',
    titulo: 'Movilidad después de correr',
    duracion: 15,
    categoria: 'flexibilidad',
    calorias: 60,
    ejercicios: [
      { nombre: 'Estocada con giro de torso', series: 2, repeticiones: 8 },
      { nombre: 'Círculos de cadera', series: 2, repeticiones: 10 },
      { nombre: 'Balanceo de piernas', series: 2, repeticiones: 12 },
    ],
  },
  {
    id: '7',
    titulo: 'Core en 20 minutos',
    duracion: 20,
    categoria: 'core',
    calorias: 150,
    ejercicios: [
      { nombre: 'Crunch abdominal', series: 3, repeticiones: 20 },
      { nombre: 'Abdominales bicicleta', series: 3, repeticiones: 20 },
      { nombre: 'Elevación de piernas', series: 3, repeticiones: 12 },
    ],
  },
  {
    id: '8',
    titulo: 'Estabilidad del core',
    duracion: 25,
    categoria: 'core',
    calorias: 170,
    ejercicios: [
      { nombre: 'Plancha con toque de hombros', series: 3, repeticiones: 16 },
      { nombre: 'Bird dog', series: 3, repeticiones: 12 },
      { nombre: 'Dead bug', series: 3, repeticiones: 12 },
    ],
  },
]

export function resumenEntrenamiento({ id, titulo, duracion, categoria }) {
  return { id, titulo, duracion, categoria }
}

export function buscarEntrenamiento(id) {
  return entrenamientos.find((entrenamiento) => entrenamiento.id === id)
}
