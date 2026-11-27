import './TituloSeccion.css'

function TituloSeccion({ etiqueta, titulo }) {
  return (
    <header className="titulo-seccion">
      <span className="titulo-seccion-etiqueta">{etiqueta}</span>
      <h1 className="titulo-seccion-texto">{titulo}</h1>
    </header>
  )
}

export default TituloSeccion
