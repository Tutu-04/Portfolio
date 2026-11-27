import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { textos } from '../data/textos.js'
import { ruta } from '../utils/rutas.js'
import './Galeria.css'

function Galeria({ medios, actual, onCambiar }) {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const ampliarImagen = usePortfolioStore((estado) => estado.ampliarImagen)
  const t = textos[idioma].proyectos
  const medio = medios[actual]
  const descripcion = medio.descripcion[idioma]

  return (
    <div className="galeria">
      <div className="galeria-visor">
        {medio.tipo === 'video' ? (
          <video
            key={medio.src}
            className="galeria-medio galeria-video"
            src={ruta(medio.src)}
            poster={ruta(medio.poster)}
            aria-label={descripcion}
            controls
            preload="none"
            playsInline
          />
        ) : (
          <button
            key={medio.src}
            type="button"
            className="galeria-ampliar"
            aria-label={`${t.ampliar}: ${descripcion}`}
            onClick={() => ampliarImagen({ src: ruta(medio.src), alt: descripcion })}
          >
            <img className="galeria-medio" src={ruta(medio.src)} alt={descripcion} />
            <span className="galeria-lupa" aria-hidden="true">
              {t.ampliar}
            </span>
          </button>
        )}
        <span className="galeria-contador" aria-hidden="true">
          {actual + 1} / {medios.length}
        </span>
      </div>

      <p className="galeria-descripcion">{descripcion}</p>

      <ul className="galeria-miniaturas">
        {medios.map((item, indice) => (
          <li key={item.src}>
            <button
              type="button"
              className={indice === actual ? 'galeria-miniatura activa' : 'galeria-miniatura'}
              aria-label={item.descripcion[idioma]}
              aria-pressed={indice === actual}
              onClick={() => onCambiar(indice)}
            >
              <img src={ruta(item.miniatura)} alt="" loading="lazy" />
              {item.tipo === 'video' && <span className="galeria-play" aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Galeria
