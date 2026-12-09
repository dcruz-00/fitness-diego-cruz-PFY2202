import { NavLink, Outlet } from 'react-router'

function claseEnlace({ isActive }) {
  const base = 'rounded-lg px-3 py-2 text-sm font-medium transition-colors'
  return isActive
    ? `${base} bg-emerald-600 text-white`
    : `${base} text-slate-700 hover:bg-emerald-50`
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-emerald-700">Pulso</h1>
            <p className="text-sm text-slate-500">Seguimiento de entrenamientos</p>
          </div>
          <nav aria-label="Principal" className="flex gap-2">
            <NavLink to="/" end className={claseEnlace}>
              Entrenamientos
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        Datos simulados con MSW · Desarrollo Frontend II (PFY2202)
      </footer>
    </div>
  )
}
