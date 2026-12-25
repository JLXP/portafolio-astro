import type { CollectionEntry } from 'astro:content';
import { estimateReadingMinutes } from '@/utils/reading-time';
import { parseEntryId } from '@/modules/shared/infrastructure/entry-id';
import type { Post } from '../domain/post.entity';

export const toPost = (entry: CollectionEntry<'blog'>): Post => {
  const { lang, key } = parseEntryId(entry.id);
  const { data } = entry;

  return {
    id: entry.id,
    key,
    lang,
    slug: data.urlSlug,
    title: data.title,
    description: data.description,
    summary: data.summary ?? data.description,
    pubDate: data.pubDate,
    tag: data.tag,
    cover: data.cover,
    hero: data.hero ?? data.cover,
    readingMinutes: data.readingMinutes ?? estimateReadingMinutes(entry.body ?? ''),
    takeaway: data.takeaway,
    featured: data.featured,
  };
};
