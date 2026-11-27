import { useEffect, useState } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { proyectos } from '../data/proyectos.js'
import { opciones } from '../data/opciones.js'
import { perfil } from '../data/perfil.js'
import { textos } from '../data/textos.js'
import { esControlDeFormulario } from '../utils/teclado.js'
import TituloSeccion from '../components/TituloSeccion.jsx'
import ProyectoDetalle from '../components/ProyectoDetalle.jsx'
import './Proyectos.css'

const SECCION = opciones[1]

function Proyectos() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const indice = usePortfolioStore((estado) => estado.proyecto)
  const setProyecto = usePortfolioStore((estado) => estado.setProyecto)
  const imagenAmpliada = usePortfolioStore((estado) => estado.imagenAmpliada)
  const [medio, setMedio] = useState(0)
  const t = textos[idioma].proyectos
  const proyecto = proyectos[indice]

  useEffect(() => {
    document.title = `${SECCION.label[idioma]} | ${perfil.nombre}`
  }, [idioma])

  useEffect(() => {
    function manejarTecla(evento) {
      if (imagenAmpliada || esControlDeFormulario(evento)) return

      const cantidadMedios = proyectos[indice].medios.length

      if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
        evento.preventDefault()
        const paso = evento.key === 'ArrowDown' ? 1 : -1
        setProyecto((indice + paso + proyectos.length) % proyectos.length)
        setMedio(0)
      } else if (evento.key === 'ArrowRight' || evento.key === 'ArrowLeft') {
        evento.preventDefault()
        const paso = evento.key === 'ArrowRight' ? 1 : -1
        setMedio((medio + paso + cantidadMedios) % cantidadMedios)
      }
    }

    window.addEventListener('keydown', manejarTecla)
    return () => window.removeEventListener('keydown', manejarTecla)
  }, [indice, medio, imagenAmpliada, setProyecto])

  function elegirProyecto(nuevo) {
    setProyecto(nuevo)
    setMedio(0)
  }

  return (
    <section className="pagina pagina-ancha">
      <TituloSeccion etiqueta={SECCION.etiqueta} titulo={SECCION.label[idioma]} />

      <div className="proyectos">
        <div className="proyectos-lateral">
          <span className="proyectos-elegir">{t.elegir}</span>

          <ul className="proyectos-lista">
            {proyectos.map((item, numero) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={numero === indice ? 'proyecto-fila activa' : 'proyecto-fila'}
                  aria-pressed={numero === indice}
                  onClick={() => elegirProyecto(numero)}
                >
                  <span className="proyecto-fila-cursor" aria-hidden="true" />
                  <span className="proyecto-fila-numero">{String(numero + 1).padStart(2, '0')}</span>
                  <span className="proyecto-fila-textos">
                    <span className="proyecto-fila-tipo">{item.tipo[idioma]}</span>
                    <span className="proyecto-fila-nombre">{item.corto[idioma]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <p className="proyectos-ayuda">
            <span className="proyectos-ayuda-grupo">
              <kbd>↑</kbd>
              <kbd>↓</kbd>
              {t.cambiarProyecto}
            </span>
            <span className="proyectos-ayuda-grupo">
              <kbd>←</kbd>
              <kbd>→</kbd>
              {t.cambiarMedio}
            </span>
          </p>
        </div>

        <ProyectoDetalle
          key={proyecto.id}
          proyecto={proyecto}
          principal={indice === 0}
          medio={medio}
          onCambiarMedio={setMedio}
        />
      </div>
    </section>
  )
}

export default Proyectos
