import { DEFAULT_LANG, type Lang } from './locales';

/** Segmentos de URL traducidos. */
const SEGMENTS = {
  es: { blog: 'blog', projects: 'proyectos' },
  en: { blog: 'blog', projects: 'projects' },
} as const satisfies Record<Lang, Record<string, string>>;

/** Anclas de las secciones del inicio. */
const ANCHORS = {
  es: { projects: 'proyectos', about: 'sobre-mi', contact: 'contacto' },
  en: { projects: 'projects', about: 'about', contact: 'contact' },
} as const satisfies Record<Lang, Record<string, string>>;

export type HomeAnchor = keyof (typeof ANCHORS)['es'];

const prefix = (lang: Lang) => (lang === DEFAULT_LANG ? '' : `/${lang}`);

/**
 * Única fuente de verdad para construir URLs internas.
 * Así ninguna vista concatena rutas a mano.
 */
export const routes = {
  home: (lang: Lang) => prefix(lang) || '/',
  homeSection: (lang: Lang, anchor: HomeAnchor) => `${prefix(lang)}/#${ANCHORS[lang][anchor]}`,
  blog: (lang: Lang) => `${prefix(lang)}/${SEGMENTS[lang].blog}`,
  post: (lang: Lang, slug: string) => `${prefix(lang)}/${SEGMENTS[lang].blog}/${slug}`,
  projects: (lang: Lang) => `${prefix(lang)}/${SEGMENTS[lang].projects}`,
  project: (lang: Lang, slug: string) => `${prefix(lang)}/${SEGMENTS[lang].projects}/${slug}`,
  rss: (lang: Lang) => `${prefix(lang)}/rss.xml`,
} as const;

export const anchorId = (lang: Lang, anchor: HomeAnchor) => ANCHORS[lang][anchor];
