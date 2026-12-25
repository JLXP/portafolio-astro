import { LOCALES, type Lang } from './locales';

/**
 * URLs equivalentes de una página de detalle en cada idioma.
 * Si falta la traducción, se enlaza al listado de ese idioma.
 */
export const alternatesFor = (
  translations: Partial<Record<Lang, { slug: string }>>,
  detail: (lang: Lang, slug: string) => string,
  fallback: (lang: Lang) => string,
): Record<Lang, string> =>
  Object.fromEntries(
    LOCALES.map((lang) => {
      const translation = translations[lang];
      return [lang, translation ? detail(lang, translation.slug) : fallback(lang)];
    }),
  ) as Record<Lang, string>;
