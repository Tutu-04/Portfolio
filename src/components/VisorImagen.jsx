import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { textos } from '../data/textos.js'
import { IconoCerrar } from './Iconos.jsx'
import './VisorImagen.css'

function VisorImagen() {
  const imagen = usePortfolioStore((estado) => estado.imagenAmpliada)
  const cerrarImagen = usePortfolioStore((estado) => estado.cerrarImagen)
  const idioma = usePortfolioStore((estado) => estado.idioma)

  if (!imagen) return null

  return (
    <div className="visor" role="dialog" aria-modal="true" aria-label={imagen.alt} onClick={cerrarImagen}>
      <button
        type="button"
        className="visor-cerrar"
        aria-label={textos[idioma].proyectos.cerrar}
        onClick={cerrarImagen}
        autoFocus
      >
        <IconoCerrar />
      </button>
      <div className="visor-contenido">
        <img src={imagen.src} alt={imagen.alt} onClick={(evento) => evento.stopPropagation()} />
      </div>
    </div>
  )
}

export default VisorImagen
