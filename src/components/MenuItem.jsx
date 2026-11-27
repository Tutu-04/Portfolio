import './MenuItem.css'

function MenuItem({ etiqueta, texto, indice, activa, onSeleccionar, onElegir }) {
  return (
    <button
      type="button"
      className={activa ? 'menu-item activa' : 'menu-item'}
      style={{ '--i': indice }}
      onMouseEnter={onSeleccionar}
      onFocus={onSeleccionar}
      onClick={onElegir}
    >
      <span className="menu-item-etiqueta">{etiqueta}</span>
      <span className="menu-item-texto">{texto}</span>
    </button>
  )
}

export default MenuItem
