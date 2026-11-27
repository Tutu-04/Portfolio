export const perfil = {
  nombre: 'Gonzalo Lazarte',
  titulo: { en: 'Full-stack development', es: 'Desarrollo fullstack' },

  parrafos: {
    en: [
      [
        "I'm Gonzalo Romeo Lazarte, I'm 22 and I live in Tucumán, Argentina. I build full-stack applications, from the frontend to the database, and I've passed every course of the University Technical Degree in Programming at UTN: all that's left is defending my final project.",
      ],
      [
        'My first real-world project was ',
        { texto: 'ProveIt Club', href: 'https://proveitclub.win/' },
        ", a platform for organizing tournaments and challenges between friends: I helped redesign its architecture and handle the site's security. Cybersecurity is something I'm getting into on my own.",
      ],
      [
        "Since I was 18, I've been working independently repairing and maintaining PCs and game consoles, and every now and then I give private lessons in basic programming. So I'm comfortable with both software and hardware.",
      ],
      ['And yes: this portfolio is a tribute to Persona 3 Reload.'],
    ],
    es: [
      [
        'Soy Gonzalo Romeo Lazarte, tengo 22 años y vivo en Tucumán, Argentina. Desarrollo aplicaciones fullstack, del frontend a la base de datos, y ya aprobé todas las materias de la Tecnicatura Universitaria en Programación de la UTN: solo me falta rendir el proyecto final.',
      ],
      [
        'Mi primera experiencia en un proyecto real fue en ',
        { texto: 'ProveIt Club', href: 'https://proveitclub.win/' },
        ', una plataforma para organizar torneos y desafíos entre amigos: ayudé a rediseñar su arquitectura y a controlar la seguridad del sitio. La ciberseguridad es un tema en el que me estoy metiendo por mi cuenta.',
      ],
      [
        'Desde los 18 trabajo de forma independiente en reparación y mantenimiento de PC y consolas, y de vez en cuando doy clases particulares de programación básica. Así que me muevo cómodo tanto en el software como en el hardware.',
      ],
      ['Y sí: este portfolio es un homenaje a Persona 3 Reload.'],
    ],
  },

  datos: [
    {
      etiqueta: { en: 'Location', es: 'Ubicación' },
      valor: { en: 'Tucumán, Argentina', es: 'Tucumán, Argentina' },
    },
    {
      etiqueta: { en: 'Education', es: 'Estudios' },
      valor: {
        en: 'University Technical Degree in Programming, UTN (final project pending)',
        es: 'Tecnicatura Universitaria en Programación, UTN (solo falta el proyecto final)',
      },
    },
    {
      etiqueta: { en: 'English', es: 'Inglés' },
      valor: { en: 'B2', es: 'B2' },
    },
    {
      etiqueta: { en: 'Also', es: 'Además' },
      valor: {
        en: 'PC & console repair · Programming tutoring',
        es: 'Reparación de PC y consolas · Clases de programación',
      },
    },
  ],

  tecnologias: [
    { grupo: { en: 'Languages', es: 'Lenguajes' }, items: ['C#', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
    {
      grupo: { en: 'Frontend', es: 'Frontend' },
      items: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'React Router', 'Zustand'],
    },
    {
      grupo: { en: 'Backend', es: 'Backend' },
      items: ['Node.js', 'Express', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'REST API', 'Docker', 'Postman'],
    },
    { grupo: { en: 'Databases', es: 'Bases de datos' }, items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB', 'Redis'] },
    { grupo: { en: 'Tools', es: 'Herramientas' }, items: ['Git', 'GitHub', 'Vite', 'Leaflet'] },
  ],

  contactoIntro: {
    en: 'Have a proposal, a question, or want to talk about a project? Reach me through any of these.',
    es: '¿Tenés una propuesta, una consulta o querés charlar sobre un proyecto? Escribime por cualquiera de estos medios.',
  },

  contacto: [
    {
      id: 'github',
      tipo: { en: 'GitHub', es: 'GitHub' },
      valor: 'Tutu-04',
      href: 'https://github.com/Tutu-04',
      copiar: 'https://github.com/Tutu-04',
      externo: true,
    },
    {
      id: 'mail',
      tipo: { en: 'Email', es: 'Mail' },
      valor: 'gonzaloromeolazarte@gmail.com',
      href: 'mailto:gonzaloromeolazarte@gmail.com',
      copiar: 'gonzaloromeolazarte@gmail.com',
      externo: false,
    },
    {
      id: 'telefono',
      tipo: { en: 'Phone', es: 'Teléfono' },
      valor: '+54 3815760069',
      href: 'tel:+543815760069',
      copiar: '+543815760069',
      externo: false,
    },
  ],
}
