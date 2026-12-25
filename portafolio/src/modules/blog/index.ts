import { ContentPostRepository } from './infrastructure/content-post.repository';
import type { PostRepository } from './domain/post.repository';

export type { Post, PostTag } from './domain/post.entity';
export { POST_TAGS } from './domain/post.entity';
export { tagLabelKey } from './domain/post-tag';
export type { PostContent, PostRepository } from './domain/post.repository';

/** Instancia única que consumen las páginas. */
export const postRepository: PostRepository = new ContentPostRepository();
