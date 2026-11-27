import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { textos } from '../data/textos.js'
import { faseLunar, indiceDeFase, momentoDelDia } from '../utils/tiempo.js'
import Luna from './Luna.jsx'
import './Calendario.css'

function Calendario() {
  const ahora = usePortfolioStore((estado) => estado.ahora)
  const idioma = usePortfolioStore((estado) => estado.idioma)
  const t = textos[idioma].calendario

  const dia = String(ahora.getDate()).padStart(2, '0')
  const mes = String(ahora.getMonth() + 1).padStart(2, '0')
  const fecha = idioma === 'en' ? `${mes}/${dia}` : `${dia}/${mes}`
  const momento = momentoDelDia(ahora.getHours())
  const fase = faseLunar(ahora)

  return (
    <div className={momento === 'oscura' ? 'calendario oscura' : 'calendario'}>
      <span className="calendario-fecha">{fecha}</span>
      <span className="calendario-dia">{t.dias[ahora.getDay()]}</span>
      <Luna fase={fase} nombre={t.fases[indiceDeFase(fase)]} />
      <span className="calendario-momento">{t.momentos[momento]}</span>
    </div>
  )
}

export default Calendario
