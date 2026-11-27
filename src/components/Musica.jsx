import { useEffect, useRef } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { ruta } from '../utils/rutas.js'

function Musica() {
  const audio = useRef(null)
  const iniciado = usePortfolioStore((estado) => estado.iniciado)
  const volumen = usePortfolioStore((estado) => estado.volumen)
  const muteado = usePortfolioStore((estado) => estado.muteado)

  useEffect(() => {
    audio.current.volume = volumen
    audio.current.muted = muteado
  }, [volumen, muteado])

  useEffect(() => {
    if (!iniciado) return

    const elemento = audio.current
    elemento.play().catch(() => {})

    function alCambiarVisibilidad() {
      if (document.hidden) {
        elemento.pause()
      } else {
        elemento.play().catch(() => {})
      }
    }

    document.addEventListener('visibilitychange', alCambiarVisibilidad)
    return () => document.removeEventListener('visibilitychange', alCambiarVisibilidad)
  }, [iniciado])

  return <audio ref={audio} src={ruta('/audio/color-your-night.mp3')} loop preload="auto" />
}

export default Musica
