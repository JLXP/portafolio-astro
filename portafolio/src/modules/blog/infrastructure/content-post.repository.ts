import { getCollection, getEntry, render } from 'astro:content';
import type { Lang } from '@/i18n';
import type { Translations } from '@/modules/shared/domain/localized-entity';
import type { Post } from '../domain/post.entity';
import type { PostContent, PostRepository } from '../domain/post.repository';
import { toPost } from './post.mapper';

const byNewest = (a: Post, b: Post) => b.pubDate.getTime() - a.pubDate.getTime();

/** Implementación sobre Content Collections de Astro. */
export class ContentPostRepository implements PostRepository {
  async getAll(lang: Lang): Promise<Post[]> {
    const entries = await getCollection(
      'blog',
      ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft),
    );
    return entries.map(toPost).sort(byNewest);
  }

  async getBySlug(lang: Lang, slug: string): Promise<Post | undefined> {
    const posts = await this.getAll(lang);
    return posts.find((post) => post.slug === slug);
  }

  async getTranslations(key: string): Promise<Translations<Post>> {
    const entries = await getCollection('blog', ({ id }) => id.endsWith(`/${key}`));
    return Object.fromEntries(entries.map(toPost).map((post) => [post.lang, post]));
  }

  async getContent(post: Post): Promise<PostContent> {
    const entry = await getEntry('blog', post.id);
    if (!entry) throw new Error(`No existe la nota "${post.id}".`);
    const { Content, headings } = await render(entry);
    return { Content, headings };
  }
}
