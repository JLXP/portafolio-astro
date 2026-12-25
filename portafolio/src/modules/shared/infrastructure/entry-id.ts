import { isLang, type Lang } from '@/i18n';

/** Separa el id del loader (`es/dark-mode`) en idioma y clave. */
export const parseEntryId = (id: string): { lang: Lang; key: string } => {
  const [lang, ...rest] = id.split('/');
  if (!isLang(lang) || rest.length === 0) {
    throw new Error(
      `Contenido "${id}" fuera de lugar: guárdalo como <colección>/<idioma>/<clave>.`,
    );
  }
  return { lang, key: rest.join('/') };
};
