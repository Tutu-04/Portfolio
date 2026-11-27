import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { usePortfolioStore } from './store/usePortfolioStore.js'
import FondoVideo from './components/FondoVideo.jsx'
import Musica from './components/Musica.jsx'
import PantallaInicio from './components/PantallaInicio.jsx'
import PanelControl from './components/PanelControl.jsx'
import VisorImagen from './components/VisorImagen.jsx'
import Transicion from './components/Transicion.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SobreMi from './pages/SobreMi.jsx'
import Proyectos from './pages/Proyectos.jsx'
import Contacto from './pages/Contacto.jsx'

function App() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const portadaCerrada = usePortfolioStore((estado) => estado.portadaCerrada)
  const actualizarHora = usePortfolioStore((estado) => estado.actualizarHora)

  useEffect(() => {
    document.documentElement.lang = idioma
  }, [idioma])

  useEffect(() => {
    const intervalo = setInterval(actualizarHora, 30000)
    return () => clearInterval(intervalo)
  }, [actualizarHora])

  return (
    <>
      <FondoVideo />
      <Musica />

      {portadaCerrada ? (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<Layout />}>
            <Route path="/about" element={<SobreMi />} />
            <Route path="/projects" element={<Proyectos />} />
            <Route path="/contact" element={<Contacto />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <PantallaInicio />
      )}

      <PanelControl />
      <VisorImagen />
      <Transicion />
    </>
  )
}

export default App
