export const proyectos = [
  {
    id: 'nodopc',
    titulo: { en: 'NodoPC', es: 'NodoPC' },
    corto: { en: 'NodoPC', es: 'NodoPC' },
    tipo: { en: 'Personal project', es: 'Proyecto personal' },
    estado: { en: 'Complete', es: 'Terminado' },
    descripcion: {
      en: [
        'A complete online hardware store: catalog with search and filters, cart, checkout with home delivery or in-store pickup, test payments with Mercado Pago and step-by-step order tracking.',
        "It includes a PC builder that instantly flags which parts aren't compatible and why, and an admin panel with sales metrics and management of products, users and orders.",
      ],
      es: [
        'Tienda online de hardware completa: catálogo con búsqueda y filtros, carrito, compra con envío o retiro en el local, pago de prueba con Mercado Pago y seguimiento del pedido por etapas.',
        'Tiene un armador de PC que avisa al instante qué piezas no son compatibles y por qué, y un panel de administración con métricas de ventas y gestión de productos, usuarios y pedidos.',
      ],
    },
    destacado: {
      en: [
        'Over 280 automated tests that run on every change (GitHub Actions).',
        "Passwords hashed with bcrypt, a session cookie JavaScript can't read and a limit on login attempts.",
        "Stock is locked during checkout, so two people can't buy the last unit at the same time.",
        'The whole stack starts with a single Docker Compose command.',
      ],
      es: [
        'Más de 280 tests automáticos que corren solos en cada cambio (GitHub Actions).',
        'Contraseñas con bcrypt, sesión en una cookie que JavaScript no puede leer y límite de intentos de inicio de sesión.',
        'El stock se bloquea durante la compra, para que dos personas no puedan llevarse la última unidad a la vez.',
        'Se levanta entero con un solo comando de Docker Compose.',
      ],
    },
    tecnologias: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Zustand', 'Node.js', 'Express', 'MySQL', 'Docker', 'Vitest'],
    repo: 'https://github.com/Tutu-04/nodopc',
    medios: [
      {
        tipo: 'video',
        src: '/proyectos/nodopc/demo.mp4',
        poster: '/proyectos/nodopc/demo-poster.webp',
        miniatura: '/proyectos/nodopc/demo-mini.webp',
        descripcion: {
          en: 'One-minute walkthrough: building a PC, checkout, test payment and admin panel',
          es: 'Recorrido de un minuto: armado de una PC, compra, pago de prueba y panel de administración',
        },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/nodopc/armador.webp',
        miniatura: '/proyectos/nodopc/armador-mini.webp',
        descripcion: { en: 'PC builder with every part compatible', es: 'Armador de PC con todas las piezas compatibles' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/nodopc/incompatibilidades.webp',
        miniatura: '/proyectos/nodopc/incompatibilidades-mini.webp',
        descripcion: { en: 'PC builder flagging incompatibilities', es: 'Armador de PC marcando incompatibilidades' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/nodopc/metricas.webp',
        miniatura: '/proyectos/nodopc/metricas-mini.webp',
        descripcion: { en: 'Admin panel with sales metrics', es: 'Panel de administración con métricas de ventas' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/nodopc/pedido.webp',
        miniatura: '/proyectos/nodopc/pedido-mini.webp',
        descripcion: { en: 'Paid order with its tracking', es: 'Pedido pagado con su seguimiento' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/nodopc/celular.webp',
        miniatura: '/proyectos/nodopc/celular-mini.webp',
        descripcion: { en: 'The store on a phone', es: 'La tienda en un celular' },
      },
    ],
  },
  {
    id: 'quemas',
    titulo: { en: 'Satellite burn monitoring', es: 'Fiscalización satelital de quemas' },
    corto: { en: 'Burn monitoring', es: 'Fiscalización de quemas' },
    tipo: { en: 'Final degree project', es: 'Proyecto final de carrera' },
    estado: { en: 'In development', es: 'En desarrollo' },
    descripcion: {
      en: [
        'A web system that helps monitor sugarcane burning in Tucumán. It takes the heat spots detected by NASA satellites, groups the ones that belong to the same fire, measures the burned area and places it on the territory.',
        "For each case it builds a file with all the evidence. It's an assistant, not a judge: the decision to inspect or sanction is always made by a person.",
        "We built it as a team of three as our Final Integrative Project at UTN. It's still in development and I'll keep updating it.",
      ],
      es: [
        'Sistema web que ayuda a fiscalizar la quema de caña de azúcar en Tucumán. Toma los focos de calor que detectan los satélites de la NASA, junta los que pertenecen a un mismo incendio, mide la superficie quemada y la ubica en el territorio.',
        'Para cada caso arma un expediente con toda la evidencia. Es un asistente, no un juez: la decisión de inspeccionar o sancionar siempre la toma una persona.',
        'Lo desarrollamos en un equipo de tres personas como Trabajo Final Integrador de la UTN. Todavía está en desarrollo y lo voy a ir actualizando.',
      ],
    },
    destacado: {
      en: [
        'The whole pipeline (download, filtering, grouping, measurement and case file) runs with a single button.',
        "Case files are chained with SHA-256, so anyone can verify they weren't altered.",
        'Every discarded detection keeps its reason and shows up in grey on the map.',
      ],
      es: [
        'Todo el circuito (descarga, filtrado, agrupamiento, medición y expediente) corre con un solo botón.',
        'Los expedientes quedan encadenados con SHA-256, así se puede comprobar que nadie los modificó.',
        'Cada detección descartada guarda el motivo, y en el mapa se ve en gris.',
      ],
    },
    tecnologias: ['C#', 'ASP.NET Core', 'EF Core', 'React', 'Leaflet', 'PostgreSQL + PostGIS', 'Docker'],
    repo: null,
    medios: [
      {
        tipo: 'video',
        src: '/proyectos/quemas/demo.mp4',
        poster: '/proyectos/quemas/demo-poster.webp',
        miniatura: '/proyectos/quemas/demo-mini.webp',
        descripcion: {
          en: 'Full walkthrough, from satellite heat spots to the case file (2:12, captioned in Spanish)',
          es: 'Recorrido completo, de los focos satelitales al expediente (2:12, con subtítulos)',
        },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/quemas/mapa.webp',
        miniatura: '/proyectos/quemas/mapa-mini.webp',
        descripcion: { en: 'Map of the province with every layer', es: 'Mapa de la provincia con todas las capas' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/quemas/cicatriz.webp',
        miniatura: '/proyectos/quemas/cicatriz-mini.webp',
        descripcion: {
          en: 'A fire event whose burn scar crosses two zones',
          es: 'Un evento cuya cicatriz cruza el límite entre dos zonas',
        },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/quemas/expediente.webp',
        miniatura: '/proyectos/quemas/expediente-mini.webp',
        descripcion: { en: 'Case file with its hashes', es: 'Expediente con sus hashes' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/quemas/custodia.webp',
        miniatura: '/proyectos/quemas/custodia-mini.webp',
        descripcion: { en: 'Chain of custody verified', es: 'Cadena de custodia verificada' },
      },
    ],
  },
  {
    id: 'portfolio',
    titulo: { en: 'This portfolio', es: 'Este portfolio' },
    corto: { en: 'This portfolio', es: 'Este portfolio' },
    tipo: { en: 'Personal project', es: 'Proyecto personal' },
    estado: { en: 'Version 2', es: 'Versión 2' },
    descripcion: {
      en: [
        'A personal portfolio inspired by the menus of Persona 3 Reload: title screen, video background, music and animated transitions between sections.',
        "You can browse it with a mouse or a keyboard, it's available in English and Spanish, and the calendar shows the real moon phase of the day, just like in the game.",
      ],
      es: [
        'Portfolio personal inspirado en los menús de Persona 3 Reload: pantalla de título, video de fondo, música y transiciones animadas entre secciones.',
        'Se recorre con mouse o teclado, está en inglés y español, y el calendario muestra la fase lunar real del día, como en el juego.',
      ],
    },
    destacado: {
      en: [
        'Animations made with CSS only, no libraries.',
        'Your language and volume choices are remembered for your next visit.',
        'Mobile-friendly version.',
      ],
      es: [
        'Animaciones hechas solo con CSS, sin librerías.',
        'El idioma y el volumen elegidos se recuerdan para la próxima visita.',
        'Versión adaptada para celular.',
      ],
    },
    tecnologias: ['React', 'Vite', 'React Router', 'Zustand', 'CSS'],
    repo: 'https://github.com/Tutu-04/Portfolio',
    medios: [
      {
        tipo: 'video',
        src: '/proyectos/portfolio/recorrido.mp4',
        poster: '/proyectos/portfolio/recorrido-poster.webp',
        miniatura: '/proyectos/portfolio/recorrido-mini.webp',
        descripcion: { en: 'Quick walkthrough of the portfolio', es: 'Recorrido rápido por el portfolio' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/portfolio/portada.webp',
        miniatura: '/proyectos/portfolio/portada-mini.webp',
        descripcion: { en: 'Title screen', es: 'Pantalla de título' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/portfolio/menu.webp',
        miniatura: '/proyectos/portfolio/menu-mini.webp',
        descripcion: { en: 'Main menu with the calendar', es: 'Menú principal con el calendario' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/portfolio/proyectos.webp',
        miniatura: '/proyectos/portfolio/proyectos-mini.webp',
        descripcion: { en: 'Projects section', es: 'Sección de proyectos' },
      },
      {
        tipo: 'imagen',
        src: '/proyectos/portfolio/celular.webp',
        miniatura: '/proyectos/portfolio/celular-mini.webp',
        descripcion: { en: 'The portfolio on a phone', es: 'El portfolio en un celular' },
      },
    ],
  },
]
