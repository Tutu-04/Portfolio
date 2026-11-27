const CENTRO = 24
const RADIO = 20

function Luna({ fase, nombre }) {
  const radioTerminador = Math.abs(Math.cos(2 * Math.PI * fase)) * RADIO
  const creciente = fase < 0.5
  const arcoExterior = creciente ? 1 : 0
  const arcoInterior = creciente ? (fase < 0.25 ? 0 : 1) : fase < 0.75 ? 0 : 1

  const parteIluminada = [
    `M ${CENTRO} ${CENTRO - RADIO}`,
    `A ${RADIO} ${RADIO} 0 0 ${arcoExterior} ${CENTRO} ${CENTRO + RADIO}`,
    `A ${radioTerminador} ${RADIO} 0 0 ${arcoInterior} ${CENTRO} ${CENTRO - RADIO}`,
    'Z',
  ].join(' ')

  return (
    <svg className="luna" viewBox="0 0 48 48" role="img" aria-label={nombre}>
      <title>{nombre}</title>
      <circle className="luna-sombra" cx={CENTRO} cy={CENTRO} r={RADIO} />
      <path className="luna-luz" d={parteIluminada} />
    </svg>
  )
}

export default Luna
