// Lógica del plan de entrenamientos como función pura (fácil de probar).
export function reductorPlan(plan, accion) {
  switch (accion.tipo) {
    case 'agregar': {
      const { id, titulo, duracion, categoria } = accion.entrenamiento
      if (plan.some((item) => item.id === id)) return plan
      return [...plan, { id, titulo, duracion, categoria, completado: false }]
    }
    case 'quitar':
      return plan.filter((item) => item.id !== accion.id)
    case 'alternarCompletado':
      return plan.map((item) =>
        item.id === accion.id ? { ...item, completado: !item.completado } : item,
      )
    default:
      throw new Error(`Acción desconocida: ${accion.tipo}`)
  }
}
