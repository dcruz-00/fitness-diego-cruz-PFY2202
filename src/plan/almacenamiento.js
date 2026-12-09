export const CLAVE_PLAN = 'pulso:plan'

function esItemValido(item) {
  return (
    typeof item?.id === 'string' &&
    typeof item.titulo === 'string' &&
    typeof item.duracion === 'number' &&
    typeof item.categoria === 'string' &&
    typeof item.completado === 'boolean'
  )
}

// Lee el plan guardado; si no existe o está dañado, parte con un plan vacío.
export function leerPlan() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_PLAN))
    return Array.isArray(guardado) ? guardado.filter(esItemValido) : []
  } catch {
    return []
  }
}

export function guardarPlan(plan) {
  try {
    localStorage.setItem(CLAVE_PLAN, JSON.stringify(plan))
  } catch {
    // Sin almacenamiento disponible (por ejemplo, cuota llena): el plan sigue en memoria.
  }
}
