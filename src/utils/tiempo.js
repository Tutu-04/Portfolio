const CICLO_LUNAR = 29.530588853
const LUNA_NUEVA_DE_REFERENCIA = Date.UTC(2000, 0, 6, 18, 14)
const MILISEGUNDOS_POR_DIA = 86400000

export function faseLunar(fecha) {
  const dias = (fecha.getTime() - LUNA_NUEVA_DE_REFERENCIA) / MILISEGUNDOS_POR_DIA
  const edad = ((dias % CICLO_LUNAR) + CICLO_LUNAR) % CICLO_LUNAR
  return edad / CICLO_LUNAR
}

export function indiceDeFase(fase) {
  return Math.round(fase * 8) % 8
}

export function momentoDelDia(hora) {
  if (hora === 0) return 'oscura'
  if (hora < 6) return 'madrugada'
  if (hora < 12) return 'manana'
  if (hora < 14) return 'mediodia'
  if (hora < 18) return 'tarde'
  return 'noche'
}
