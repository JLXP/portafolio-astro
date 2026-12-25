export const LOCALES = ['es', 'en'] as const;

export type Lang = (typeof LOCALES)[number];

export const DEFAULT_LANG: Lang = 'es';

/** Etiqueta para el selector de idioma y valor para `<html lang>` / Intl. */
export const LOCALE_META: Record<Lang, { label: string; htmlLang: string; intl: string }> = {
  es: { label: 'ES', htmlLang: 'es', intl: 'es-MX' },
  en: { label: 'EN', htmlLang: 'en', intl: 'en-US' },
};

export const isLang = (value: unknown): value is Lang =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
