import { create } from 'zustand'

function leer(clave, porDefecto) {
  try {
    const guardado = localStorage.getItem(clave)
    return guardado === null ? porDefecto : JSON.parse(guardado)
  } catch {
    return porDefecto
  }
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    return
  }
}

const idiomaGuardado = leer('portfolio-idioma', 'en')
const volumenGuardado = leer('portfolio-volumen', 0.4)

export const usePortfolioStore = create((set, get) => ({
  iniciado: false,
  iniciar: () => set({ iniciado: true }),
  portadaCerrada: false,
  cerrarPortada: () => set({ portadaCerrada: true }),

  idioma: idiomaGuardado === 'es' ? 'es' : 'en',
  setIdioma: (idioma) => {
    guardar('portfolio-idioma', idioma)
    set({ idioma })
  },

  volumen: typeof volumenGuardado === 'number' ? Math.min(Math.max(volumenGuardado, 0), 1) : 0.4,
  muteado: leer('portfolio-muteado', false) === true,
  setVolumen: (volumen) => {
    guardar('portfolio-volumen', volumen)
    guardar('portfolio-muteado', false)
    set({ volumen, muteado: false })
  },
  alternarMuteado: () => {
    const muteado = !get().muteado
    guardar('portfolio-muteado', muteado)
    set({ muteado })
  },

  ahora: new Date(),
  actualizarHora: () => set({ ahora: new Date() }),

  seleccionada: 0,
  setSeleccionada: (indice) => set({ seleccionada: indice }),

  proyecto: 0,
  setProyecto: (indice) => set({ proyecto: indice }),

  fondo: 'menu',
  setFondo: (fondo) => set({ fondo }),

  imagenAmpliada: null,
  ampliarImagen: (imagen) => set({ imagenAmpliada: imagen }),
  cerrarImagen: () => set({ imagenAmpliada: null }),

  fase: 'quieta',
  destino: null,
  irA: (path) => {
    if (get().fase !== 'quieta') return
    set({ fase: 'cubrir', destino: path })
  },
  destapar: () => set({ fase: 'descubrir' }),
  terminarTransicion: () => set({ fase: 'quieta', destino: null }),
}))
