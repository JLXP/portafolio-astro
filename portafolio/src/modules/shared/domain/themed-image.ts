import type { ImageMetadata } from 'astro';

/** Imagen con una variante por tema. */
export interface ThemedImage {
  light: ImageMetadata;
  dark: ImageMetadata;
}
