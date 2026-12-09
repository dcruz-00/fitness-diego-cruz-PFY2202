import { Route, Routes } from 'react-router'
import Layout from './componentes/Layout.jsx'
import DetalleEntrenamiento from './paginas/DetalleEntrenamiento.jsx'
import ListaEntrenamientos from './paginas/ListaEntrenamientos.jsx'
import MiPlan from './paginas/MiPlan.jsx'
import NoEncontrada from './paginas/NoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ListaEntrenamientos />} />
        <Route path="entrenamientos/:id" element={<DetalleEntrenamiento />} />
        <Route path="plan" element={<MiPlan />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
