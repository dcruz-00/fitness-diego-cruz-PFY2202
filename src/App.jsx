import { Route, Routes } from 'react-router'
import Layout from './componentes/Layout.jsx'
import ListaEntrenamientos from './paginas/ListaEntrenamientos.jsx'
import NoEncontrada from './paginas/NoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ListaEntrenamientos />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
