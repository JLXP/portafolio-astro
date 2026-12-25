import type { PostTag } from './post.entity';

/** Llave de traducción de la etiqueta de un tema. */
export const tagLabelKey = (tag: PostTag) => `tag.${tag}` as const;
