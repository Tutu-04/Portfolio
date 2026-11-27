import { useNavigate } from 'react-router-dom'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import './Transicion.css'

function Transicion() {
  const navigate = useNavigate()
  const fase = usePortfolioStore((estado) => estado.fase)
  const destino = usePortfolioStore((estado) => estado.destino)
  const destapar = usePortfolioStore((estado) => estado.destapar)
  const terminarTransicion = usePortfolioStore((estado) => estado.terminarTransicion)

  function alTaparPantalla() {
    if (fase === 'cubrir') {
      navigate(destino)
      destapar()
    }
  }

  function alDestaparPantalla() {
    if (fase === 'descubrir') {
      terminarTransicion()
    }
  }

  return (
    <div className={`transicion ${fase}`} aria-hidden="true">
      <div className="transicion-capa blanca" onAnimationEnd={alDestaparPantalla} />
      <div className="transicion-capa azul" onAnimationEnd={alTaparPantalla}>
        <span className="transicion-texto">Loading</span>
      </div>
    </div>
  )
}

export default Transicion
