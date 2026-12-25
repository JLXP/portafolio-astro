import type { LocalizedEntity } from '@/modules/shared/domain/localized-entity';
import type { ThemedImage } from '@/modules/shared/domain/themed-image';

export const POST_TAGS = ['astro', 'typescript', 'architecture', 'accessibility'] as const;

export type PostTag = (typeof POST_TAGS)[number];

export interface Post extends LocalizedEntity {
  title: string;
  description: string;
  summary: string;
  pubDate: Date;
  tag: PostTag;
  cover: ThemedImage;
  hero: ThemedImage;
  readingMinutes: number;
  takeaway?: string;
  featured: boolean;
}
