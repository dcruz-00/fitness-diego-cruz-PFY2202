export const CATEGORIAS = {
  cardio: { nombre: 'Cardio', clases: 'bg-rose-100 text-rose-800' },
  fuerza: { nombre: 'Fuerza', clases: 'bg-amber-100 text-amber-800' },
  flexibilidad: { nombre: 'Flexibilidad', clases: 'bg-sky-100 text-sky-800' },
  core: { nombre: 'Core', clases: 'bg-violet-100 text-violet-800' },
}

export function nombreCategoria(categoria) {
  return CATEGORIAS[categoria]?.nombre ?? categoria
}

export function formatearDuracion(minutos) {
  if (minutos < 60) return `${minutos} min`
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  return resto === 0 ? `${horas} h` : `${horas} h ${resto} min`
}

export function textoCantidad(cantidad, singular, plural) {
  return `${cantidad} ${cantidad === 1 ? singular : plural}`
}
