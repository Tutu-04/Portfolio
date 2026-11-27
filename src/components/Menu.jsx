import { useEffect } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { opciones } from '../data/opciones.js'
import { textos } from '../data/textos.js'
import { esControlDeFormulario } from '../utils/teclado.js'
import MenuItem from './MenuItem.jsx'
import './Menu.css'

function Menu() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const seleccionada = usePortfolioStore((estado) => estado.seleccionada)
  const setSeleccionada = usePortfolioStore((estado) => estado.setSeleccionada)
  const fase = usePortfolioStore((estado) => estado.fase)
  const irA = usePortfolioStore((estado) => estado.irA)

  useEffect(() => {
    function manejarTecla(evento) {
      if (esControlDeFormulario(evento)) return

      if (evento.key === 'ArrowDown') {
        evento.preventDefault()
        setSeleccionada((seleccionada + 1) % opciones.length)
      } else if (evento.key === 'ArrowUp') {
        evento.preventDefault()
        setSeleccionada((seleccionada - 1 + opciones.length) % opciones.length)
      } else if (evento.key === 'Enter') {
        evento.preventDefault()
        irA(opciones[seleccionada].path)
      }
    }

    window.addEventListener('keydown', manejarTecla)
    return () => window.removeEventListener('keydown', manejarTecla)
  }, [seleccionada, setSeleccionada, irA])

  return (
    <nav className={fase === 'cubrir' ? 'menu saliendo' : 'menu'} aria-label={textos[idioma].home.menu}>
      {opciones.map((opcion, indice) => (
        <MenuItem
          key={opcion.id}
          etiqueta={opcion.etiqueta}
          texto={opcion.label[idioma]}
          indice={indice}
          activa={indice === seleccionada}
          onSeleccionar={() => setSeleccionada(indice)}
          onElegir={() => irA(opcion.path)}
        />
      ))}
    </nav>
  )
}

export default Menu
