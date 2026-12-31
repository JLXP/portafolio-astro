import type { Lang } from './locales';

/**
 * Textos de interfaz (no contenido). El contenido editorial vive en
 * `src/content`. Español es la fuente de verdad: el inglés debe tener
 * exactamente las mismas llaves (lo valida el tipo `UiDictionary`).
 */
const es = {
  'site.title': 'Javier Xool · Desarrollador Fullstack',
  'site.description':
    'Portafolio y blog de Javier Leonardo Xool Pech, Desarrollador Fullstack: proyectos, decisiones técnicas y notas de lo que voy aprendiendo.',
  'a11y.skipToContent': 'Saltar al contenido',
  'a11y.home': 'Inicio',
  'a11y.mainNav': 'Navegación principal',
  'a11y.languagePicker': 'Idioma',
  'a11y.themePicker': 'Tema',
  'a11y.themeLight': 'Tema claro',
  'a11y.themeDark': 'Tema oscuro',
  'a11y.openMenu': 'Abrir menú',
  'a11y.closeMenu': 'Cerrar menú',
  'a11y.social': 'Redes',

  'nav.projects': 'Proyectos',
  'nav.blog': 'Blog',
  'nav.about': 'Sobre mí',
  'nav.contact': 'Contacto',

  'cta.contact': 'Contactar',
  'cta.downloadCv': 'Descargar CV',
  'cta.emailMe': 'Escribirme',
  'cta.viewLinkedin': 'Ver LinkedIn',

  'home.role': 'Desarrollador Fullstack',
  'home.portraitLabel': 'Tu foto',
  'home.projectsTitle': 'Proyectos',
  'home.projectsLink': 'Ver todos',
  'home.blogTitle': 'Lo que voy aprendiendo',
  'home.blogLink': 'Ir al blog',
  'home.aboutTitle': 'Sobre mí',
  'home.experienceTitle': 'Experiencia',
  'home.experienceRole': '{role} en {company}',

  'projects.title': 'Proyectos',
  'projects.description': 'Casos en los que trabajé: el reto, mis decisiones y el resultado.',
  'projects.readCase': 'Leer el caso',
  'projects.screenshotLabel': 'Captura del proyecto',
  'projects.back': 'Volver a proyectos',
  'projects.viewSite': 'Ver sitio',
  'projects.viewCode': 'Ver código',
  'projects.role': 'Rol',
  'projects.period': 'Periodo',
  'projects.team': 'Equipo',
  'projects.technologies': 'Tecnologías',
  'projects.challenge': 'El reto',
  'projects.decisions': 'Mis decisiones',
  'projects.outcome': 'El resultado',

  'blog.title': 'Blog',
  'blog.description':
    'Notas de lo que voy aprendiendo: el problema, la solución y lo que haría distinto.',
  'blog.searchLabel': 'Buscar en el blog',
  'blog.searchPlaceholder': 'Buscar en el blog',
  'blog.filterLabel': 'Filtrar por tema',
  'blog.filterAll': 'Todo',
  'blog.empty': 'No hay notas que coincidan con tu búsqueda.',
  'blog.rssTitle': 'Recibe cada nota nueva en tu lector',
  'blog.rssLink': 'Suscribirme por RSS',
  'blog.back': 'Volver al blog',
  'blog.toc': 'En esta nota',
  'blog.keepReading': 'Sigue leyendo',
  'blog.takeaway': 'Lo que aprendí',
  'blog.minutes': '{minutes} min',

  'contact.title': '¿Tu equipo busca un Desarrollador Fullstack?',
  'contact.description': 'Escríbeme y conversamos sobre el puesto o el proyecto.',

  'tag.astro': 'Astro',
  'tag.typescript': 'TypeScript',
  'tag.architecture': 'Arquitectura',
  'tag.accessibility': 'Accesibilidad',

  'notFound.title': 'Página no encontrada',
  'notFound.description': 'La página que buscas no existe o cambió de lugar.',
  'notFound.back': 'Volver al inicio',
} as const;

export type UiKey = keyof typeof es;
export type UiDictionary = Record<UiKey, string>;

const en: UiDictionary = {
  'site.title': 'Javier Xool · Full-Stack Developer',
  'site.description':
    'Portfolio and blog of Javier Leonardo Xool Pech, Full-Stack Developer: projects, technical decisions and notes on what I’m learning.',
  'a11y.skipToContent': 'Skip to content',
  'a11y.home': 'Home',
  'a11y.mainNav': 'Main navigation',
  'a11y.languagePicker': 'Language',
  'a11y.themePicker': 'Theme',
  'a11y.themeLight': 'Light theme',
  'a11y.themeDark': 'Dark theme',
  'a11y.openMenu': 'Open menu',
  'a11y.closeMenu': 'Close menu',
  'a11y.social': 'Social',

  'nav.projects': 'Projects',
  'nav.blog': 'Blog',
  'nav.about': 'About',
  'nav.contact': 'Contact',

  'cta.contact': 'Get in touch',
  'cta.downloadCv': 'Download CV',
  'cta.emailMe': 'Email me',
  'cta.viewLinkedin': 'View LinkedIn',

  'home.role': 'Full-Stack Developer',
  'home.portraitLabel': 'Your photo',
  'home.projectsTitle': 'Projects',
  'home.projectsLink': 'View all',
  'home.blogTitle': 'What I’m learning',
  'home.blogLink': 'Go to the blog',
  'home.aboutTitle': 'About me',
  'home.experienceTitle': 'Experience',
  'home.experienceRole': '{role} at {company}',

  'projects.title': 'Projects',
  'projects.description': 'Cases I worked on: the challenge, my decisions and the outcome.',
  'projects.readCase': 'Read the case study',
  'projects.screenshotLabel': 'Project screenshot',
  'projects.back': 'Back to projects',
  'projects.viewSite': 'View site',
  'projects.viewCode': 'View code',
  'projects.role': 'Role',
  'projects.period': 'Period',
  'projects.team': 'Team',
  'projects.technologies': 'Technologies',
  'projects.challenge': 'The challenge',
  'projects.decisions': 'My decisions',
  'projects.outcome': 'The outcome',

  'blog.title': 'Blog',
  'blog.description':
    'Notes on what I’m learning: the problem, the solution and what I’d do differently.',
  'blog.searchLabel': 'Search the blog',
  'blog.searchPlaceholder': 'Search the blog',
  'blog.filterLabel': 'Filter by topic',
  'blog.filterAll': 'All',
  'blog.empty': 'No notes match your search.',
  'blog.rssTitle': 'Get every new note in your reader',
  'blog.rssLink': 'Subscribe via RSS',
  'blog.back': 'Back to the blog',
  'blog.toc': 'In this note',
  'blog.keepReading': 'Keep reading',
  'blog.takeaway': 'What I learned',
  'blog.minutes': '{minutes} min',

  'contact.title': 'Is your team hiring a Full-Stack Developer?',
  'contact.description': 'Write to me and we can talk about the role or the project.',

  'tag.astro': 'Astro',
  'tag.typescript': 'TypeScript',
  'tag.architecture': 'Architecture',
  'tag.accessibility': 'Accessibility',

  'notFound.title': 'Page not found',
  'notFound.description': 'The page you’re looking for doesn’t exist or has moved.',
  'notFound.back': 'Back to home',
};

export const ui: Record<Lang, UiDictionary> = { es, en };
