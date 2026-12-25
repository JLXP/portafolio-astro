import type { MarkdownHeading } from 'astro';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { Lang } from '@/i18n';
import type { Translations } from '@/modules/shared/domain/localized-entity';
import type { Post } from './post.entity';

export interface PostContent {
  /** Componente que Astro genera al renderizar el Markdown. */
  Content: AstroComponentFactory;
  headings: MarkdownHeading[];
}

/** Contrato de acceso a las notas: las vistas no saben de dónde vienen. */
export interface PostRepository {
  /** Notas publicadas, de la más reciente a la más antigua. */
  getAll(lang: Lang): Promise<Post[]>;
  getBySlug(lang: Lang, slug: string): Promise<Post | undefined>;
  getTranslations(key: string): Promise<Translations<Post>>;
  getContent(post: Post): Promise<PostContent>;
}
