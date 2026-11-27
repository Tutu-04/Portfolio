import { useEffect } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { perfil } from '../data/perfil.js'
import { opciones } from '../data/opciones.js'
import { textos } from '../data/textos.js'
import TituloSeccion from '../components/TituloSeccion.jsx'
import './SobreMi.css'

const SECCION = opciones[0]

function SobreMi() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const t = textos[idioma].sobreMi

  useEffect(() => {
    document.title = `${SECCION.label[idioma]} | ${perfil.nombre}`
  }, [idioma])

  return (
    <section className="pagina">
      <TituloSeccion etiqueta={SECCION.etiqueta} titulo={SECCION.label[idioma]} />

      <div className="sobre-mi-grilla">
        <article className="panel sobre-mi-texto">
          <h2 className="sobre-mi-nombre">{perfil.nombre}</h2>
          <p className="sobre-mi-titulo">{perfil.titulo[idioma]}</p>

          {perfil.parrafos[idioma].map((parrafo, indice) => (
            <p key={indice}>
              {parrafo.map((pieza, numero) =>
                typeof pieza === 'string' ? (
                  <span key={numero}>{pieza}</span>
                ) : (
                  <a key={numero} href={pieza.href} target="_blank" rel="noreferrer">
                    {pieza.texto}
                  </a>
                ),
              )}
            </p>
          ))}
        </article>

        <aside className="sobre-mi-lateral">
          <div className="panel">
            <h3 className="panel-titulo">{t.datos}</h3>
            <dl className="sobre-mi-datos">
              {perfil.datos.map((dato) => (
                <div key={dato.etiqueta.en}>
                  <dt>{dato.etiqueta[idioma]}</dt>
                  <dd>{dato.valor[idioma]}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel">
            <h3 className="panel-titulo">{t.tecnologias}</h3>
            {perfil.tecnologias.map((grupo) => (
              <div key={grupo.grupo.en} className="sobre-mi-grupo">
                <span className="sobre-mi-grupo-nombre">{grupo.grupo[idioma]}</span>
                <ul className="lista-chips">
                  {grupo.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default SobreMi
