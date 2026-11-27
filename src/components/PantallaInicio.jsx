import { useEffect } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { textos } from '../data/textos.js'
import { perfil } from '../data/perfil.js'
import { esControlDeFormulario } from '../utils/teclado.js'
import { IconoAuriculares } from './Iconos.jsx'
import './PantallaInicio.css'

const TECLAS_IGNORADAS = ['Tab', 'Shift', 'Control', 'Alt', 'Meta']

function PantallaInicio() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const iniciado = usePortfolioStore((estado) => estado.iniciado)
  const iniciar = usePortfolioStore((estado) => estado.iniciar)
  const cerrarPortada = usePortfolioStore((estado) => estado.cerrarPortada)
  const t = textos[idioma].portada

  useEffect(() => {
    document.title = textos[idioma].home.titulo
  }, [idioma])

  useEffect(() => {
    function manejarTecla(evento) {
      const esTeclaDeFuncion = /^F\d+$/.test(evento.key)
      const conModificador = evento.ctrlKey || evento.metaKey || evento.altKey
      if (TECLAS_IGNORADAS.includes(evento.key) || esTeclaDeFuncion || conModificador) return
      if (esControlDeFormulario(evento)) return
      iniciar()
    }

    window.addEventListener('keydown', manejarTecla)
    return () => window.removeEventListener('keydown', manejarTecla)
  }, [iniciar])

  function alTerminarAnimacion(evento) {
    if (iniciado && evento.target === evento.currentTarget) {
      cerrarPortada()
    }
  }

  return (
    <main
      className={iniciado ? 'portada saliendo' : 'portada'}
      onClick={iniciar}
      onAnimationEnd={alTerminarAnimacion}
    >
      <div className="portada-contenido">
        <span className="portada-etiqueta">{t.etiqueta}</span>
        <h1 className="portada-nombre">{perfil.nombre}</h1>
        <p className="portada-titulo">{perfil.titulo[idioma]}</p>
      </div>

      <p className="portada-presionar">
        <span className="con-teclado">{t.presionar}</span>
        <span className="con-toque">{t.tocar}</span>
      </p>

      <p className="portada-sonido">
        <IconoAuriculares />
        {t.sonido}
      </p>
    </main>
  )
}

export default PantallaInicio
