import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { textos } from '../data/textos.js'
import { IconoMuteado, IconoSonido } from './Iconos.jsx'
import './PanelControl.css'

const IDIOMAS = ['en', 'es']
const VOLUMEN_INICIAL = 0.4

function PanelControl() {
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const setIdioma = usePortfolioStore((estado) => estado.setIdioma)
  const volumen = usePortfolioStore((estado) => estado.volumen)
  const setVolumen = usePortfolioStore((estado) => estado.setVolumen)
  const muteado = usePortfolioStore((estado) => estado.muteado)
  const alternarMuteado = usePortfolioStore((estado) => estado.alternarMuteado)
  const t = textos[idioma].panel

  const enSilencio = muteado || volumen === 0
  const relleno = enSilencio ? 0 : Math.round(volumen * 100)

  function alClickSonido() {
    if (volumen === 0) {
      setVolumen(VOLUMEN_INICIAL)
    } else {
      alternarMuteado()
    }
  }

  return (
    <div className="panel-control">
      <div className="panel-control-idiomas" role="group" aria-label={t.idioma}>
        {IDIOMAS.map((codigo) => (
          <button
            key={codigo}
            type="button"
            lang={codigo}
            className={codigo === idioma ? 'panel-control-idioma activo' : 'panel-control-idioma'}
            aria-pressed={codigo === idioma}
            onClick={() => setIdioma(codigo)}
          >
            {codigo.toUpperCase()}
          </button>
        ))}
      </div>

      <span className="panel-control-separador" aria-hidden="true" />

      <button
        type="button"
        className="panel-control-sonido"
        aria-label={enSilencio ? t.activar : t.silenciar}
        title={enSilencio ? t.activar : t.silenciar}
        onClick={alClickSonido}
      >
        {enSilencio ? <IconoMuteado /> : <IconoSonido />}
      </button>

      <input
        type="range"
        className="panel-control-volumen"
        min="0"
        max="100"
        value={relleno}
        aria-label={t.volumen}
        style={{ '--relleno': `${relleno}%` }}
        onChange={(evento) => setVolumen(Number(evento.target.value) / 100)}
      />
    </div>
  )
}

export default PanelControl
