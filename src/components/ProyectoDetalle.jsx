import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { textos } from '../data/textos.js'
import Galeria from './Galeria.jsx'
import { IconoCandado, IconoGithub } from './Iconos.jsx'
import './ProyectoDetalle.css'

function ProyectoDetalle({ proyecto, principal, medio, onCambiarMedio }) {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const t = textos[idioma].proyectos

  return (
    <article className="panel proyecto-detalle">
      <Galeria medios={proyecto.medios} actual={medio} onCambiar={onCambiarMedio} />

      <div className="proyecto-etiquetas">
        {principal && <span className="etiqueta etiqueta-rosa">{t.principal}</span>}
        <span className="etiqueta etiqueta-celeste">{proyecto.tipo[idioma]}</span>
        <span className="etiqueta">{proyecto.estado[idioma]}</span>
      </div>

      <h2 className="proyecto-titulo">{proyecto.titulo[idioma]}</h2>

      {proyecto.descripcion[idioma].map((parrafo, indice) => (
        <p key={indice} className="proyecto-texto">
          {parrafo}
        </p>
      ))}

      <div>
        <h3 className="panel-titulo">{t.destacado}</h3>
        <ul className="proyecto-destacado">
          {proyecto.destacado[idioma].map((punto, indice) => (
            <li key={indice}>{punto}</li>
          ))}
        </ul>
      </div>

      <ul className="lista-chips">
        {proyecto.tecnologias.map((tecnologia) => (
          <li key={tecnologia} className="chip">
            {tecnologia}
          </li>
        ))}
      </ul>

      <div className="proyecto-acciones">
        {proyecto.repo ? (
          <a className="proyecto-boton" href={proyecto.repo} target="_blank" rel="noreferrer">
            <IconoGithub />
            {t.repo}
          </a>
        ) : (
          <span className="proyecto-privado">
            <IconoCandado />
            {t.privado}
          </span>
        )}
      </div>
    </article>
  )
}

export default ProyectoDetalle
