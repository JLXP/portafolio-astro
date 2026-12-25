import type { Lang } from '@/i18n';

/**
 * Base de toda entidad de contenido traducible.
 * `key` es igual en todos los idiomas; `slug` es el público, traducido.
 */
export interface LocalizedEntity {
  id: string;
  key: string;
  lang: Lang;
  slug: string;
}

export type Translations<T extends LocalizedEntity> = Partial<Record<Lang, T>>;
