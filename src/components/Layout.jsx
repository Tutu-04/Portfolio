import { useEffect } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { opciones } from '../data/opciones.js'
import { textos } from '../data/textos.js'
import './Layout.css'

function Layout() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const irA = usePortfolioStore((estado) => estado.irA)
  const setSeleccionada = usePortfolioStore((estado) => estado.setSeleccionada)
  const setFondo = usePortfolioStore((estado) => estado.setFondo)
  const imagenAmpliada = usePortfolioStore((estado) => estado.imagenAmpliada)
  const cerrarImagen = usePortfolioStore((estado) => estado.cerrarImagen)
  const t = textos[idioma].layout

  useEffect(() => {
    setFondo('seccion')
  }, [setFondo])

  useEffect(() => {
    function manejarTecla(evento) {
      if (evento.key !== 'Escape') return

      if (imagenAmpliada) {
        cerrarImagen()
      } else {
        irA('/')
      }
    }

    window.addEventListener('keydown', manejarTecla)
    return () => window.removeEventListener('keydown', manejarTecla)
  }, [imagenAmpliada, cerrarImagen, irA])

  return (
    <div className="layout">
      <header className="layout-barra">
        <button type="button" className="layout-volver" onClick={() => irA('/')}>
          <kbd>Esc</kbd>
          <span>{t.menu}</span>
        </button>

        <nav className="layout-pestanas" aria-label={t.secciones}>
          {opciones.map((opcion, indice) => (
            <NavLink
              key={opcion.id}
              to={opcion.path}
              className={({ isActive }) => (isActive ? 'pestana activa' : 'pestana')}
              onClick={() => setSeleccionada(indice)}
            >
              {opcion.label[idioma]}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="layout-contenido">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
