# Portfolio · Gonzalo Lazarte

**Live / En vivo:** https://tutu-04.github.io/Portfolio/

[English](#english) · [Español](#español)

![Main menu](public/proyectos/portfolio/menu.webp)

## English

Personal portfolio inspired by the menus of **Persona 3 Reload**: title screen, video background, music, keyboard navigation and animated transitions between screens.

### Features

- **Title screen** ("Press any key"). Pressing a key or tapping starts the music and opens the menu.
- **Main menu** with a video background. Move with the mouse or the keyboard (`↑` `↓` to move, `Enter` to open).
- **Animated transition** between screens: two slanted layers sweep across the screen.
- **Sections:** About me, Projects and Contact, with tabs to switch between them and `Esc` to go back to the menu.
- **Projects** shown as a game-style list plus a detail panel with a gallery (videos and screenshots). `↑` `↓` change the project, `←` `→` change the media, and screenshots open full size.
- **Calendar** with the date, the time of day and the **real moon phase**, like in the game. Between 00:00 and 01:00 it's the **Dark Hour** and the whole screen turns green.
- **English and Spanish.** English is the default; the choice is remembered.
- **Music** with a volume slider and a mute button. The volume is remembered too.
- **Mobile version.**

### Tech

- React 19 + Vite (JavaScript, no TypeScript)
- React Router DOM: `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`, `Navigate` and `useNavigate`
- Zustand for global state
- Hooks: `useState`, `useEffect` and `useRef` (only to control the `<video>` and `<audio>` elements)
- Plain CSS, no styling or animation libraries

### Run it

```bash
git clone https://github.com/Tutu-04/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173/Portfolio/`).

### Publishing

Every push to `main` builds the site and publishes it on GitHub Pages automatically (`.github/workflows/publicar.yml`).

---

## Español

Portfolio personal inspirado en los menús de **Persona 3 Reload**: pantalla de título, video de fondo, música, navegación con teclado y transiciones animadas entre pantallas.

### Qué tiene

- **Pantalla de título** ("Presioná cualquier tecla"). Al tocar una tecla o la pantalla arranca la música y se abre el menú.
- **Menú principal** con video de fondo. Se navega con el mouse o con el teclado (`↑` `↓` para moverse, `Enter` para entrar).
- **Transición animada** entre pantallas: dos capas inclinadas barren la pantalla.
- **Secciones** Sobre mí, Proyectos y Contacto, con pestañas para pasar de una a otra y `Esc` para volver al menú.
- **Proyectos** en una lista al estilo del juego más un panel de detalle con galería (videos y capturas). `↑` `↓` cambian de proyecto, `←` `→` cambian la imagen, y las capturas se abren en grande.
- **Calendario** con la fecha, el momento del día y la **fase lunar real**, como en el juego. Entre las 00:00 y la 01:00 es la **Hora Oscura** y toda la pantalla se pone verde.
- **Inglés y español.** El inglés es el idioma por defecto y la elección se recuerda.
- **Música** con barra de volumen y botón para silenciar. El volumen también se recuerda.
- **Versión para celular.**

### Tecnologías

- React 19 + Vite (JavaScript, sin TypeScript)
- React Router DOM: `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`, `Navigate` y `useNavigate`
- Zustand para el estado global
- Hooks: `useState`, `useEffect` y `useRef` (solo para controlar los elementos `<video>` y `<audio>`)
- CSS puro, sin librerías de estilos ni de animación

### Cómo correrlo

```bash
git clone https://github.com/Tutu-04/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Después abrí la dirección que muestra la terminal (normalmente `http://localhost:5173/Portfolio/`).

### Publicación

Cada `git push` a `main` compila el sitio y lo publica solo en GitHub Pages (`.github/workflows/publicar.yml`). Las rutas de los archivos de `public` se escriben como siempre (`/proyectos/...`) y `src/utils/rutas.js` les agrega la dirección `/Portfolio/`.

### Estructura

```
src/
├── main.jsx                  → BrowserRouter y estilos globales
├── App.jsx                   → rutas, portada, video, música, panel y transición
├── index.css                 → tipografías, colores y clases reutilizables
├── store/
│   └── usePortfolioStore.js  → store de Zustand
├── data/
│   ├── textos.js             → textos de la interfaz en inglés y español
│   ├── opciones.js           → opciones del menú
│   ├── perfil.js             → Sobre mí y Contacto
│   └── proyectos.js          → proyectos con sus videos y capturas
├── utils/
│   ├── tiempo.js             → fase lunar y momento del día
│   ├── rutas.js              → agrega /Portfolio/ a las rutas de videos, audio e imágenes
│   └── teclado.js            → evita que las teclas del menú pisen a los controles
├── components/
│   ├── PantallaInicio.jsx    → pantalla "Press any key"
│   ├── PanelControl.jsx      → idioma y volumen (esquina superior derecha)
│   ├── Musica.jsx            → música de fondo
│   ├── FondoVideo.jsx        → los dos videos de fondo
│   ├── Transicion.jsx        → capas que barren la pantalla
│   ├── Menu.jsx / MenuItem.jsx
│   ├── Calendario.jsx / Luna.jsx
│   ├── Layout.jsx            → marco de las secciones (pestañas y volver)
│   ├── TituloSeccion.jsx
│   ├── ProyectoDetalle.jsx / Galeria.jsx
│   ├── VisorImagen.jsx       → captura en grande
│   └── Iconos.jsx
└── pages/
    ├── Home.jsx
    ├── SobreMi.jsx
    ├── Proyectos.jsx
    └── Contacto.jsx

public/
├── videos/                   → videos de fondo y sus imágenes de carga
├── audio/                    → música
└── proyectos/                → videos y capturas de cada proyecto
```

### Cómo funciona

**Store (Zustand).** Guarda lo que tiene que sobrevivir a los cambios de página: el idioma y el volumen (también en `localStorage`), la opción marcada del menú, el proyecto elegido, qué video se ve, la imagen ampliada y la fase de la transición.

**Transición.** `irA(path)` guarda el destino y pasa la fase a `'cubrir'`. Cuando la capa azul termina de tapar la pantalla (`onAnimationEnd`), `Transicion` cambia de página y pasa a `'descubrir'`. Cuando la capa blanca termina de irse, vuelve a `'quieta'`. No hay tiempos escritos a mano en JavaScript: todo lo marca la animación de CSS, así que con "reducir movimiento" activado en el sistema el cambio es instantáneo.

**Videos y música.** Los dos videos de fondo están siempre cargados afuera de las rutas, así no se reinician; el que no se ve queda en pausa. La música arranca con la primera tecla o toque, porque los navegadores no dejan reproducir sonido antes de que el visitante interactúe, y se pausa si cambiás de pestaña.

**Idiomas.** Cada texto existe en `en` y `es` dentro de `src/data`. Los componentes leen el idioma del store y muestran la versión que corresponde.

## Credits / Créditos

- Background videos and the song "Color Your Night" are from *Persona 3 Reload* (ATLUS / SEGA), used for educational, non-commercial purposes. / Los videos de fondo y la canción "Color Your Night" son de *Persona 3 Reload* (ATLUS / SEGA) y se usan con fines educativos, sin fines comerciales.
- Barlow typeface, SIL Open Font License (see `src/assets/fonts/OFL.txt`). / Tipografía Barlow, licencia SIL Open Font License.
