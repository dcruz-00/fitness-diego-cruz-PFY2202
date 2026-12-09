import { Route, Routes } from 'react-router'
import Layout from './componentes/Layout.jsx'
import NoEncontrada from './paginas/NoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<h2 className="text-2xl font-bold">Entrenamientos</h2>} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
