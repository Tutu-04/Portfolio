import { useEffect, useState } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { perfil } from '../data/perfil.js'
import { opciones } from '../data/opciones.js'
import { textos } from '../data/textos.js'
import TituloSeccion from '../components/TituloSeccion.jsx'
import './Contacto.css'

const SECCION = opciones[2]

function Contacto() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const [copiado, setCopiado] = useState(null)
  const t = textos[idioma].contacto

  useEffect(() => {
    document.title = `${SECCION.label[idioma]} | ${perfil.nombre}`
  }, [idioma])

  useEffect(() => {
    if (copiado === null) return
    const temporizador = setTimeout(() => setCopiado(null), 1500)
    return () => clearTimeout(temporizador)
  }, [copiado])

  function copiar(item) {
    if (!navigator.clipboard) return

    navigator.clipboard
      .writeText(item.copiar)
      .then(() => setCopiado(item.id))
      .catch(() => {})
  }

  return (
    <section className="pagina">
      <TituloSeccion etiqueta={SECCION.etiqueta} titulo={SECCION.label[idioma]} />

      <div className="panel contacto-panel">
        <p className="contacto-intro">{perfil.contactoIntro[idioma]}</p>

        <ul className="contacto-lista">
          {perfil.contacto.map((item) => (
            <li key={item.id} className="contacto-item">
              <span className="contacto-tipo">{item.tipo[idioma]}</span>

              <a
                className="contacto-valor"
                href={item.href}
                target={item.externo ? '_blank' : undefined}
                rel={item.externo ? 'noreferrer' : undefined}
              >
                {item.valor}
              </a>

              <button type="button" className="contacto-copiar" onClick={() => copiar(item)}>
                {copiado === item.id ? t.copiado : t.copiar}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contacto
