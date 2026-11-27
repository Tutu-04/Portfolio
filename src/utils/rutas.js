export const BASE = import.meta.env.BASE_URL

export function ruta(archivo) {
  return BASE + archivo.replace(/^\//, '')
}
