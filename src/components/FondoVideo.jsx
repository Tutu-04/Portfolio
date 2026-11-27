import { useEffect, useRef } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import './FondoVideo.css'

function FondoVideo() {
  const fondo = usePortfolioStore((estado) => estado.fondo)
  const horaOscura = usePortfolioStore((estado) => estado.ahora.getHours() === 0)
  const videoMenu = useRef(null)
  const videoSeccion = useRef(null)

  useEffect(() => {
    const visible = fondo === 'menu' ? videoMenu.current : videoSeccion.current
    const oculto = fondo === 'menu' ? videoSeccion.current : videoMenu.current
    visible.play().catch(() => {})
    oculto.pause()
  }, [fondo])

  return (
    <div className={horaOscura ? 'fondo-video hora-oscura' : 'fondo-video'} aria-hidden="true">
      <video
        ref={videoMenu}
        className={fondo === 'menu' ? 'visible' : ''}
        src="/videos/menu.mp4"
        poster="/videos/menu-poster.jpg"
        preload="auto"
        muted
        loop
        playsInline
      />
      <video
        ref={videoSeccion}
        className={fondo === 'seccion' ? 'visible' : ''}
        src="/videos/seccion.mp4"
        poster="/videos/seccion-poster.jpg"
        preload="auto"
        muted
        loop
        playsInline
      />
    </div>
  )
}

export default FondoVideo
