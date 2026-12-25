import { DEFAULT_LANG, LOCALE_META, isLang, type Lang } from './locales';
import { ui, type UiKey } from './ui';

/** Idioma de la URL actual (`/en/...` → `en`, resto → idioma por defecto). */
export const getLangFromUrl = (url: URL): Lang => {
  const [, segment] = url.pathname.split('/');
  return isLang(segment) ? segment : DEFAULT_LANG;
};

type Params = Record<string, string | number>;

/** Devuelve la función `t` para un idioma, con interpolación `{param}`. */
export const useTranslations = (lang: Lang) => {
  const dictionary = ui[lang];
  return (key: UiKey, params?: Params): string => {
    const text = dictionary[key];
    if (!params) return text;
    return text.replace(/\{(\w+)\}/g, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  };
};

export const formatDate = (date: Date, lang: Lang): string =>
  new Intl.DateTimeFormat(LOCALE_META[lang].intl, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
