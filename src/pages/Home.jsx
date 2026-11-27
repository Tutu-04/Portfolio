import { useEffect } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { perfil } from '../data/perfil.js'
import { textos } from '../data/textos.js'
import Menu from '../components/Menu.jsx'
import Calendario from '../components/Calendario.jsx'
import './Home.css'

function Home() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const setFondo = usePortfolioStore((estado) => estado.setFondo)
  const t = textos[idioma].home

  useEffect(() => {
    setFondo('menu')
  }, [setFondo])

  useEffect(() => {
    document.title = t.titulo
  }, [t])

  return (
    <main className="home">
      <Calendario />

      <Menu />

      <div className="home-firma">
        <span className="home-nombre">{perfil.nombre}</span>
        <span className="home-titulo">{perfil.titulo[idioma]}</span>
      </div>

      <p className="home-ayuda">
        <kbd>↑</kbd>
        <kbd>↓</kbd>
        <span>{t.mover}</span>
        <kbd>Enter</kbd>
        <span>{t.entrar}</span>
      </p>
    </main>
  )
}

export default Home
