export function esControlDeFormulario(evento) {
  return (
    evento.target instanceof Element &&
    evento.target.closest('input, textarea, select, video, .panel-control') !== null
  )
}
